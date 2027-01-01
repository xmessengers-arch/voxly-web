/* =========================================================================
   Voxly Apps — пакеты .vp (Voxly Package) и режим разработчика.
   Работает поверх моста window.__vx (см. app.js).
   Формат .vp:
     { format:'vp', spec:1,
       vam: {...манифест Voxly App Manifest (владелец, кнопки, файлы)...},
       vas: {...сертификат Voxly App Signature (dev_id, cert_id, public_jwk)...},
       signature: <подпись canonJson(vam) ключом разработчика> }
   ========================================================================= */
(() => {
  'use strict';

  const V = () => window.__vx || {};
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  /* ------------------------------ состояние ------------------------------ */
  const st = {
    uid: null,
    loaded: false,
    loading: false,
    installed: [],
    dev: null,
    devKey: null,
    devFp: '',
    devApps: [],
    devBots: [],
    devBusy: false,
    devError: '',
    wizard: null,
    installChecked: false,
    lastInstall: null,
  };
  const runtimes = new Map();

  /* ------------------------------ утилиты ------------------------------ */
  function b64(buf) {
    const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let s = '';
    for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
    return btoa(s);
  }
  function unb64(s) {
    const bin = atob(String(s || ''));
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  function canon(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    return '{' + Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  }
  function rid(prefix, n = 8) {
    const a = new Uint8Array(n / 2);
    crypto.getRandomValues(a);
    return prefix + [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return String(iso || '');
    }
  }
  function slug(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9а-я]+/gi, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 24) || 'app';
  }

  /* ------------------------------ криптография ------------------------------ */
  const ALG = 'ECDSA-P256-SHA256';
  const KEY_ALG = { name: 'ECDSA', namedCurve: 'P-256' };

  async function genDevKeyPair() {
    const kp = await crypto.subtle.generateKey(KEY_ALG, true, ['sign', 'verify']);
    return {
      pub: await crypto.subtle.exportKey('jwk', kp.publicKey),
      priv: await crypto.subtle.exportKey('jwk', kp.privateKey),
    };
  }
  async function importPriv(jwk) {
    return crypto.subtle.importKey('jwk', jwk, KEY_ALG, false, ['sign']);
  }
  async function importPub(jwk) {
    return crypto.subtle.importKey('jwk', jwk, KEY_ALG, false, ['verify']);
  }
  async function signStr(privJwk, str) {
    const k = await importPriv(privJwk);
    return b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, enc.encode(str)));
  }
  async function verifyStr(pubJwk, str, sigB64) {
    try {
      const k = await importPub(pubJwk);
      return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, unb64(sigB64), enc.encode(str));
    } catch {
      return false;
    }
  }
  function jwkEq(a, b) {
    return !!a && !!b && a.kty === b.kty && a.crv === b.crv && a.x === b.x && a.y === b.y;
  }
  async function fingerprint(pubJwk) {
    const h = await crypto.subtle.digest('SHA-256', enc.encode(String(pubJwk.x) + '.' + String(pubJwk.y)));
    const hex = [...new Uint8Array(h)].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    return hex.match(/.{4}/g).join('-');
  }

  /* ------------------------------ формат .vp ------------------------------ */
  function parseVp(text) {
    let t = String(text || '').replace(/^\uFEFF/, '').trim();
    if (!t) throw new Error('Пустой ответ — по ссылке нет .vp-пакета');
    let j;
    try {
      j = JSON.parse(t);
    } catch {
      throw new Error('Файл не является пакетом Voxly (.vp): это не JSON');
    }
    // Apps Script и обёртки: { ok:true, vp:{...} } / { vp:{...} } / { result:{...} }
    for (let depth = 0; depth < 3 && j && !j.format; depth++) {
      if (j.vp && typeof j.vp === 'object') j = j.vp;
      else if (j.result && typeof j.result === 'object') j = j.result;
      else break;
    }
    if (!j || j.format !== 'vp') throw new Error('Это не пакет Voxly (.vp): нет поля format = "vp"');
    const vam = j.vam;
    const vas = j.vas;
    if (!vam || typeof vam !== 'object') throw new Error('В пакете нет манифеста (VAM)');
    if (!vas || typeof vas !== 'object') throw new Error('В пакете нет сертификата разработчика (VAS)');
    if (!vam.id || !vam.name || !vam.version) throw new Error('Манифест неполный: нужны id, name, version');
    if (!vas.public_jwk || !vas.dev_id) throw new Error('Сертификат неполный: нет ключа подписи или dev_id');
    if (!j.signature) throw new Error('Пакет не подписан разработчиком');
    return j;
  }

  async function verifyVp(vp) {
    const sb = V().sb;
    const vam = vp.vam;
    const vas = vp.vas;
    // 1. Подпись манифеста ключом из сертификата (VAS)
    const sigOk = await verifyStr(vas.public_jwk, canon(vam), vp.signature);
    if (!sigOk) return { ok: false, error: 'Подпись разработчика недействительна: манифест изменён или пакет подделан' };
    // 2. Данные владельца: манифест должен совпадать с сертификатом
    const author = vam.author || {};
    if (author.dev_id && author.dev_id !== vas.dev_id) return { ok: false, error: 'Данные владельца в манифесте не совпадают с сертификатом разработчика' };
    if (vam.author_handle && author.handle && vam.author_handle !== author.handle) return { ok: false, error: 'Данные владельца в манифесте противоречивы' };
    // 3. Реестр разработчиков Voxly: ключ должен быть выдан одобренному Dev-аккаунту
    let reg = null;
    try {
      const { data, error } = await sb.rpc('voxly_dev_key_get', { p_dev_id: vas.dev_id });
      if (error) throw error;
      reg = data;
    } catch (e) {
      return { ok: false, error: 'Не удалось проверить подпись в реестре разработчиков Voxly (сеть): ' + (e?.message || e) };
    }
    if (Array.isArray(reg)) reg = reg[0];
    if (!reg) return { ok: false, error: 'Разработчик не зарегистрирован в Voxly (ключ ' + vas.dev_id + ' не найден)' };
    if (!reg.is_dev) return { ok: false, error: 'У владельца пакета нет действующего статуса разработчика Voxly' };
    if (!jwkEq(reg.public_jwk, vas.public_jwk)) return { ok: false, error: 'Ключ подписи не совпадает с зарегистрированным ключом разработчика' };
    if (reg.cert_id && vas.cert_id && reg.cert_id !== vas.cert_id) return { ok: false, error: 'Сертификат разработчика недействителен (отозван или перевыпущен)' };
    if (author.uid && reg.uid && author.uid !== reg.uid) return { ok: false, error: 'Владелец в манифесте не совпадает с владельцем ключа' };
    return { ok: true, dev: reg };
  }

  /* ------------------------------ установка/хранение ------------------------------ */
  async function loadInstalled(force) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    if (!uid || st.loading) return;
    if (st.loaded && st.uid === uid && !force) return;
    st.loading = true;
    try {
      const { data, error } = await sb.from('voxly_user_apps').select('*').eq('user_id', uid).order('installed_at', { ascending: true });
      if (error) throw error;
      st.installed = data || [];
      st.loaded = true;
      st.uid = uid;
    } catch (e) {
      console.warn('[vp] не удалось загрузить приложения:', e?.message || e);
    } finally {
      st.loading = false;
    }
    mountTopbar();
  }

  async function installVp(vp, dev) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    if (!uid) throw new Error('Нужно войти в аккаунт');
    const vam = vp.vam;
    const row = {
      user_id: uid,
      app_id: String(vam.id),
      name: String(vam.name || 'Приложение'),
      version: String(vam.version || '1.0.0'),
      icon: String(vam.icon || '🧩').slice(0, 8),
      author_name: String(vam.author?.name || dev?.name || ''),
      author_handle: String(vam.author?.handle || dev?.handle || ''),
      vp,
      enabled: true,
      installed_at: new Date().toISOString(),
    };
    const { error } = await sb.from('voxly_user_apps').upsert(row, { onConflict: 'user_id,app_id' });
    if (error) throw new Error(error.message);
    runtimes.delete(row.app_id);
    await loadInstalled(true);
    mountTopbar();
    V().toast(`Приложение «${row.name}» установлено`);
    rerenderSettingsIfOpen('apps');
  }

  async function removeApp(appId) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    if (!uid) return;
    const { error } = await sb.from('voxly_user_apps').delete().eq('user_id', uid).eq('app_id', appId);
    if (error) return V().toast(error.message, 'error');
    try { await sb.from('voxly_app_data').delete().eq('user_id', uid).eq('app_id', appId); } catch {}
    runtimes.delete(appId);
    st.installed = st.installed.filter((r) => r.app_id !== appId);
    mountTopbar();
    rerenderSettingsIfOpen('apps');
    V().toast('Приложение удалено');
  }

  async function setAppEnabled(appId, enabled) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    const { error } = await sb.from('voxly_user_apps').update({ enabled }).eq('user_id', uid).eq('app_id', appId);
    if (error) return V().toast(error.message, 'error');
    const row = st.installed.find((r) => r.app_id === appId);
    if (row) row.enabled = enabled;
    mountTopbar();
    rerenderSettingsIfOpen('apps');
    V().toast(enabled ? 'Приложение включено' : 'Приложение отключено — кнопки скрыты');
  }

  /* ------------------------------ получение .vp по ссылке ------------------------------ */
  async function fetchVp(url) {
    const u = String(url || '').trim();
    if (!/^https?:\/\//i.test(u)) throw new Error('Ссылка должна начинаться с https://');
    let res;
    try {
      res = await fetch(u, { method: 'GET', cache: 'no-store', redirect: 'follow' });
    } catch (e) {
      throw new Error('Не удалось скачать пакет по ссылке (сеть или CORS): ' + (e?.message || e));
    }
    if (!res.ok) throw new Error('Сервер вернул ' + res.status + ' — пакет по ссылке недоступен');
    const text = await res.text();
    return parseVp(text);
  }

  async function checkInstallLink(rawUrl) {
    let url = String(rawUrl || '').trim();
    // Пользователь мог вставить ссылку вида https://voxly.qurty.ru/app?install=<url>
    try {
      if (/[?&](install|vp)=/i.test(url)) {
        const p = new URL(url, location.origin).searchParams;
        url = p.get('install') || p.get('vp') || url;
      }
      // Прямая ссылка data: с JSON .vp
      if (url.startsWith('data:')) {
        const idx = url.indexOf(',');
        url = decodeURIComponent(url.slice(idx + 1));
      }
    } catch {}
    if (/^\{/.test(url)) {
      // Вставили сам JSON .vp
      const vp = parseVp(url);
      const v = await verifyVp(vp);
      if (!v.ok) throw new Error(v.error);
      return showInstallConfirm(vp, v.dev, '');
    }
    const vp = await fetchVp(url);
    const v = await verifyVp(vp);
    if (!v.ok) throw new Error(v.error);
    return showInstallConfirm(vp, v.dev, url);
  }

  function showInstallConfirm(vp, dev, srcUrl) {
    const vam = vp.vam;
    const esc = V().esc;
    const wrap = V().openModal('Установка приложения', `
      <div class="vx-install-card">
        <div class="vx-install-head">
          <div class="vx-install-ico">${esc(vam.icon || '🧩')}</div>
          <div>
            <div class="vx-install-name">${esc(vam.name)} <span class="vx-install-ver">v${esc(vam.version)}</span></div>
            <div class="vx-install-author">Владелец: ${esc(vam.author?.name || dev?.name || '—')}${(vam.author?.handle || dev?.handle) ? ' · @' + esc(vam.author?.handle || dev?.handle) : ''}</div>
          </div>
        </div>
        ${vam.description ? `<p class="vx-install-desc">${esc(vam.description)}</p>` : ''}
        <div class="vx-verify-list">
          <div class="vx-verify-row ok"><span>VAM</span> Манифест прочитан</div>
          <div class="vx-verify-row ok"><span>VAS</span> Владелец: @${esc(vam.author?.handle || dev?.handle || '')} (${esc(vp.vas.dev_id)})</div>
          <div class="vx-verify-row ok"><span>VPK</span> Подпись разработчика подтверждена</div>
        </div>
        ${Array.isArray(vam.buttons) && vam.buttons.length ? `<div class="vx-install-btns-preview">Кнопки в интерфейсе: ${vam.buttons.map((b) => `<span class="vx-chip">${esc(b.icon || '•')} ${esc(b.label || b.id || '')}</span>`).join(' ')}</div>` : ''}
        <div class="vx-form-actions">
          <button class="btn btn-primary" id="vxInstallConfirm" type="button">Установить</button>
          <button class="btn btn-ghost" id="vxInstallCancel" type="button">Отмена</button>
        </div>
      </div>`);
    const ok = wrap.querySelector('#vxInstallConfirm');
    ok?.addEventListener('click', async () => {
      ok.disabled = true;
      try {
        await installVp(vp, dev);
        V().closeModal();
      } catch (e) {
        V().toast(e?.message || 'Ошибка установки', 'error');
        ok.disabled = false;
      }
    });
    wrap.querySelector('#vxInstallCancel')?.addEventListener('click', () => V().closeModal());
    st.lastInstall = { vp, dev, srcUrl };
  }

  /* ------------------------------ исполнение скриптов приложений ------------------------------ */
  function codeOf(row) {
    const vam = row?.vp?.vam || {};
    const files = vam.files || {};
    return String(files[vam.entry || 'main.js'] || '');
  }

  function queueSave(rt) {
    clearTimeout(rt.timer);
    rcTimer(rt);
  }
  function rcTimer(rt) {
    rt.timer = setTimeout(async () => {
      try {
        const uid = V().state?.session?.user?.id;
        if (!uid) return;
        const { error } = await V().sb.from('voxly_app_data').upsert(
          { user_id: uid, app_id: rt.row.app_id, data: rt.data, updated_at: new Date().toISOString() },
          { onConflict: 'user_id,app_id' },
        );
        if (error) console.warn('[vp] storage save:', error.message);
      } catch (e) {
        console.warn('[vp] storage save:', e?.message || e);
      }
    }, 350);
  }

  function makeCtx(rt) {
    const row = rt.row;
    const vam = row.vp?.vam || {};
    const vx = V();
    return {
      app: { id: row.app_id, name: vam.name || row.name, version: vam.version || row.version },
      on: (name, fn) => {
        if (typeof fn === 'function') rt.handlers[String(name)] = fn;
      },
      toast: (t) => vx.toast(String(t)),
      openModal: (title, html) => vx.openModal(String(title), String(html)),
      closeModal: () => vx.closeModal(),
      profile: () => ({ ...(vx.state?.profile || {}) }),
      storage: {
        get: (k, def) => (Object.prototype.hasOwnProperty.call(rt.data, k) ? rt.data[k] : def),
        set: (k, v) => {
          rt.data[k] = v;
          queueSave(rt);
        },
        remove: (k) => {
          delete rt.data[k];
          queueSave(rt);
        },
        all: () => ({ ...rt.data }),
      },
    };
  }

  function ensureRuntime(row) {
    const code = codeOf(row);
    let rt = runtimes.get(row.app_id);
    if (rt && rt.code === code) {
      rt.row = row;
      return rt;
    }
    rt = { row, code, handlers: {}, data: {}, timer: null, error: '' };
    runtimes.set(row.app_id, rt);
    rt.ready = (async () => {
      try {
        const uid = V().state?.session?.user?.id;
        const { data } = await V().sb.from('voxly_app_data').select('data').eq('user_id', uid).eq('app_id', row.app_id).maybeSingle();
        if (data && data.data && typeof data.data === 'object') rt.data = data.data;
      } catch {}
      if (code) {
        try {
          new Function('voxly', '"use strict";\n' + code)(makeCtx(rt));
        } catch (e) {
          rt.error = e?.message || String(e);
          console.warn('[vp] ошибка скрипта', row.app_id, e);
        }
      }
    })();
    return rt;
  }

  async function runAction(row, button) {
    const rt = ensureRuntime(row);
    await rt.ready;
    const name = String(button?.action || button?.id || 'onClick');
    const fn = rt.handlers[name] || rt.handlers.onClick;
    if (typeof fn !== 'function') {
      V().toast(`«${row.name}»: действие «${name}» не найдено в скрипте`, 'error');
      return;
    }
    try {
      await fn(makeCtx(rt));
    } catch (e) {
      V().toast('Ошибка приложения: ' + (e?.message || e), 'error');
    }
  }

  function appButtons(row) {
    const vam = row.vp?.vam || {};
    if (Array.isArray(vam.buttons) && vam.buttons.length) return vam.buttons;
    return [{ id: 'open', label: vam.name || row.name, icon: vam.icon || '🧩', action: 'onClick', placement: 'topbar' }];
  }

  function mountTopbar() {
    const nav = document.querySelector('.topbar-app .topbar-right');
    if (!nav) return;
    nav.querySelectorAll('.vx-app-btn').forEach((b) => b.remove());
    const anchor = nav.querySelector('[data-open-settings]');
    const vx = V();
    for (const row of st.installed) {
      if (!row.enabled) continue;
      for (const b of appButtons(row)) {
        if ((b.placement || 'topbar') !== 'topbar') continue;
        const el = document.createElement('button');
        el.className = 'icon-btn vx-app-btn';
        el.type = 'button';
        const label = String(b.label || row.name || 'Приложение');
        el.title = `${label} · ${row.name || ''}`;
        el.setAttribute('aria-label', label);
        el.dataset.appId = row.app_id;
        const icn = String(b.icon || '');
        el.innerHTML = icn && icn.length <= 4 ? `<span class="vx-app-emoji">${vx.esc ? vx.esc(icn) : icn}</span>` : vx.ic('sparkles', 17);
        el.addEventListener('click', () => void runAction(row, b));
        nav.insertBefore(el, anchor);
      }
    }
  }

  async function ensureBoot() {
    const uid = V().state?.session?.user?.id;
    if (!uid) return;
    if (!st.installChecked) {
      st.installChecked = true;
      try {
        const u = new URL(location.href);
        const raw = u.searchParams.get('install') || u.searchParams.get('vp');
        if (raw) {
          u.searchParams.delete('install');
          u.searchParams.delete('vp');
          history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
          void checkInstallLink(raw).catch((e) => {
            V().openModal('Установка приложения', `<div class="vx-error">${V().esc(e?.message || 'Не удалось установить приложение')}</div><div class="vx-form-actions"><button class="btn btn-primary" type="button" onclick="__vx.closeModal()">Понятно</button></div>`);
          });
        }
      } catch {}
    }
    await loadInstalled();
    mountTopbar();
  }

  /* Мост наружу для app.js */
  window.__vxApps = {
    mountTopbar,
    ensureBoot,
    onSection,
    settingsHtml,
    afterRender,
    onLogout,
  };

  /* ------------------------------ настройки: раздел «Приложения» ------------------------------ */
  function rerenderSettingsIfOpen(sec) {
    const vx = V();
    if (vx.settingsState?.open && vx.settingsState.section === sec) vx.renderSettings();
  }

  async function onSection(sec) {
    if (sec === 'apps') {
      await loadInstalled(true);
      rerenderSettingsIfOpen('apps');
    } else if (sec === 'dev') {
      await loadDev();
      rerenderSettingsIfOpen('dev');
    }
  }

  function onLogout() {
    st.loaded = false;
    st.loading = false;
    st.installed = [];
    st.dev = null;
    st.devKey = null;
    st.devFp = '';
    st.devApps = [];
    st.devBots = [];
    st.devError = '';
    st.uid = null;
    st.installChecked = false;
    st.wizard = null;
    runtimes.clear();
  }

  function settingsHtml(sec) {
    if (sec === 'apps') return appsSettingsHtml();
    if (sec === 'dev') return devSettingsHtml();
    return '';
  }

  function afterRender(host, sec) {
    if (sec === 'apps') bindAppsSettings(host);
    else if (sec === 'dev') bindDevSettings(host);
  }

  function appsSettingsHtml() {
    const esc = V().esc;
    const list = st.installed || [];
    return `
    <section class="set-card vx-card">
      <div class="set-card-title vx-row-between">
        <span>Приложения</span>
        <button class="icon-btn vx-add-btn" id="vxAppsAdd" type="button" title="Установить приложение по ссылке" aria-label="Установить приложение по ссылке">${V().ic('plus', 18)}</button>
      </div>
      <p class="vx-hint">Приложение Voxly — это файл <b>.vp</b> (Voxly Package): манифест VAM, сертификат владельца VAS и подпись разработчика. При установке Voxly проверяет манифест, данные владельца и подпись, затем добавляет кнопки приложения в интерфейс. Приложения работают в веб- и ПК-версии и хранятся в аккаунте — после выхода или очистки браузера они подхватятся заново.</p>
      ${list.length
        ? `<div class="vx-app-list">${list.map((row) => {
            const vam = row.vp?.vam || {};
            const handle = row.author_handle || vam.author?.handle || '';
            const aname = row.author_name || vam.author?.name || '';
            return `<div class="vx-app-item${row.enabled ? '' : ' off'}" data-app-id="${esc(row.app_id)}">
              <div class="vx-app-ico">${esc(row.icon || vam.icon || '🧩')}</div>
              <div class="vx-app-meta">
                <div class="vx-app-name">${esc(row.name || vam.name || 'Приложение')} <span class="vx-app-ver">v${esc(row.version || vam.version || '1.0.0')}</span>${row.enabled ? '' : '<span class="vx-app-off-tag">выключено</span>'}</div>
                <div class="vx-app-sub">${aname ? esc(aname) + (handle ? ' · @' + esc(handle) : '') + ' · ' : handle ? '@' + esc(handle) + ' · ' : ''}<span class="vx-app-verified">подпись подтверждена</span></div>
              </div>
              <button class="icon-btn vx-app-menu-btn" data-app-menu="${esc(row.app_id)}" type="button" title="Ещё" aria-label="Ещё">${V().ic('more', 16)}</button>
            </div>`;
          }).join('')}</div>`
        : `<div class="vx-empty">Пока нет установленных приложений. Нажмите «+», вставьте ссылку на .vp — и приложение появится здесь.</div>`}
    </section>`;
  }

  function bindAppsSettings(host) {
    host.querySelector('#vxAppsAdd')?.addEventListener('click', () => openInstallModal());
    host.querySelectorAll('[data-app-menu]').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openAppMenu(btn.getAttribute('data-app-menu'), btn);
      }),
    );
  }

  function openInstallModal() {
    const wrap = V().openModal('Установить приложение', `
      <div class="vx-form">
        <label class="vx-label" for="vxAppUrl">Ссылка на файл .vp</label>
        <input id="vxAppUrl" class="vx-input" type="url" placeholder="https://…/app.vp" autocomplete="off" />
        <p class="vx-hint">Подойдёт прямая ссылка на <b>.vp</b>, ссылка разработчика вида <code>https://voxly.qurty.ru/app?install=…</code> или веб-приложение Google Apps Script, которое отдаёт JSON-пакет .vp.</p>
        <div class="vx-error" id="vxAppUrlErr" hidden></div>
        <div class="vx-form-actions"><button class="btn btn-primary" id="vxAppUrlGo" type="button">Проверить и установить</button></div>
      </div>`);
    const input = wrap.querySelector('#vxAppUrl');
    const btn = wrap.querySelector('#vxAppUrlGo');
    const err = wrap.querySelector('#vxAppUrlErr');
    input?.focus();
    const go = async () => {
      const url = String(input?.value || '').trim();
      err.hidden = true;
      if (!url) {
        err.textContent = 'Вставьте ссылку на .vp-пакет';
        err.hidden = false;
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Проверяем…';
      try {
        await checkInstallLink(url);
      } catch (e) {
        err.textContent = e?.message || 'Не удалось установить приложение';
        err.hidden = false;
        btn.disabled = false;
        btn.textContent = 'Проверить и установить';
      }
    };
    btn?.addEventListener('click', () => void go());
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') void go();
    });
  }

  function openAppMenu(appId, anchor) {
    document.querySelectorAll('.vx-app-menu').forEach((m) => m.remove());
    const row = st.installed.find((r) => r.app_id === appId);
    if (!row) return;
    const m = document.createElement('div');
    m.className = 'vx-app-menu';
    m.innerHTML = `
      <button type="button" data-act="toggle">${row.enabled ? 'Отключить' : 'Включить'}</button>
      <button type="button" data-act="delete" class="danger">Удалить</button>`;
    document.body.appendChild(m);
    const r = anchor.getBoundingClientRect();
    m.style.top = Math.min(window.innerHeight - 100, r.bottom + 6) + 'px';
    m.style.left = Math.max(8, Math.min(window.innerWidth - 210, r.right - 190)) + 'px';
    const close = (ev) => {
      if (!m.contains(ev.target)) {
        m.remove();
        document.removeEventListener('mousedown', close);
      }
    };
    setTimeout(() => document.addEventListener('mousedown', close), 0);
    m.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', async () => {
        const act = b.dataset.act;
        m.remove();
        if (act === 'toggle') await setAppEnabled(appId, !row.enabled);
        else if (act === 'delete') {
          if (window.confirm(`Удалить приложение «${row.name}»?`)) await removeApp(appId);
        }
      }),
    );
  }

  /* ============================== РЕЖИМ РАЗРАБОТЧИКА ============================== */
  const APP_TEMPLATE = `// main.js — код приложения Voxly (.vp)
// API: voxly.on(name, handler), voxly.toast(text), voxly.openModal(title, html),
//      voxly.closeModal(), voxly.storage.get/set/remove(k, v), voxly.profile().
// Кнопки манифеста вызывают обработчик с именем из поля «action».

voxly.on('onClick', async (voxly) => {
  const count = (voxly.storage.get('clicks', 0) || 0) + 1;
  voxly.storage.set('clicks', count);
  voxly.toast('Привет из «' + voxly.app.name + '»! Нажатий: ' + count);
});
`;

  const BOT_TEMPLATE = `Ты — бот в мессенджере Voxly. Отвечай кратко, по-русски и по делу.
Правила:
1. Если пользователь пишет «привет» — поздоровайся и предложи помощь.
2. Если спрашивает о возможностях — расскажи, что умеешь.
`;

  function installLinkFor(vpUrl) {
    const base = location.origin + (V().url ? V().url('/app') : '/app');
    return base + '?install=' + encodeURIComponent(vpUrl);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(String(text));
      V().toast('Ссылка скопирована');
    } catch {
      V().toast('Не удалось скопировать — выделите ссылку вручную', 'error');
    }
  }

  async function loadDev() {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    if (!uid) return;
    st.devError = '';
    try {
      const { data, error } = await sb.rpc('security_dev_status');
      if (error) throw error;
      st.dev = data || {};
      if (st.dev.is_dev) {
        const { data: key, error: keyErr } = await sb.from('voxly_dev_keys').select('*').eq('user_id', uid).maybeSingle();
        if (keyErr) throw keyErr;
        st.devKey = key || null;
        st.devFp = key ? await fingerprint(key.public_jwk) : '';
        if (key) {
          const [appsRes, botsRes] = await Promise.all([
            sb.from('voxly_apps').select('id,name,version,icon,vp_url,created_at').eq('owner_id', uid).order('created_at', { ascending: false }),
            sb.from('bots').select('id,name,handle,initials,tone,description,enabled,created_at').eq('owner_id', uid).order('created_at', { ascending: false }),
          ]);
          st.devApps = appsRes.data || [];
          st.devBots = botsRes.data || [];
        }
      } else {
        st.devKey = null;
        st.devFp = '';
        st.devApps = [];
        st.devBots = [];
      }
    } catch (e) {
      st.devError = e?.message || 'Не удалось получить статус разработчика';
    }
  }

  function devSettingsHtml() {
    const esc = V().esc;
    if (st.devError) {
      return `<section class="set-card vx-card"><div class="set-card-title">Режим разработчика</div><div class="vx-error">${esc(st.devError)}</div><div class="vx-form-actions"><button class="btn btn-secondary btn-sm" id="vxDevReload" type="button">Повторить</button></div></section>`;
    }
    if (!st.dev) {
      return `<section class="set-card vx-card"><div class="set-card-title">Режим разработчика</div><div class="vx-empty">Загружаем статус Dev-аккаунта…</div></section>`;
    }
    if (!st.dev.is_dev) {
      if (st.dev.application_status === 'pending') {
        return `<section class="set-card vx-card">
          <div class="set-card-title">Режим разработчика</div>
          <div class="vx-empty"><b style="color:var(--text)">Заявка на рассмотрении.</b><br/>Как только её одобрят, здесь появится выдача подписи разработчика и главная разработчика.</div>
          <div class="vx-form-actions"><button class="btn btn-secondary btn-sm" id="vxDevReload" type="button">Обновить статус</button></div>
        </section>`;
      }
      const rejected = st.dev.application_status === 'rejected';
      return `<section class="set-card vx-card vx-dev-form">
        <div class="set-card-title">Режим разработчика</div>
        <p class="vx-hint">Режим разработчика открывает создание ботов и приложений Voxly. Заполните заявку: после одобрения вы получите персональный сертификат подписи <b>VAS</b>, главную разработчика и сможете публиковать свои продукты со ссылкой на установку.${rejected ? '<br/><b style="color:#f87171">Прошлая заявка отклонена — можно подать новую.</b>' : ''}</p>
        <label class="vx-label">Зачем вам Dev-аккаунт?</label>
        <textarea class="vx-textarea" id="vxDWhy" placeholder="Коротко о себе и целях"></textarea>
        <label class="vx-label">Проект</label>
        <input class="vx-input" id="vxDProject" type="text" placeholder="Что хотите создать: бот, приложение, интеграция…" />
        <label class="vx-label">Стек / инструменты</label>
        <input class="vx-input" id="vxDStack" type="text" placeholder="JavaScript, Python, …" />
        <label class="vx-label">Ссылки</label>
        <input class="vx-input" id="vxDAllLinks" type="text" placeholder="GitHub, портфолио, примеры работ" />
        <label class="vx-label">План работы</label>
        <textarea class="vx-textarea" id="vxDPlan" placeholder="Этапы, сроки, что выпустите первым"></textarea>
        <div class="vx-error" id="vxDErr" hidden></div>
        <div class="vx-form-actions"><button class="btn btn-primary" id="vxDSend" type="button">Отправить заявку</button></div>
      </section>`;
    }
    if (!st.devKey) {
      return `<section class="set-card vx-card">
        <div class="set-card-title">Режим разработчика</div>
        <p class="vx-hint">Dev-статус активен. Осталось получить подпись разработчика: Voxly сгенерирует пару ключей <b>ECDSA P-256</b> и сертификат <b>VAS</b>, который будет встраиваться в каждый ваш пакет .vp и проверяться при установке. Закрытый ключ хранится только в вашем аккаунте.</p>
        <div class="vx-form-actions"><button class="btn btn-primary" id="vxDevGenKey" type="button">Сгенерировать подпись и манифест</button></div>
        <div class="vx-error" id="vxDevKeyErr" hidden></div>
      </section>`;
    }
    const apps = st.devApps || [];
    const bots = st.devBots || [];
    const prodRows = [
      ...apps.map(
        (a) => `<div class="vx-prod-item">
          <div class="vx-app-ico">${esc(a.icon || '🧩')}</div>
          <div class="vx-prod-meta">
            <div class="vx-prod-name">${esc(a.name)} <span class="vx-app-ver">v${esc(a.version)}</span> <span class="vx-prod-tag">приложение</span></div>
            <div class="vx-prod-sub">${a.vp_url ? 'Пакет .vp подписан · ссылка готова' : 'Без ссылки'}</div>
          </div>
          <button class="btn btn-secondary btn-sm" data-copy-link="${esc(a.vp_url ? installLinkFor(a.vp_url) : '')}" type="button">Ссылка</button>
        </div>`,
      ),
      ...bots.map(
        (b) => `<div class="vx-prod-item">
          <div class="vx-app-ico">🤖</div>
          <div class="vx-prod-meta">
            <div class="vx-prod-name">${esc(b.name)} <span class="vx-app-ver">@${esc(b.handle)}</span> <span class="vx-prod-tag">бот</span></div>
            <div class="vx-prod-sub">${esc(b.description || '')}</div>
          </div>
        </div>`,
      ),
    ];
    return `
    <section class="set-card vx-card">
      <div class="set-card-title">Подпись разработчика</div>
      <div class="vx-cert">
        <div class="vx-cert-title">${V().ic('shield', 14)} VAS — сертификат активен</div>
        <div class="vx-cert-row"><span>Dev ID</span><span>${esc(st.devKey.dev_id)}</span></div>
        <div class="vx-cert-row"><span>Отпечаток ключа</span><span>${esc(st.devFp)}</span></div>
        <div class="vx-cert-row"><span>Алгоритм</span><span>${esc(st.devKey.alg)}</span></div>
        <div class="vx-cert-row"><span>Выдан</span><span>${esc(fmtDate(st.devKey.issued_at))}</span></div>
      </div>
    </section>
    <section class="set-card vx-card">
      <div class="set-card-title vx-row-between"><span>Главная разработчика</span><button class="btn btn-primary btn-sm" id="vxDevCreate" type="button">${V().ic('plus', 14)} Создать</button></div>
      <p class="vx-hint">Создайте бота или приложение Voxly. После нажатия «Готово» пакет подписывается вашим ключом и получает ссылку для установки.</p>
      ${prodRows.length ? `<div class="vx-prod-list">${prodRows.join('')}</div>` : `<div class="vx-empty">Пока ничего не создано. Нажмите «Создать» — выберите бота или приложение.</div>`}
    </section>`;
  }

  function bindDevSettings(host) {
    host.querySelector('#vxDevReload')?.addEventListener('click', async () => {
      await loadDev();
      rerenderSettingsIfOpen('dev');
    });
    host.querySelector('#vxDSend')?.addEventListener('click', () => void submitDevApplication(host));
    host.querySelector('#vxDevGenKey')?.addEventListener('click', (e) => void generateDevSignature(e.currentTarget));
    host.querySelector('#vxDevCreate')?.addEventListener('click', () => openCreateKind());
    host.querySelectorAll('[data-copy-link]').forEach((b) =>
      b.addEventListener('click', () => {
        const link = b.getAttribute('data-copy-link');
        if (link) void copyText(link);
        else V().toast('У этого приложения ещё нет ссылки', 'error');
      }),
    );
  }

  async function submitDevApplication(host) {
    const val = (id) => String(host.querySelector('#' + id)?.value || '').trim();
    const err = host.querySelector('#vxDErr');
    const why = val('vxDWhy');
    const project = val('vxDProject');
    if (!why || !project) {
      err.textContent = 'Заполните хотя бы «Зачем вам Dev-аккаунт?» и «Проект»';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const btn = host.querySelector('#vxDSend');
    btn.disabled = true;
    try {
      const { data, error } = await V().sb.rpc('security_dev_apply', { p_why: why, p_project: project, p_stack: val('vxDStack'), p_links: val('vxDAllLinks'), p_plan: val('vxDPlan') });
      if (error) throw error;
      const d = Array.isArray(data) ? data[0] : data;
      if (d?.error) {
        const map = {
          already_admin: 'У вашего аккаунта есть роль администратора — заявка не требуется.',
          already_dev: 'У вас уже есть Dev-аккаунт.',
          already_pending: 'Заявка уже рассматривается.',
          no_auth: 'Нужно войти в аккаунт.',
        };
        throw new Error(map[d.error] || d.error);
      }
      V().toast('Заявка отправлена на рассмотрение');
      await loadDev();
      rerenderSettingsIfOpen('dev');
    } catch (e) {
      err.textContent = e?.message || 'Не удалось отправить заявку';
      err.hidden = false;
      btn.disabled = false;
    }
  }

  async function generateDevSignature(btn) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    if (!uid) return;
    const errEl = document.getElementById('vxDevKeyErr');
    btn.disabled = true;
    btn.textContent = 'Генерируем ключи…';
    try {
      const kp = await genDevKeyPair();
      const row = {
        user_id: uid,
        dev_id: rid('vxdev_', 8),
        cert_id: crypto.randomUUID(),
        alg: ALG,
        public_jwk: kp.pub,
        private_jwk: kp.priv,
      };
      const { error } = await sb.from('voxly_dev_keys').insert(row);
      if (error) throw error;
      V().toast('Подпись разработчика создана');
      await loadDev();
      rerenderSettingsIfOpen('dev');
    } catch (e) {
      if (errEl) {
        errEl.textContent = e?.message || 'Не удалось создать подпись';
        errEl.hidden = false;
      }
      btn.disabled = false;
      btn.textContent = 'Сгенерировать подпись и манифест';
    }
  }

  /* ------------------------------ мастер создания ------------------------------ */
  function defaultWizard(kind) {
    return {
      kind,
      name: '',
      version: '1.0.0',
      icon: kind === 'app' ? '🧩' : '🤖',
      descr: '',
      handle: '',
      mode: kind === 'app' ? 'code' : 'blocks',
      code: kind === 'app' ? APP_TEMPLATE : BOT_TEMPLATE,
      blocks: [{ q: '', a: '' }],
      buttons: [{ label: 'Открыть', icon: '✨', action: 'onClick' }],
      files: {},
      zipName: '',
      zipInfo: '',
      error: '',
      busy: false,
      result: null,
    };
  }

  function openCreateKind() {
    const wrap = V().openModal('Создать', `
      <div class="vx-kind-grid">
        <button class="vx-kind" data-kind="bot" type="button"><div class="vx-kind-ico">🤖</div><div class="vx-kind-name">Бот</div><div class="vx-kind-desc">Конструктор блоков «фраза → ответ» или редактор сценария ИИ-бота</div></button>
        <button class="vx-kind" data-kind="app" type="button"><div class="vx-kind-ico">🧩</div><div class="vx-kind-name">Приложение .vp</div><div class="vx-kind-desc">Редактор кода или загрузка .zip → подпись, сборка и ссылка на установку</div></button>
      </div>`);
    wrap.querySelectorAll('[data-kind]').forEach((b) =>
      b.addEventListener('click', () => {
        openWizard(b.dataset.kind);
      }),
    );
  }

  function openWizard(kind) {
    st.wizard = defaultWizard(kind);
    V().openModal(kind === 'app' ? 'Новое приложение' : 'Новый бот', `<div id="vxWizard"></div>`, { wide: true });
    renderWizard();
  }

  function applyManifestToWizard(m, wiz) {
    if (!m || typeof m !== 'object') return;
    if (m.name) wiz.name = String(m.name);
    if (m.version) wiz.version = String(m.version);
    if (m.description != null) wiz.descr = String(m.description || '');
    if (m.icon) wiz.icon = String(m.icon).slice(0, 8);
    if (Array.isArray(m.buttons) && m.buttons.length) {
      wiz.buttons = m.buttons.map((b) => ({
        label: String(b.label || b.id || 'Кнопка'),
        icon: String(b.icon || '✨'),
        action: String(b.action || b.id || 'onClick'),
      }));
    }
  }

  function renderWizard() {
    const wiz = st.wizard;
    const host = document.getElementById('vxWizard');
    if (!wiz || !host) return;
    const esc = V().esc;
    const isApp = wiz.kind === 'app';
    if (wiz.result) {
      const r = wiz.result;
      if (isApp) {
        host.innerHTML = `
          <div class="vx-success">
            <div class="vx-success-title">Приложение собрано и подписано</div>
            <div class="vx-success-sub">Пакет .vp «${esc(r.name)}» v${esc(r.version)} загружен в Voxly. Ссылка для установки — отправьте её пользователям или установите себе:</div>
            <div class="vx-link-row"><input class="vx-input" id="vxDoneLink" readonly value="${esc(r.link)}" /><button class="btn btn-primary btn-sm" id="vxDoneCopy" type="button">Скопировать</button></div>
            <div class="vx-form-actions"><button class="btn btn-secondary" id="vxDoneInstall" type="button">Установить себе</button><button class="btn btn-ghost" id="vxDoneClose" type="button">Закрыть</button></div>
          </div>`;
        host.querySelector('#vxDoneCopy')?.addEventListener('click', () => void copyText(r.link));
        host.querySelector('#vxDoneClose')?.addEventListener('click', () => V().closeModal());
        host.querySelector('#vxDoneInstall')?.addEventListener('click', async () => {
          try {
            const vp = parseVp(JSON.stringify(r.vp));
            const v = await verifyVp(vp);
            if (!v.ok) throw new Error(v.error);
            await installVp(vp, v.dev);
            V().closeModal();
          } catch (e) {
            V().toast(e?.message || 'Ошибка установки', 'error');
          }
        });
      } else {
        host.innerHTML = `
          <div class="vx-success">
            <div class="vx-success-title">Бот создан</div>
            <div class="vx-success-sub">«${esc(r.name)}» (@${esc(r.handle)}) зарегистрирован в Voxly и уже доступен по юзернейму.</div>
            <div class="vx-form-actions"><button class="btn btn-primary" id="vxDoneClose" type="button">Закрыть</button></div>
          </div>`;
        host.querySelector('#vxDoneClose')?.addEventListener('click', () => V().closeModal());
      }
      return;
    }

    const head = isApp
      ? `
        <label class="vx-label">Название приложения</label>
        <input class="vx-input" data-wz="name" type="text" maxlength="60" value="${esc(wiz.name)}" placeholder="Например, «Заметки»" />
        <div class="vx-grid2">
          <div><label class="vx-label">Версия</label><input class="vx-input" data-wz="version" type="text" maxlength="20" value="${esc(wiz.version)}" placeholder="1.0.0" /></div>
          <div><label class="vx-label">Иконка (эмодзи)</label><input class="vx-input" data-wz="icon" type="text" maxlength="8" value="${esc(wiz.icon)}" placeholder="🧩" /></div>
        </div>
        <label class="vx-label">Описание</label>
        <input class="vx-input" data-wz="descr" type="text" maxlength="200" value="${esc(wiz.descr)}" placeholder="Что делает приложение" />`
      : `
        <label class="vx-label">Имя бота</label>
        <input class="vx-input" data-wz="name" type="text" maxlength="40" value="${esc(wiz.name)}" placeholder="Например, «Помощник»" />
        <label class="vx-label">@юзернейм</label>
        <input class="vx-input" data-wz="handle" type="text" maxlength="24" value="${esc(wiz.handle)}" placeholder="helper_bot" />
        <label class="vx-label">Описание</label>
        <input class="vx-input" data-wz="descr" type="text" maxlength="200" value="${esc(wiz.descr)}" placeholder="Чем занимается бот" />`;

    const tab = (m, label) => `<button class="vx-tab${wiz.mode === m ? ' active' : ''}" data-wz-mode="${m}" type="button">${label}</button>`;
    let modeBlock = '';
    if (isApp) {
      const btnRows = wiz.buttons
        .map(
          (b, i) => `<div class="vx-btn-row">
            <input class="vx-input" data-btn-i="${i}" data-btn-k="icon" maxlength="4" value="${esc(b.icon || '')}" placeholder="✨" title="Иконка" />
            <input class="vx-input" data-btn-i="${i}" data-btn-k="label" maxlength="24" value="${esc(b.label || '')}" placeholder="Надпись кнопки" />
            <input class="vx-input" data-btn-i="${i}" data-btn-k="action" maxlength="30" value="${esc(b.action || '')}" placeholder="onClick" title="Имя действия в main.js" />
            <button class="vx-tab" data-btn-del="${i}" type="button" title="Убрать кнопку">${V().ic('x', 14)}</button>
          </div>`,
        )
        .join('');
      modeBlock = `
        <div class="vx-tabs">${tab('code', 'Редактор кода')}${tab('zip', 'Загрузить .zip')}</div>
        ${
          wiz.mode === 'zip'
            ? `
          <p class="vx-hint">В корне архива положите <b>manifest.json</b> (name, version, description, icon, buttons) и <b>main.js</b> с кодом. Остальные js/txt/json-файлы тоже войдут в пакет. Манифест VAM, сертификат VAS и подпись Voxly соберёт сам.</p>
          <input id="vxZipInput" class="vx-input" type="file" accept=".zip,application/zip" />
          <div class="vx-hint" id="vxZipInfo">${esc(wiz.zipInfo || '')}</div>
          ${wiz.zipName ? `<label class="vx-label">Код точки входа (main.js) — можно поправить</label><textarea class="vx-textarea" data-wz="code" spellcheck="false">${esc(wiz.code)}</textarea>` : ''}`
            : `
          <label class="vx-label">main.js — код приложения</label>
          <textarea class="vx-textarea" data-wz="code" spellcheck="false">${esc(wiz.code)}</textarea>
          <label class="vx-label">Кнопки в интерфейсе</label>
          ${btnRows}
          <div><button class="btn btn-ghost btn-sm" id="vxBtnAdd" type="button">+ Кнопка</button></div>`
        }`;
    } else {
      const blocksHtml = wiz.blocks
        .map(
          (b, i) => `<div class="vx-block">
            <div class="vx-block-head"><span>Блок ${i + 1} · фраза → ответ</span><button type="button" data-blk-del="${i}">убрать</button></div>
            <input class="vx-input" data-blk-i="${i}" data-blk-k="q" type="text" value="${esc(b.q || '')}" placeholder="Фраза пользователя (например: привет)" />
            <textarea class="vx-textarea" style="min-height:58px" data-blk-i="${i}" data-blk-k="a" placeholder="Что ответить">${esc(b.a || '')}</textarea>
          </div>`,
        )
        .join('');
      modeBlock = `
        <div class="vx-tabs">${tab('blocks', 'Конструктор блоков')}${tab('code', 'Редактор кода')}</div>
        ${
          wiz.mode === 'blocks'
            ? `${blocksHtml}
          <div class="vx-form-actions"><button class="btn btn-ghost btn-sm" id="vxBlkAdd" type="button">+ Добавить блок</button></div>
          <p class="vx-hint">Блоки соберутся в сценарий ИИ-бота: «если сообщение содержит фразу — ответь так».</p>`
            : `<label class="vx-label">Сценарий / инструкция для ИИ</label><textarea class="vx-textarea" data-wz="code" spellcheck="false" placeholder="Ты бот… Отвечай…">${esc(wiz.code)}</textarea>`
        }`;
    }

    host.innerHTML = `
      <div class="vx-form">
        ${head}
        ${modeBlock}
        ${wiz.error ? `<div class="vx-error">${esc(wiz.error)}</div>` : ''}
        <div class="vx-form-actions">
          <button class="btn btn-primary" id="vxWizGo" type="button" ${wiz.busy ? 'disabled' : ''}>${wiz.busy ? 'Собираем и подписываем…' : 'Готово'}</button>
          <button class="btn btn-ghost" id="vxWizCancel" type="button">Отмена</button>
        </div>
      </div>`;
    bindWizard(host);
  }

  function bindWizard(host) {
    const wiz = st.wizard;
    if (!wiz) return;
    host.querySelectorAll('[data-wz]').forEach((el) =>
      el.addEventListener('input', () => {
        wiz[el.dataset.wz] = el.value;
      }),
    );
    host.querySelectorAll('[data-wz-mode]').forEach((b) =>
      b.addEventListener('click', () => {
        wiz.mode = b.dataset.wzMode;
        renderWizard();
      }),
    );
    host.querySelectorAll('[data-btn-i]').forEach((el) =>
      el.addEventListener('input', () => {
        const i = Number(el.dataset.btnI);
        if (wiz.buttons[i]) wiz.buttons[i][el.dataset.btnK] = el.value;
      }),
    );
    host.querySelectorAll('[data-btn-del]').forEach((b) =>
      b.addEventListener('click', () => {
        wiz.buttons.splice(Number(b.dataset.btnDel), 1);
        renderWizard();
      }),
    );
    host.querySelector('#vxBtnAdd')?.addEventListener('click', () => {
      wiz.buttons.push({ label: '', icon: '✨', action: 'onClick' });
      renderWizard();
    });
    host.querySelectorAll('[data-blk-i]').forEach((el) =>
      el.addEventListener('input', () => {
        const i = Number(el.dataset.blkI);
        if (wiz.blocks[i]) wiz.blocks[i][el.dataset.blkK] = el.value;
      }),
    );
    host.querySelectorAll('[data-blk-del]').forEach((b) =>
      b.addEventListener('click', () => {
        wiz.blocks.splice(Number(b.dataset.blkDel), 1);
        if (!wiz.blocks.length) wiz.blocks.push({ q: '', a: '' });
        renderWizard();
      }),
    );
    host.querySelector('#vxBlkAdd')?.addEventListener('click', () => {
      wiz.blocks.push({ q: '', a: '' });
      renderWizard();
    });
    host.querySelector('#vxZipInput')?.addEventListener('change', (e) => void handleZipUpload(e.target.files?.[0]));
    host.querySelector('#vxWizGo')?.addEventListener('click', () => void submitWizard());
    host.querySelector('#vxWizCancel')?.addEventListener('click', () => V().closeModal());
  }

  /* ------------------------------ ZIP ------------------------------ */
  async function readZip(file) {
    const buf = await file.arrayBuffer();
    const dv = new DataView(buf);
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) throw new Error('Это не ZIP-архив');
    const total = dv.getUint16(eocd + 10, true);
    let off = dv.getUint32(eocd + 16, true);
    const files = {};
    const td = new TextDecoder();
    for (let n = 0; n < total; n++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      const method = dv.getUint16(off + 10, true);
      const csize = dv.getUint32(off + 20, true);
      const nameLen = dv.getUint16(off + 28, true);
      const extraLen = dv.getUint16(off + 30, true);
      const cmtLen = dv.getUint16(off + 32, true);
      const localOff = dv.getUint32(off + 42, true);
      const name = td.decode(new Uint8Array(buf, off + 46, nameLen));
      const lNameLen = dv.getUint16(localOff + 26, true);
      const lExtraLen = dv.getUint16(localOff + 28, true);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      const comp = new Uint8Array(buf, dataStart, csize);
      let out;
      if (method === 0) out = comp;
      else if (method === 8) {
        const ds = new DecompressionStream('deflate-raw');
        const stream = new Blob([comp]).stream().pipeThrough(ds);
        out = new Uint8Array(await new Response(stream).arrayBuffer());
      } else throw new Error('Неподдерживаемый метод сжатия в ZIP: ' + method);
      if (!name.endsWith('/')) files[name] = td.decode(out);
      off += 46 + nameLen + extraLen + cmtLen;
    }
    return files;
  }

  function normalizeZip(raw) {
    const names = Object.keys(raw).filter((n) => n && !n.startsWith('__MACOSX/') && !n.split('/').pop().startsWith('.')).sort();
    let prefix = '';
    if (names.length) {
      const first = names[0].split('/');
      if (first.length > 1) {
        const cand = first.slice(0, -1).join('/') + '/';
        if (names.every((n) => n.startsWith(cand))) prefix = cand;
      }
    }
    const files = {};
    for (const n of names) {
      const p = n.slice(prefix.length);
      if (p) files[p] = raw[n];
    }
    const findBase = (re) => Object.keys(files).find((p) => re.test(p.split('/').pop()));
    const manName = findBase(/^(manifest|voxly|vp|manifest\.vam)\.json$/i) || findBase(/manifest.*\.json$/i);
    let manifest = null;
    if (manName) {
      try {
        manifest = JSON.parse(String(files[manName]).replace(/^\uFEFF/, ''));
      } catch {
        throw new Error('Манифест в архиве (' + manName + ') — не JSON');
      }
      if (manifest && manifest.vam) manifest = manifest.vam;
    }
    const mainName = findBase(/^main\.js$/i) || findBase(/^index\.js$/i) || findBase(/\.js$/i);
    return { files, manifest, _manifest: manName || '', _main: mainName || '' };
  }

  async function handleZipUpload(file) {
    const wiz = st.wizard;
    if (!wiz || !file) return;
    wiz.error = '';
    try {
      if (!/\.zip$/i.test(file.name)) throw new Error('Выберите файл .zip');
      const raw = await readZip(file);
      const norm = normalizeZip(raw);
      if (!Object.keys(norm.files).length) throw new Error('Архив пуст');
      wiz.zipName = file.name;
      if (norm.manifest && typeof norm.manifest === 'object') applyManifestToWizard(norm.manifest, wiz);
      if (norm._main && norm.files[norm._main] !== undefined) wiz.code = norm.files[norm._main];
      wiz.files = {};
      for (const [p, txt] of Object.entries(norm.files)) {
        if (p === norm._main || p === norm._manifest) continue;
        wiz.files[p] = txt;
      }
      const total = Object.keys(norm.files).length;
      wiz.zipInfo = `Архив «${file.name}»: файлов — ${total}${norm._manifest ? ', манифест: ' + norm._manifest : ', манифест не найден (поля выше возьмём из формы)'}${norm._main ? ', код: ' + norm._main : ', main.js не найден — вставьте код в редакторе'}`;
    } catch (e) {
      wiz.zipInfo = '';
      wiz.error = e?.message || 'Не удалось прочитать .zip';
    }
    renderWizard();
  }

  /* ------------------------------ публикация ------------------------------ */
  function compileBlocks(wiz, blocks) {
    const name = wiz.name.trim() || 'Бот Voxly';
    const lines = [`Ты — бот «${name}» в мессенджере Voxly. Отвечай кратко, по-русски и по делу.`];
    if (wiz.descr.trim()) lines.push(`Описание: ${wiz.descr.trim()}`);
    lines.push('', 'Правила (блоки «фраза → ответ»):');
    blocks.forEach((b, i) => {
      lines.push(`${i + 1}. Если сообщение пользователя содержит «${b.q.trim()}» или похоже по смыслу — ответь: «${b.a.trim()}».`);
    });
    lines.push('', 'Если ни одно правило не подходит — вежливо ответь и предложи спросить иначе.');
    return lines.join('\n');
  }

  async function publishBotFromWizard(wiz) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    const name = String(wiz.name || '').trim();
    if (!name) throw new Error('Введите имя бота');
    let handle = String(wiz.handle || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/^_+|_+$/g, '');
    if (!handle) handle = 'bot_' + rid('', 6).replace(/[^a-z0-9]/g, '').slice(0, 6);
    handle = handle.slice(0, 24);
    let code = String(wiz.code || '').trim();
    if (wiz.mode === 'blocks') {
      const blocks = (wiz.blocks || []).filter((b) => b && String(b.q || '').trim() && String(b.a || '').trim());
      if (!blocks.length) throw new Error('Добавьте хотя бы один блок «фраза → ответ»');
      code = compileBlocks(wiz, blocks);
    }
    if (!code) throw new Error('Сценарий бота пуст — напишите код или добавьте блоки');
    const initials = (name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 2) || 'VX').toUpperCase();
    const { data, error } = await sb
      .from('bots')
      .insert({ owner_id: uid, name, handle, initials, tone: 'violet', description: String(wiz.descr || '').trim(), script_code: code, enabled: true })
      .select('id,name,handle')
      .maybeSingle();
    if (error) throw new Error(/duplicate|unique/i.test(error.message) ? 'Юзернейм @' + handle + ' уже занят' : error.message);
    await loadDev();
    return { id: data?.id, name, handle };
  }

  async function publishAppFromWizard(wiz) {
    const sb = V().sb;
    const uid = V().state?.session?.user?.id;
    const p = V().state?.profile || {};
    const key = st.devKey;
    if (!key) throw new Error('Нет подписи разработчика');
    if (!uid) throw new Error('Нужно войти в аккаунт');
    const name = String(wiz.name || '').trim();
    if (!name) throw new Error('Введите название приложения');
    const version = String(wiz.version || '1.0.0').trim() || '1.0.0';
    const code = String(wiz.code || '');
    if (!code.trim()) throw new Error('Нет кода приложения (main.js)');
    const files = { ...(wiz.files || {}) };
    for (const k of Object.keys(files)) {
      if (/^(manifest|voxly|vp|manifest\.vam)\.json$/i.test(k.split('/').pop())) delete files[k];
    }
    files['main.js'] = code;
    const buttons = (wiz.buttons || [])
      .filter((b) => b && (b.label || b.action))
      .map((b) => ({
        id: slug(b.action || b.label || 'btn'),
        label: String(b.label || 'Кнопка').slice(0, 24),
        icon: String(b.icon || '').slice(0, 4),
        action: String(b.action || 'onClick').slice(0, 30),
        placement: 'topbar',
      }));
    const id = rid('vxapp_', 8);
    const vam = {
      id,
      name,
      version,
      description: String(wiz.descr || '').trim(),
      icon: String(wiz.icon || '🧩').slice(0, 8),
      color: '#8b5cf6',
      author: { dev_id: key.dev_id, uid, handle: p.handle || '', name: p.name || p.handle || '' },
      buttons,
      entry: 'main.js',
      files,
      created_at: new Date().toISOString(),
    };
    const vas = {
      cert_id: key.cert_id,
      dev_id: key.dev_id,
      alg: key.alg,
      public_jwk: key.public_jwk,
      subject: { name: p.name || '', handle: p.handle || '' },
      issued_at: key.issued_at,
    };
    const signature = await signStr(key.private_jwk, canon(vam));
    if (!(await verifyStr(vas.public_jwk, canon(vam), signature))) throw new Error('Не удалось подписать манифест — ключ повреждён');
    const vp = { format: 'vp', spec: 1, vam, vas, signature };
    const blob = new Blob([JSON.stringify(vp)], { type: 'application/json' });
    const path = `${uid}/${id}-${version}.vp`;
    const { error: upErr } = await sb.storage.from('vp').upload(path, blob, { upsert: true, contentType: 'application/json' });
    if (upErr) throw new Error('Не удалось загрузить .vp: ' + upErr.message);
    const { data: pub } = sb.storage.from('vp').getPublicUrl(path);
    const vpUrl = pub?.publicUrl || '';
    if (!vpUrl) throw new Error('Не удалось получить ссылку на .vp');
    const { error: rowErr } = await sb.from('voxly_apps').upsert(
      {
        id,
        owner_id: uid,
        name: vam.name,
        version,
        description: vam.description,
        icon: vam.icon,
        manifest: vam,
        vp,
        vp_url: vpUrl,
        dev_id: key.dev_id,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (rowErr) throw new Error('Не удалось сохранить приложение: ' + rowErr.message);
    await loadDev();
    return { id, name: vam.name, version, vp, vpUrl, link: installLinkFor(vpUrl) };
  }

  async function submitWizard() {
    const wiz = st.wizard;
    if (!wiz || wiz.busy) return;
    wiz.error = '';
    wiz.busy = true;
    renderWizard();
    try {
      if (wiz.kind === 'app') wiz.result = await publishAppFromWizard(wiz);
      else wiz.result = await publishBotFromWizard(wiz);
    } catch (e) {
      wiz.error = e?.message || String(e);
    }
    wiz.busy = false;
    renderWizard();
  }
})();
