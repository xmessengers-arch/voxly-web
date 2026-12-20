import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://bqantrmbiidxtkygoxbx.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxYW50cm1iaWlkeHRreWdveGJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY1NTIxNjMsImV4cCI6MjEwMjEyODE2M30.GKtx1zgrJEQtm4YDkHPYMrUBdwzQ7wlWK4hJc5wjVb4';
const APP_DOWNLOAD_URL = 'https://xmessengers-arch.github.io/voxly-site/';

const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
});

/* ------------------------------------------------------------------ */
/*  Утилиты                                                            */
/* ------------------------------------------------------------------ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ROUTE_MARKERS = new Set(['user', 'u', 'group', 'g', 'grup', 'channel', 'k', 'chat', 'bot', 'b', 'app', 'login', 'signup', 'register', 'dl']);

function computeBase() {
  const segs = location.pathname.split('/').filter(Boolean);
  const idx = segs.findIndex((s) => ROUTE_MARKERS.has(s.toLowerCase()));
  if (idx >= 0) return idx === 0 ? '' : '/' + segs.slice(0, idx).join('/');
  const p = location.pathname.replace(/\/index\.html?$/i, '').replace(/\/+$/, '');
  return p === '/' ? '' : p;
}
const BASE = computeBase();
function url(path) {
  return (BASE || '') + path;
}
function currentRoute() {
  const all = location.pathname
    .split('/')
    .filter(Boolean)
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });
  const baseSegs = BASE.split('/').filter(Boolean);
  return all.slice(baseSegs.length);
}
function stripAt(s) {
  return String(s || '').replace(/^@+/, '').trim();
}

const TONES = {
  teal: '#14b8a6', violet: '#8b5cf6', pink: '#ec4899', rose: '#ec4899', amber: '#f59e0b',
  orange: '#f97316', blue: '#3b82f6', green: '#22c55e', red: '#ef4444', cyan: '#06b6d4',
  indigo: '#6366f1', purple: '#a855f7', yellow: '#eab308', lime: '#84cc16', sky: '#0ea5e9',
  fuchsia: '#d946ef', brown: '#a16207', slate: '#64748b',
};
function toneColor(t) {
  return TONES[String(t || '').toLowerCase()] || '#8b5cf6';
}

function computeInitials(existing, name, handle) {
  if (existing && String(existing).trim()) return String(existing).trim().toUpperCase().slice(0, 3);
  const src = String(name || handle || 'V').trim();
  const words = src.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (src.slice(0, 2) || 'V').toUpperCase();
}

function avatarHtml(p, size = 44, big = false) {
  const rawUrl = p?.avatar_url || p?.avatarUrl || '';
  const initials = computeInitials(p?.initials, p?.name, p?.handle);
  const bg = toneColor(p?.tone);
  let src = '';
  if (typeof rawUrl === 'string' && rawUrl.trim()) {
    const u = rawUrl.trim();
    src = /^(https?:|\/|data:)/i.test(u) ? u : `${SUPABASE_URL}/storage/v1/object/public/${u.replace(/^\/+/, '')}`;
  }
  const radius = big ? 'border-radius:28px;' : '';
  return `<span class="avatar${big ? ' big' : ''}" style="width:${size}px;height:${size}px;background:${bg};font-size:${Math.round(size * 0.36)}px;${radius}">${esc(initials)}${
    src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ''
  }</span>`;
}

function fmtTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }
  if (d.getFullYear() === now.getFullYear()) {
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
  }
  return d.toLocaleDateString('ru-RU');
}
function fmtDay(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const now = new Date();
  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return 'Сегодня';
  if (d.toDateString() === yest.toDateString()) return 'Вчера';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}

function toast(msg, kind = 'info') {
  const box = document.getElementById('toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'error' ? ' error' : '');
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity .25s';
    setTimeout(() => el.remove(), 260);
  }, 3800);
}

function translateAuthError(msg) {
  const m = String(msg || '');
  if (/invalid login credentials/i.test(m)) return 'Неверный логин или пароль.';
  if (/email not confirmed/i.test(m)) return 'Email ещё не подтверждён.';
  if (/user already registered|already been registered/i.test(m)) return 'Этот аккаунт уже зарегистрирован — попробуй войти.';
  if (/password should be at least/i.test(m)) return 'Пароль слишком короткий (минимум 6 символов).';
  if (/unable to validate email/i.test(m) || /invalid email/i.test(m)) return 'Некорректный логин или e-mail.';
  if (/rate limit|too many/i.test(m)) return 'Слишком много попыток. Подожди немного.';
  if (/failed to fetch|network/i.test(m)) return 'Нет связи с сервером. Проверь интернет.';
  return m || 'Что-то пошло не так.';
}
function translateSendError(msg) {
  const m = String(msg || '');
  if (/slow_down/i.test(m)) return 'Слишком быстро 🐢 Подожди пару секунд и отправь ещё раз.';
  if (/row-level security|permission denied|new row violates/i.test(m)) return 'Нет прав на отправку сообщения в этот чат.';
  if (/Собеседник ограничил|заглушен|mute/i.test(m)) return m;
  return m || 'Сообщение не отправлено.';
}

/* ------------------------------------------------------------------ */
/*  Состояние                                                          */
/* ------------------------------------------------------------------ */

const state = {
  session: null,
  profile: null,
  chats: [],
  activeChat: null,
  chatMembers: new Map(),
  messages: [],
  pollTimer: null,
  chatsTimer: null,
  sending: false,
  searchQuery: '',
};

const root = () => document.getElementById('app');
function setHtml(html) {
  document.body.classList.remove('in-app');
  const r = root();
  if (r) r.innerHTML = html;
}
function stopPolling() {
  if (state.pollTimer) {
    clearInterval(state.pollTimer);
    state.pollTimer = null;
  }
}
function stopChatsRefresh() {
  if (state.chatsTimer) {
    clearInterval(state.chatsTimer);
    state.chatsTimer = null;
  }
}
function stopTimers() {
  stopPolling();
  stopChatsRefresh();
}

/* ------------------------------------------------------------------ */
/*  API                                                                */
/* ------------------------------------------------------------------ */

async function doLogin(loginValue, password) {
  const v = stripAt(loginValue);
  if (!v) throw new Error('Введи @юзернейм или e-mail.');
  if (!password) throw new Error('Введи пароль.');
  let email = v;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(v)) {
    const { data, error } = await sb.rpc('get_email_by_handle', { p_handle: v.toLowerCase() });
    if (error) throw new Error(error.message || 'Ошибка входа');
    if (!data) throw new Error(`Пользователь с @${v.toLowerCase()} не найден. Проверь раскладку клавиатуры.`);
    email = data;
  }
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(translateAuthError(error.message));
  if (!data.session) throw new Error('Не удалось войти.');
  return data.session;
}

async function doSignup(name, handle, password) {
  const h = stripAt(handle).toLowerCase();
  if (!h) throw new Error('Придумай юзернейм.');
  if (!/^[a-z0-9_]{3,32}$/.test(h)) throw new Error('Юзернейм: 3–32 символа, латиница, цифры и _.');
  if (String(password || '').length < 6) throw new Error('Пароль слишком короткий (минимум 6 символов).');
  if (!String(name || '').trim()) throw new Error('Введи имя.');
  const email = `${h}@voxly.internal`;
  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) {
    if (/already|exists|duplicate/i.test(error.message || '')) throw new Error(`@${h} уже занят — придумай другой.`);
    throw new Error(translateAuthError(error.message));
  }
  if (!data.session) {
    throw new Error('Подтверждение email включено — войти сразу не получилось. Войди через «Войти».');
  }
  const uid = data.session.user.id;
  const initials = computeInitials(null, name, h);
  const { error: pe } = await sb.from('profiles').update({ name: String(name).trim(), handle: h, initials }).eq('id', uid);
  if (pe) {
    if (/duplicate|unique/i.test(pe.message || '')) throw new Error(`@${h} уже занят — придумай другой.`);
    throw new Error('Не удалось сохранить профиль: ' + pe.message);
  }
  return data.session;
}

async function fetchMyProfile(uid) {
  const { data, error } = await sb
    .from('profiles')
    .select('id,name,handle,initials,tone,avatar_url,bio,verified,online,last_seen,tier')
    .eq('id', uid)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function fetchProfileByHandle(handle) {
  const h = stripAt(handle).toLowerCase();
  if (!h) return null;
  const { data, error } = await sb
    .from('profiles')
    .select('id,name,handle,initials,tone,avatar_url,bio,verified,online,last_seen,tier')
    .eq('handle', h)
    .limit(1);
  if (error) throw error;
  return Array.isArray(data) && data.length ? data[0] : null;
}

async function fetchChats(uid) {
  const { data, error } = await sb.from('user_chats').select('*').eq('profile_id', uid);
  if (error) throw error;
  const rows = data || [];
  const pids = [...new Set(rows.map((r) => r.participant_id).filter(Boolean))];
  let pmap = new Map();
  if (pids.length) {
    const { data: profs } = await sb
      .from('profiles')
      .select('id,name,handle,initials,tone,avatar_url,verified,online,last_seen')
      .in('id', pids);
    pmap = new Map((profs || []).map((p) => [p.id, p]));
  }
  return rows
    .map((r) => {
      const p = r.participant_id ? pmap.get(r.participant_id) : null;
      return {
        id: r.id,
        name: p?.name || r.name || '',
        handle: p?.handle || r.handle || '',
        initials: p?.initials || r.initials || 'V',
        tone: p?.tone || r.tone || 'teal',
        avatar_url: p?.avatar_url || r.avatar_url || null,
        lastMessage: r.last_message || '',
        lastMessageAt: r.last_message_at || null,
        unread: Number(r.unread || 0),
        isGroup: !!r.is_group,
        isCommunity: !!r.is_community,
        isChannel: !!r.is_channel,
        ownerId: r.owner_id || null,
        participantId: r.participant_id || null,
        starred: !!r.starred,
      };
    })
    .sort((a, b) => {
      if (a.starred !== b.starred) return a.starred ? -1 : 1;
      return (Date.parse(b.lastMessageAt || 0) || 0) - (Date.parse(a.lastMessageAt || 0) || 0);
    });
}

async function reloadChats() {
  if (!state.session) return;
  try {
    state.chats = await fetchChats(state.session.user.id);
  } catch {
    /* сеть моргнула — оставим прежний список */
  }
}

async function fetchMessages(chatId) {
  const { data, error } = await sb
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: false })
    .limit(150);
  if (error) throw error;
  return (data || []).slice().reverse();
}

async function sendMessage(chatId, text) {
  const uid = state.session.user.id;
  const { data, error } = await sb
    .from('messages')
    .insert({ chat_id: chatId, sender_id: uid, text })
    .select('*')
    .single();
  if (error) throw error;
  const stamp = new Date().toISOString();
  sb.from('chats').update({ last_message: text, last_message_at: stamp }).eq('id', chatId).then(
    () => {},
    () => {},
  );
  sb.from('chat_members').update({ last_read_at: stamp }).eq('chat_id', chatId).eq('profile_id', uid).then(
    () => {},
    () => {},
  );
  return data;
}

function markRead(chatId) {
  if (!state.session) return;
  const uid = state.session.user.id;
  sb.from('chat_members')
    .update({ last_read_at: new Date().toISOString() })
    .eq('chat_id', chatId)
    .eq('profile_id', uid)
    .then(
      () => {},
      () => {},
    );
}

/* ------------------------------------------------------------------ */
/*  Роутер                                                             */
/* ------------------------------------------------------------------ */

async function route() {
  stopTimers();
  state.activeChat = null;
  state.messages = [];
  state.chatMembers = new Map();
  document.body.classList.remove('in-app');

  const segs = currentRoute();
  const first = (segs[0] || '').toLowerCase();
  if (!first) return renderLanding();
  if (first === 'login') return renderAuth('login');
  if (first === 'signup' || first === 'register') return renderAuth('signup');
  if (first === 'app') return renderApp();
  if (first === 'user' || first === 'u') return renderUserCard(stripAt(segs[1] || ''));
  if (['group', 'g', 'grup', 'channel', 'k', 'chat'].includes(first)) return renderGroupCard(stripAt(segs[1] || ''));
  if (first === 'bot' || first === 'b') return renderBotCard(stripAt(segs[1] || ''));
  if (first === 'dl') return renderDownload();
  return renderNotFound();
}

function maybeAutoOpenApp(deepLink) {
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  if (!mobile) return;
  setTimeout(() => {
    try {
      window.location.href = deepLink;
    } catch {
      /* ignore */
    }
  }, 400);
}

function deepUser(handle) {
  return `voxly-mobile://u/${encodeURIComponent(handle)}`;
}
function deepGroup(value) {
  return `voxly-mobile://grup/${encodeURIComponent(value)}`;
}
function deepBot(handle) {
  return `voxly-mobile://bot/${encodeURIComponent(handle)}`;
}

function copyCurrentLink() {
  const txt = location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(
      () => toast('Ссылка скопирована'),
      () => toast('Не удалось скопировать ссылку', 'error'),
    );
  } else {
    try {
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast('Ссылка скопирована');
    } catch {
      toast('Не удалось скопировать ссылку', 'error');
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Экраны: главная, авторизация, скачивание, 404                      */
/* ------------------------------------------------------------------ */

function topbarHtml(actions = '') {
  return `<header class="topbar">
    <a class="brand" href="${url('/')}"><img src="assets/icon.png" alt="" /> Voxly <span>Web</span></a>
    <nav>${actions}</nav>
  </header>`;
}

function renderLanding() {
  if (state.session) return renderApp();
  document.title = 'Voxly — мессенджер';
  setHtml(`
    ${topbarHtml(`
      <a class="btn btn-ghost btn-sm" href="${url('/login')}">Войти</a>
      <a class="btn btn-primary btn-sm" href="${url('/signup')}">Создать аккаунт</a>
    `)}
    <main class="landing">
      <section class="hero">
        <div class="badge">Веб-версия · работает прямо в браузере</div>
        <h1>Voxly — мессенджер,<br /><em>в котором есть всё</em></h1>
        <p class="lead">Личные чаты, группы, каналы и сообщества. Открывай Voxly в браузере или делись ссылкой-визиткой, которая сразу открывает контакт, группу или канал в приложении.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${url('/login')}">Войти в веб-версию</a>
          <a class="btn btn-ghost btn-lg" href="${APP_DOWNLOAD_URL}" target="_blank" rel="noopener">Скачать приложение</a>
        </div>
      </section>
      <section class="feature-grid">
        <div class="card">
          <div class="feat-ico">💬</div>
          <h3>Веб-версия мессенджера</h3>
          <p>Твои чаты из Voxly прямо в браузере: читай сообщения, пиши, отвечай — без установки приложения.</p>
        </div>
        <div class="card">
          <div class="feat-ico">🔗</div>
          <h3>Ссылки-визитки</h3>
          <p>Кидай ссылку в любой мессенджер — она откроет карточку профиля и предложит открыть чат в Voxly.</p>
          <code>${esc(location.origin + url('/user/@username'))}</code>
        </div>
        <div class="card">
          <div class="feat-ico">👥</div>
          <h3>Группы и каналы</h3>
          <p>Такие же ссылки для сообществ и каналов — одно нажатие, и человек уже в нужном чате.</p>
          <code>${esc(location.origin + url('/group/@channel'))}</code>
        </div>
      </section>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
}

function renderAuth(mode) {
  if (state.session) return renderApp();
  const isLogin = mode === 'login';
  const next = new URLSearchParams(location.search).get('next') || '';
  const nextQuery = next ? '?next=' + encodeURIComponent(next) : '';
  document.title = (isLogin ? 'Вход' : 'Регистрация') + ' — Voxly';
  setHtml(`
    ${topbarHtml('')}
    <main class="auth-wrap">
      <form class="card auth-card" id="authForm" novalidate>
        <h1>${isLogin ? 'Вход в Voxly' : 'Регистрация в Voxly'}</h1>
        <p class="muted">${isLogin ? 'Войди по @юзернейму или e-mail и паролю своего аккаунта Voxly.' : 'Создай аккаунт Voxly — и он сразу откроется в веб-версии и приложении.'}</p>
        ${
          isLogin
            ? ''
            : `<label class="field"><span>Имя</span><input name="name" autocomplete="name" placeholder="Например, Костя" maxlength="64" required /></label>`
        }
        <label class="field"><span>${isLogin ? 'Юзернейм или e-mail' : 'Юзернейм (@username)'}</span><input name="login" autocomplete="username" placeholder="${isLogin ? 'username или name@mail.ru' : 'username'}" maxlength="64" autocapitalize="off" spellcheck="false" required /></label>
        <label class="field"><span>Пароль</span><input name="password" type="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}" placeholder="••••••••" required /></label>
        <div class="form-error" id="authError" hidden></div>
        <button class="btn btn-primary btn-block" type="submit">${isLogin ? 'Войти' : 'Создать аккаунт'}</button>
        <p class="muted center" style="margin-top:14px;margin-bottom:0">
          ${
            isLogin
              ? `Нет аккаунта? <a href="${url('/signup')}${nextQuery}">Зарегистрироваться</a>`
              : `Уже есть аккаунт? <a href="${url('/login')}${nextQuery}">Войти</a>`
          }
        </p>
      </form>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
  const form = $('#authForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const btn = form.querySelector('button[type="submit"]');
    const errBox = $('#authError');
    errBox.hidden = true;
    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = 'Подожди…';
    try {
      let session;
      if (isLogin) session = await doLogin(String(fd.get('login') || ''), String(fd.get('password') || ''));
      else session = await doSignup(String(fd.get('name') || ''), String(fd.get('login') || ''), String(fd.get('password') || ''));
      state.session = session;
      const dest = next && next.startsWith('/') && !next.startsWith('//') ? next : url('/app');
      location.href = dest;
    } catch (err) {
      errBox.textContent = err?.message || 'Что-то пошло не так';
      errBox.hidden = false;
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}

function renderDownload() {
  document.title = 'Скачать Voxly';
  setHtml(`
    ${topbarHtml(`<a class="btn btn-ghost btn-sm" href="${url('/')}">На главную</a>`)}
    <main class="card-page">
      <section class="card card-profile">
        <div class="placeholder">📱</div>
        <h1>Приложение Voxly</h1>
        <p class="muted">Мобильное приложение Voxly для Android и другие продукты Voxly Team — на официальном сайте.</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${APP_DOWNLOAD_URL}" target="_blank" rel="noopener">Открыть страницу загрузки</a>
          <a class="btn btn-ghost btn-block" href="${url('/login')}">Открыть веб-версию</a>
        </div>
      </section>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
}

function renderNotFound() {
  document.title = 'Страница не найдена — Voxly';
  setHtml(`
    ${topbarHtml(`<a class="btn btn-ghost btn-sm" href="${url('/')}">На главную</a>`)}
    <main class="card-page">
      <section class="card card-profile">
        <div class="placeholder">?</div>
        <h1>Страница не найдена</h1>
        <p class="muted">Проверь ссылку — возможно, в ней опечатка.</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${url('/')}">На главную Voxly</a>
        </div>
      </section>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
}

/* ------------------------------------------------------------------ */
/*  Страницы-визитки                                                   */
/* ------------------------------------------------------------------ */

function cardShell(inner) {
  return `
    ${topbarHtml(
      state.session
        ? `<a class="btn btn-ghost btn-sm" href="${url('/app')}">Мои чаты</a>`
        : `<a class="btn btn-ghost btn-sm" href="${url('/login')}">Войти</a>`,
    )}
    <main class="card-page">
      <section class="card card-profile">${inner}</section>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `;
}

function bindCopyLink() {
  const btn = $('#copyLinkBtn');
  if (btn) btn.addEventListener('click', copyCurrentLink);
}

async function renderUserCard(handle) {
  document.title = `@${handle} — Voxly`;
  setHtml(cardShell(`<div class="muted">Загружаем профиль…</div>`));
  let profile = null;
  try {
    profile = await fetchProfileByHandle(handle);
  } catch {
    profile = null;
  }
  const deep = deepUser(handle);

  if (!profile) {
    document.title = `@${handle} — Voxly`;
    setHtml(
      cardShell(`
        <div class="placeholder">?</div>
        <h1>@${esc(handle || '—')}</h1>
        <p class="muted">Профиль @${esc(handle || '')} не найден в Voxly — возможно, ссылка устарела или юзернейм изменился.</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
          <a class="btn btn-ghost btn-block" href="${url('/')}">На главную</a>
        </div>
        <p class="hint">Если приложение Voxly установлено — кнопка «Открыть в Voxly» запустит его и попробует найти этого пользователя.</p>
      `),
    );
    bindCopyLink();
    maybeAutoOpenApp(deep);
    return;
  }

  const displayHandle = profile.handle || handle;
  document.title = `${profile.name || '@' + displayHandle} (@${displayHandle}) — Voxly`;
  const bio = profile.bio ? `<p class="bio">${esc(profile.bio)}</p>` : '';
  const status = profile.online
    ? `<div class="status"><span class="online-dot"></span> в сети</div>`
    : '';

  setHtml(
    cardShell(`
      ${avatarHtml(profile, 96, true)}
      <h1>${esc(profile.name || '@' + displayHandle)}${profile.verified ? '<span class="verified" title="Подтверждён">✓</span>' : ''}</h1>
      <div class="handle">@${esc(displayHandle)}</div>
      ${bio}
      ${status}
      <div class="card-actions">
        <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
        <button class="btn btn-secondary btn-block" id="webChatBtn" type="button">Написать в веб-версии</button>
        <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
      </div>
      <p class="hint">На телефоне ссылка сама попытается открыть приложение Voxly. Если оно не установлено — нажми «Написать в веб-версии» и общайся прямо в браузере.</p>
    `),
  );
  bindCopyLink();
  const webBtn = $('#webChatBtn');
  if (webBtn) {
    webBtn.addEventListener('click', async () => {
      if (!state.session) {
        const next = url('/app?user=' + encodeURIComponent(displayHandle));
        location.href = url('/login') + '?next=' + encodeURIComponent(next);
        return;
      }
      webBtn.disabled = true;
      webBtn.textContent = 'Открываем чат…';
      try {
        const { data: chatId, error } = await sb.rpc('create_direct_chat', { p_peer: profile.id });
        if (error || !chatId) throw error || new Error('Не удалось открыть чат');
        location.href = url('/app?chat=' + encodeURIComponent(chatId));
      } catch (e) {
        toast(e?.message || 'Не удалось открыть чат', 'error');
        webBtn.disabled = false;
        webBtn.textContent = 'Написать в веб-версии';
      }
    });
  }
  maybeAutoOpenApp(deep);
}

async function renderGroupCard(value) {
  document.title = `@${value} — Voxly`;
  setHtml(cardShell(`<div class="muted">Загружаем сообщество…</div>`));
  let channel = null;
  if (value) {
    try {
      const { data } = await sb.rpc('search_channels', { p_q: value });
      if (Array.isArray(data)) {
        const v = value.toLowerCase();
        channel = data.find((c) => String(c.handle || '').toLowerCase() === v) || data.find((c) => String(c.name || '').toLowerCase() === v) || null;
      }
    } catch {
      channel = null;
    }
  }
  const deepValue = channel?.handle || channel?.name || value;
  const deep = deepGroup(deepValue || value);

  if (channel) {
    document.title = `${channel.name || value} — Voxly`;
    const subs = Number(channel.subscriber_count || 0);
    const subsLabel = subs > 0 ? `${subs.toLocaleString('ru-RU')} подписчиков` : '';
    const initialsLike = {
      name: channel.name,
      handle: channel.handle,
      initials: channel.initials,
      tone: channel.tone,
      avatar_url: channel.avatar_url,
    };
    setHtml(
      cardShell(`
        ${avatarHtml(initialsLike, 96, true)}
        <h1>${esc(channel.name || '@' + value)}</h1>
        ${channel.handle ? `<div class="handle">@${esc(channel.handle)}</div>` : ''}
        ${subsLabel ? `<div class="channel-meta">Канал · ${esc(subsLabel)}</div>` : '<div class="channel-meta">Канал Voxly</div>'}
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
          <button class="btn btn-secondary btn-block" id="webOpenBtn" type="button">Открыть в веб-версии</button>
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        </div>
        <p class="hint">В приложении канал откроется сразу. В веб-версии будет доступен, если ты уже подписан.</p>
      `),
    );
    bindCopyLink();
    const openBtn = $('#webOpenBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        const dest = url('/app?chat=' + encodeURIComponent(channel.id));
        if (state.session) location.href = dest;
        else location.href = url('/login') + '?next=' + encodeURIComponent(dest);
      });
    }
    maybeAutoOpenApp(deep);
    return;
  }

  // Не нашли публично: всё равно даём кнопку приложения
  document.title = `@${value || ''} — Voxly`;
  setHtml(
    cardShell(`
      <div class="placeholder">👥</div>
      <h1>${value ? '@' + esc(value) : 'Сообщество Voxly'}</h1>
      <p class="muted">Не удалось показать сообщество по этой ссылке: возможно, оно приватное или ссылка устарела. Открой её в приложении Voxly.</p>
      <div class="card-actions">
        <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
        <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        <a class="btn btn-ghost btn-block" href="${url('/')}">На главную</a>
      </div>
      <p class="hint">Приложение найдёт группу или канал среди твоих чатов и в публичном поиске.</p>
    `),
  );
  bindCopyLink();
  maybeAutoOpenApp(deep);
}

async function renderBotCard(handle) {
  document.title = `@${handle} — Voxly`;
  setHtml(cardShell(`<div class="muted">Загружаем бота…</div>`));
  let botInfo = null;
  if (handle) {
    try {
      const { data } = await sb.rpc('bot_page', { p_handle: handle });
      if (data && typeof data === 'object') botInfo = data;
    } catch {
      botInfo = null;
    }
  }
  const deep = deepBot(botInfo?.handle || handle);
  if (botInfo) {
    document.title = `${botInfo.name || handle} — бот Voxly`;
    setHtml(
      cardShell(`
        ${avatarHtml(botInfo, 96, true)}
        <h1>${esc(botInfo.name || '@' + handle)}</h1>
        <div class="handle">@${esc(botInfo.handle || handle)} · бот</div>
        ${botInfo.description ? `<p class="bio">${esc(botInfo.description)}</p>` : ''}
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        </div>
        <p class="hint">Бот откроется в приложении Voxly.</p>
      `),
    );
    bindCopyLink();
    maybeAutoOpenApp(deep);
    return;
  }
  setHtml(
    cardShell(`
      <div class="placeholder">🤖</div>
      <h1>@${esc(handle || '—')}</h1>
      <p class="muted">Бот @${esc(handle || '')} не найден в Voxly.</p>
      <div class="card-actions">
        <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
        <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        <a class="btn btn-ghost btn-block" href="${url('/')}">На главную</a>
      </div>
    `),
  );
  bindCopyLink();
  maybeAutoOpenApp(deep);
}

/* ------------------------------------------------------------------ */
/*  Веб-версия мессенджера                                             */
/* ------------------------------------------------------------------ */

async function renderApp() {
  if (!state.session) {
    const next = url('/app') + location.search;
    return navigate('/login?next=' + encodeURIComponent(next), true);
  }
  const uid = state.session.user.id;
  document.title = 'Voxly — чаты';
  setHtml(`<div class="app-loading">Загружаем Voxly…</div>`);
  try {
    if (!state.profile || state.profile.id !== uid) state.profile = await fetchMyProfile(uid);
    state.chats = await fetchChats(uid);
  } catch (e) {
    setHtml(`
      <div class="app-loading">
        <div style="text-align:center">
          <p>Не удалось загрузить данные: ${esc(e?.message || 'ошибка сети')}</p>
          <button class="btn btn-primary" id="retryApp" type="button">Повторить</button>
        </div>
      </div>`);
    $('#retryApp')?.addEventListener('click', () => renderApp());
    return;
  }

  const p = state.profile || { name: state.session.user.email || 'Профиль', initials: 'V', tone: 'violet' };
  setHtml(`
    <div class="messenger" id="messenger">
      ${topbarHtml(`
        <span class="me-chip">${avatarHtml(p, 28)}<span class="me-name">${esc(p.name || p.handle || 'Профиль')}</span></span>
        <button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">Выйти</button>
      `)}
      <div class="workspace">
        <aside class="sidebar" id="sidebar">
          <div class="sidebar-search"><input id="chatSearch" type="search" placeholder="Поиск по чатам" value="${esc(state.searchQuery)}" autocomplete="off" /></div>
          <div class="chats" id="chatsList"></div>
        </aside>
        <section class="chatpane" id="chatPane"></section>
      </div>
    </div>
  `);
  document.body.classList.add('in-app');
  renderChatsList();
  renderChatPlaceholder();

  $('#chatSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value || '';
    renderChatsList();
  });
  $('#logoutBtn').addEventListener('click', async () => {
    stopTimers();
    try {
      await sb.auth.signOut();
    } catch {
      /* ignore */
    }
    state.session = null;
    state.profile = null;
    state.chats = [];
    state.activeChat = null;
    state.messages = [];
    location.href = url('/');
  });

  startChatsRefresh();

  const params = new URLSearchParams(location.search);
  const userParam = params.get('user');
  const chatParam = params.get('chat');
  if (userParam) {
    const handle = stripAt(userParam);
    try {
      const person = await fetchProfileByHandle(handle);
      if (!person) toast(`Пользователь @${handle} не найден`);
      else if (person.id === uid) toast('Это твой профиль 🙂');
      else {
        const { data: chatId, error } = await sb.rpc('create_direct_chat', { p_peer: person.id });
        if (error || !chatId) throw error || new Error('Не удалось открыть чат');
        await reloadChats();
        renderChatsList();
        await openChat(chatId, true);
      }
    } catch (e) {
      toast(e?.message || 'Не удалось открыть чат', 'error');
    }
  } else if (chatParam) {
    await openChat(chatParam, false);
  }
}

function navigate(path, replace = false) {
  const u = url(path);
  if (replace) history.replaceState(null, '', u);
  else location.href = u;
}

function renderChatsList() {
  const list = $('#chatsList');
  if (!list) return;
  const q = (state.searchQuery || '').trim().toLowerCase();
  const chats = q
    ? state.chats.filter((c) => (c.name || '').toLowerCase().includes(q) || (c.handle || '').toLowerCase().includes(q))
    : state.chats;
  if (!chats.length) {
    list.innerHTML = `<div class="empty-hint">${
      state.chats.length ? 'Ничего не найдено' : 'Чатов пока нет. Открой ссылку на профиль или напиши в приложении Voxly.'
    }</div>`;
    return;
  }
  list.innerHTML = chats
    .map((c) => {
      const tag = c.isChannel ? '<em>канал</em>' : c.isGroup || c.isCommunity ? '<em>группа</em>' : '';
      const unread = c.unread > 0 ? `<span class="unread">${c.unread > 99 ? '99+' : c.unread}</span>` : '';
      const preview = c.lastMessage || (c.handle ? '@' + c.handle : 'Нет сообщений');
      return `<button class="chat-item${state.activeChat && state.activeChat.id === c.id ? ' active' : ''}" data-chat-id="${esc(c.id)}" type="button">
        ${avatarHtml(c, 46)}
        <span class="chat-meta">
          <span class="chat-row">
            <span class="chat-name">${esc(c.name || 'Чат')}${tag}</span>
            <span class="chat-time">${esc(fmtTime(c.lastMessageAt))}</span>
          </span>
          <span class="chat-row">
            <span class="chat-preview">${esc(preview)}</span>
            ${unread}
          </span>
        </span>
      </button>`;
    })
    .join('');
  $$('[data-chat-id]', list).forEach((el) => {
    el.addEventListener('click', () => {
      void openChat(el.getAttribute('data-chat-id'));
    });
  });
}

function renderChatPlaceholder() {
  const pane = $('#chatPane');
  if (pane) {
    pane.innerHTML = `<div class="chat-empty">
      <div class="chat-empty-ico">💬</div>
      <h3>Выбери чат</h3>
      <p class="muted">Слева — твои чаты из Voxly. Открывай и общайся прямо из браузера.</p>
    </div>`;
  }
  document.getElementById('messenger')?.classList.remove('chat-open');
}

async function openChat(chatId, replaceUrl = false) {
  stopPolling();
  let chat = state.chats.find((c) => c.id === chatId) || null;
  const pane = $('#chatPane');
  if (pane) pane.innerHTML = `<div class="chat-empty"><div class="muted">Загружаем чат…</div></div>`;
  state.activeChat = null;
  state.messages = [];
  state.chatMembers = new Map();
  try {
    if (!chat) {
      await reloadChats();
      chat = state.chats.find((c) => c.id === chatId) || null;
      renderChatsList();
    }
    const { data: chatRow, error: chErr } = await sb
      .from('chats')
      .select('id,name,handle,description,owner_id,is_group,is_community,is_channel,only_admins')
      .eq('id', chatId)
      .maybeSingle();
    if (chErr) throw chErr;
    if (!chatRow) throw new Error('Чат не найден или у тебя нет к нему доступа. Вступи в приложении Voxly.');
    if (!chat) {
      chat = {
        id: chatRow.id,
        name: chatRow.name || '',
        handle: chatRow.handle || '',
        initials: 'V',
        tone: 'violet',
        avatar_url: null,
        lastMessage: '',
        lastMessageAt: null,
        unread: 0,
        isGroup: !!chatRow.is_group,
        isCommunity: !!chatRow.is_community,
        isChannel: !!chatRow.is_channel,
      };
    }
    chat.description = chatRow.description || '';
    chat.ownerId = chatRow.owner_id || chat.ownerId || null;

    // Участники (профили) — для имён в группах и заголовка ЛС
    try {
      const { data: members } = await sb
        .from('chat_members')
        .select('profile_id, role, profiles:profile_id(id,name,handle,initials,tone,avatar_url)')
        .eq('chat_id', chatId);
      for (const m of members || []) {
        const pr = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
        if (pr && pr.id) state.chatMembers.set(pr.id, pr);
      }
    } catch {
      /* не критично */
    }
    if (!chat.isGroup && !chat.isCommunity && !chat.isChannel) {
      const uid = state.session.user.id;
      const peer = [...state.chatMembers.values()].find((x) => x.id !== uid);
      if (peer) {
        chat.name = peer.name || chat.name;
        chat.handle = peer.handle || chat.handle;
        chat.initials = peer.initials || chat.initials;
        chat.tone = peer.tone || chat.tone;
        chat.avatar_url = peer.avatar_url || chat.avatar_url;
      }
    }
    state.activeChat = chat;
    state.messages = await fetchMessages(chatId);
    if (replaceUrl) history.replaceState(null, '', url('/app?chat=' + encodeURIComponent(chatId)));
    renderChatPane();
    renderChatsList();
    document.getElementById('messenger')?.classList.add('chat-open');
    markRead(chatId);
    scrollMessagesBottom();
    startPolling(chatId);
    reloadChats()
      .then(() => renderChatsList())
      .catch(() => {});
  } catch (e) {
    if (pane) {
      pane.innerHTML = `<div class="chat-empty">
        <h3>Чат недоступен</h3>
        <p class="muted">${esc(e?.message || 'Не удалось открыть чат')}</p>
        <a class="btn btn-ghost" href="${url('/app')}">К списку чатов</a>
      </div>`;
    }
  }
}

function chatSubtitle(chat) {
  if (chat.handle) return '@' + chat.handle;
  if (chat.isChannel) return 'канал';
  if (chat.isGroup || chat.isCommunity) {
    const n = state.chatMembers.size;
    return n > 0 ? `${n} участников` : 'группа';
  }
  return 'личный чат';
}

function renderChatPane() {
  const pane = $('#chatPane');
  const chat = state.activeChat;
  if (!pane || !chat) return;
  const isChannel = !!chat.isChannel;
  const canWrite = !isChannel;
  pane.innerHTML = `
    <header class="chat-header">
      <button class="back-btn" id="backBtn" type="button" aria-label="Назад">←</button>
      ${avatarHtml(chat, 40)}
      <div class="chat-title">
        <div class="chat-title-name">${esc(chat.name || 'Чат')}</div>
        <div class="chat-title-sub">${esc(chatSubtitle(chat))}</div>
      </div>
    </header>
    <div class="messages" id="messagesList"></div>
    ${
      canWrite
        ? `<form class="composer" id="composerForm">
             <input id="messageInput" class="composer-input" placeholder="Сообщение…" autocomplete="off" maxlength="4000" />
             <button class="btn btn-primary send-btn" type="submit" aria-label="Отправить">➤</button>
           </form>`
        : `<div class="composer composer-readonly">Публикация в каналах — в приложении Voxly. Читать можно здесь.</div>`
    }
  `;
  $('#backBtn')?.addEventListener('click', () => {
    stopPolling();
    state.activeChat = null;
    state.messages = [];
    history.replaceState(null, '', url('/app'));
    renderChatPlaceholder();
    renderChatsList();
  });
  renderMessages();
  const form = $('#composerForm');
  if (form) form.addEventListener('submit', onSendMessage);
}

function renderMessages() {
  const box = $('#messagesList');
  if (!box) return;
  const uid = state.session.user.id;
  const chat = state.activeChat;
  if (!chat) return;
  const rows = state.messages.filter((m) => !m.is_deleted);
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  if (!rows.length) {
    box.innerHTML = `<div class="empty-hint">Сообщений пока нет — напиши первым.</div>`;
    return;
  }
  let html = '';
  let lastDay = '';
  for (const m of rows) {
    const day = m.created_at ? new Date(m.created_at).toDateString() : '';
    if (day && day !== lastDay) {
      lastDay = day;
      html += `<div class="day-sep"><span>${esc(fmtDay(m.created_at))}</span></div>`;
    }
    const mine = m.sender_id === uid;
    const author = state.chatMembers.get(m.sender_id);
    const authorName = author ? author.name || '@' + (author.handle || '') : m.sender_name || m.sender_handle || 'Участник';
    const showAuthor = !mine && (chat.isGroup || chat.isCommunity || chat.isChannel) && authorName;
    let content;
    if (m.encrypted) content = `<span class="locked">🔒 Зашифрованное сообщение — открой в приложении Voxly</span>`;
    else content = esc(m.text || '');
    const att = m.attachment_url || m.media_url;
    let attHtml = '';
    if (att) {
      const name = m.attachment_name || m.attachment_type || 'Вложение';
      if (/^https?:\/\//i.test(String(att))) attHtml = `<a class="att-link" href="${esc(att)}" target="_blank" rel="noopener">📎 ${esc(name)}</a>`;
      else attHtml = `<span class="att-link">📎 ${esc(name)}</span>`;
    }
    html += `<div class="msg${mine ? ' mine' : ''}">
      ${showAuthor ? `<div class="msg-author">${esc(authorName)}</div>` : ''}
      <div class="bubble">
        ${content ? `<div class="bubble-text">${content}</div>` : ''}
        ${attHtml}
        <span class="msg-time">${esc(fmtTime(m.created_at))}</span>
      </div>
    </div>`;
  }
  box.innerHTML = html;
  if (nearBottom) scrollMessagesBottom();
}

function scrollMessagesBottom() {
  const box = $('#messagesList');
  if (box) box.scrollTop = box.scrollHeight;
}

async function onSendMessage(e) {
  e.preventDefault();
  const input = $('#messageInput');
  const chat = state.activeChat;
  if (!input || !chat || state.sending) return;
  const text = input.value.trim();
  if (!text) return;
  state.sending = true;
  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;
  try {
    await sendMessage(chat.id, text);
    input.value = '';
    const rows = await fetchMessages(chat.id);
    state.messages = rows;
    renderMessages();
    scrollMessagesBottom();
    const c = state.chats.find((x) => x.id === chat.id);
    if (c) {
      c.lastMessage = text;
      c.lastMessageAt = new Date().toISOString();
      renderChatsList();
    }
  } catch (err) {
    toast(translateSendError(err?.message || String(err)), 'error');
  } finally {
    state.sending = false;
    if (btn) btn.disabled = false;
    input.focus();
  }
}

function startPolling(chatId) {
  stopPolling();
  state.pollTimer = setInterval(async () => {
    if (!state.activeChat || state.activeChat.id !== chatId) return;
    try {
      const rows = await fetchMessages(chatId);
      const prev = state.messages;
      const lastA = prev[prev.length - 1];
      const lastB = rows[rows.length - 1];
      const same = rows.length === prev.length && (lastA?.id || '') === (lastB?.id || '') && String(lastA?.text || '') === String(lastB?.text || '');
      if (same) return;
      state.messages = rows;
      renderMessages();
      markRead(chatId);
    } catch {
      /* сеть моргнула — попробуем на следующем тике */
    }
  }, 3000);
}

function startChatsRefresh() {
  stopChatsRefresh();
  state.chatsTimer = setInterval(async () => {
    if (!state.session) return;
    await reloadChats();
    renderChatsList();
  }, 15000);
}

/* ------------------------------------------------------------------ */
/*  Старт                                                              */
/* ------------------------------------------------------------------ */

async function boot() {
  try {
    const { data } = await sb.auth.getSession();
    state.session = data?.session || null;
  } catch {
    state.session = null;
  }
  window.addEventListener('popstate', () => {
    void route();
  });
  await route();
}

void boot();
