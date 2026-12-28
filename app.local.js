import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

let __PROXY_MODE = false;
try { __PROXY_MODE = localStorage.getItem('voxly_proxy_mode') === '1'; } catch {}
const PROXY_URL = 'https://voxly-bridge-voxly.onreza.app';
const DIRECT_SUPABASE = 'https://bqantrmbiidxtkygoxbx.supabase.co';
function supabaseUrl() { return __PROXY_MODE ? PROXY_URL : DIRECT_SUPABASE; }
function garlandBaseUrl() { return (__PROXY_MODE ? PROXY_URL : DIRECT_SUPABASE) + '/storage/v1/object/public/attachments/garlands/'; }
function profileWallpaperBaseUrl() { return (__PROXY_MODE ? PROXY_URL : DIRECT_SUPABASE) + '/storage/v1/object/public/attachments/wallpapers/profile/'; }
function wallpaperBaseUrl() { return (__PROXY_MODE ? PROXY_URL : DIRECT_SUPABASE) + '/storage/v1/object/public/voxly-media/wallpapers/'; }
function ecsrUrl() { return __PROXY_MODE ? PROXY_URL + '/functions/v1/voxly-ecsr' : 'https://bqantrmbiidxtkygoxbx.functions.supabase.co/voxly-ecsr'; }
function applyProxyMode(on) {
  try { localStorage.setItem('voxly_proxy_mode', on === true ? '1' : '0'); } catch {}
  location.reload();
}
const SUPABASE_URL = supabaseUrl();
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

/* ------------------------------------------------------------------ */
/*  SVG-иконки (вместо эмодзи в интерфейсе)                            */
/* ------------------------------------------------------------------ */

const ICON_PATHS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  more: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  key: '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  starFill: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
  leave: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  scroll: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  lockOpen: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  pin: '<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  reply: '<path d="m9 14-5-5 5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v4"/>',
  forward: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0-6 6v4"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  pencil: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  bellOff: '<path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><path d="m2 2 20 20"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 3v4M21 5h-4M5 17v4M7 19H3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
  gamepad: '<path d="M6 11h4M8 9v4"/><path d="M15 12h.01M18 10h.01"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59c-.06.62-.24 1.82-.44 2.75a18 18 0 0 0-.26 2.92 2 2 0 0 0 2 2c1.5 0 2.5-1 3-2h5.5c.5 1 1.5 2 3 2a2 2 0 0 0 2-2 18 18 0 0 0-.26-2.92c-.2-.93-.38-2.13-.44-2.75A4 4 0 0 0 17.32 5z"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bot: '<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCheck: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="7.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r="1.2" fill="currentColor" stroke="none"/><path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 22 10.9C22 6 17.5 2 12 2z"/>',
  diamond: '<path d="M6 3h12l4 6-10 13L2 9l4-6z"/><path d="M2 9h20M9 3l3 18M15 3l-3 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
};

function ic(name, size = 18, cls = '') {
  const body = ICON_PATHS[name] || '';
  return `<svg class="ico${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

const ROUTE_MARKERS = new Set(['user', 'u', 'group', 'g', 'grup', 'channel', 'k', 'chat', 'bot', 'b', 'server', 's', 'app', 'login', 'signup', 'register', 'dl']);

const ECSR_URL = ecsrUrl();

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
function safeNext(next) {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return url('/app');
  if (BASE && next !== BASE && !next.startsWith(BASE + '/') && !next.startsWith(BASE + '?')) return url('/app');
  return next;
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

function garlandHtml(variant, size) {
  if (!variant) return '';
  const art = GARLAND_ART[variant];
  if (art) {
    const side = Math.round(size * art.scale);
    return `<img class="avatar-garland art" src="${esc(GARLAND_STORAGE + art.file)}" alt="" loading="eager" decoding="async" style="width:${side}px;height:${side}px;margin-left:${-side / 2}px;margin-top:${-side / 2}px" onerror="this.remove()">`;
  }
  if (!garlandById(variant)) return '';
  const side = Math.round(size * 1.26);
  return `<span class="avatar-garland garland-ring ${esc(variant)}" style="width:${side}px;height:${side}px;margin-left:${-side / 2}px;margin-top:${-side / 2}px"></span>`;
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
  const avatar = `<span class="avatar${big ? ' big' : ''}" style="width:${size}px;height:${size}px;background:${bg};font-size:${Math.round(size * 0.36)}px;${radius}">${esc(initials)}${
    src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async" draggable="false" onerror="this.remove()">` : ''
  }</span>`;
  const plus = String(p?.tier || '') === 'unit_plus' || p?.isPlus === true;
  const hideOthers = getWebPrefs().hideOthersGarlands;
  const isSelfProfile = !!(p?.id && state.profile && p.id === state.profile.id);
  const garland = plus && p?.garland && (!hideOthers || isSelfProfile) ? garlandHtml(p.garland, size) : '';
  return garland ? `<span class="avatar-garland-wrap${big ? ' big' : ''}">${avatar}${garland}</span>` : avatar;
}

function fmtTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    const tmOpts = getWebPrefs().showSeconds ? { hour: '2-digit', minute: '2-digit', second: '2-digit' } : { hour: '2-digit', minute: '2-digit' };
    return d.toLocaleTimeString('ru-RU', tmOpts);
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
  if (/slow_down/i.test(m)) return 'Слишком быстро. Подожди пару секунд и отправь ещё раз.';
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
  stories: [],
  activeChat: null,
  chatMembers: new Map(),
  messages: [],
  pollTimer: null,
  chatsTimer: null,
  sending: false,
  searchQuery: '',
  sidebarTab: 'chats',
  servers: [],
  server: null,
  serverChannels: [],
  serverChannel: null,
  serverMessages: [],
  serverPollTimer: null,
  serverSending: false,
  serverSearchResults: [],
  chatRole: '',
  reactions: new Map(),
  replyTo: null,
  editing: null,
  readInfo: null,
  photoFiles: [],
  sendingFiles: false,
  peerNfts: [],
  myNfts: [],
  peerTypingAt: 0,
  typingChannel: null,
  typingExpireTimer: null,
  lastTypingSentAt: 0,
  highlightId: null,
  chatRealtime: null,
  chatsRealtime: null,
  rtRefreshTimer: null,
  chatsRefreshTimer: null,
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
function stopServerPolling() {
  if (state.serverPollTimer) {
    clearInterval(state.serverPollTimer);
    state.serverPollTimer = null;
  }
}
function stopTypingChannel() {
  if (state.typingChannel) {
    try {
      sb.removeChannel(state.typingChannel);
    } catch {
      /* ignore */
    }
    state.typingChannel = null;
  }
  clearTimeout(state.typingExpireTimer);
  state.peerTypingAt = 0;
}
function stopTimers() {
  stopPolling();
  stopChatsRefresh();
  stopServerPolling();
  stopTypingChannel();
  stopChatRealtime();
  stopChatsRealtime();
  if (__spentTimer) { clearInterval(__spentTimer); __spentTimer = null; }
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
    .select('id,name,handle,initials,tone,avatar_url,bio,verified,is_dev,created_at,badges,online,last_seen,tier,balance,garland,profile_wallpaper')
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
    .select('id,name,handle,initials,tone,avatar_url,bio,verified,online,last_seen,tier,garland,profile_wallpaper,created_at,msg_count,time_spent_seconds')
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
      .select('id,name,handle,initials,tone,avatar_url,verified,online,last_seen,tier,garland')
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
        tier: p?.tier || null,
        garland: p?.garland || null,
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
  const rows = (data || []).slice().reverse();
  await decryptRows(chatId, rows);
  try {
    state.reactions = await loadReactionMap(rows.map((m) => m.id));
  } catch {
    /* реакции не критичны */
  }
  return rows;
}

async function loadReactionMap(messageIds) {
  const result = new Map();
  const ids = (messageIds || []).filter(Boolean);
  if (!ids.length) return result;
  const uid = state.session?.user?.id;
  const { data } = await sb.from('reactions').select('message_id, profile_id, emoji').in('message_id', ids);
  for (const r of data || []) {
    let byEmoji = result.get(r.message_id);
    if (!byEmoji) {
      byEmoji = new Map();
      result.set(r.message_id, byEmoji);
    }
    const rec = byEmoji.get(r.emoji);
    if (rec) {
      rec.count += 1;
      if (r.profile_id === uid) rec.mine = true;
    } else byEmoji.set(r.emoji, { count: 1, mine: r.profile_id === uid });
  }
  const out = new Map();
  for (const [mid, byEmoji] of result) {
    out.set(mid, [...byEmoji.entries()].map(([emoji, v]) => ({ emoji, count: v.count, mine: v.mine })));
  }
  return out;
}

async function sendMessage(chatId, text, extra = {}) {
  const uid = state.session.user.id;
  const chat = state.activeChat;
  const isChannel = !!(chat && chat.isChannel);
  let data;
  if (isChannel) {
    const { data: row, error } = await sb.rpc('send_channel_post', { p_chat: chatId, p_text: text, p_reply_to: extra.reply_to_id || null });
    if (error) throw error;
    data = row;
  } else {
    const { data: row, error } = await sb
      .from('messages')
      .insert({ chat_id: chatId, sender_id: uid, text, ...extra })
      .select('*')
      .single();
    if (error) throw error;
    data = row;
  }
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

async function uploadChatFile(chatId, file) {
  const uid = state.session.user.id;
  const token = await getAccessToken();
  const safe = String(file.name || 'file').replace(/[^\w.\-]+/g, '_') || 'file';
  const path = `${chatId}/${Date.now()}-${safe}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/attachments/${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      apikey: SUPABASE_ANON_KEY,
      'Content-Type': file.type || 'application/octet-stream',
      'x-upsert': 'true',
    },
    body: file,
  });
  if (!res.ok) throw new Error(`Не удалось загрузить файл (${res.status})`);
  const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/attachments/${path}`;
  const { data, error } = await sb
    .from('messages')
    .insert({
      chat_id: chatId,
      sender_id: uid,
      text: '',
      attachment_url: publicUrl,
      attachment_name: file.name || safe,
      attachment_type: file.type || 'application/octet-stream',
      attachment_size: file.size || null,
    })
    .select('*')
    .single();
  if (error || !data) throw error || new Error('Файл не отправлен');
  const stamp = new Date().toISOString();
  sb.from('chats').update({ last_message: file.name || safe, last_message_at: stamp }).eq('id', chatId).then(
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

async function fetchReadInfo(chatId) {
  try {
    const { data, error } = await sb.rpc('get_chat_read_info', { p_chat_id: chatId });
    if (error) return null;
    return { myLastRead: data?.my_last_read || null, peerLastRead: data?.peer_last_read || null, memberCount: Number(data?.member_count || 0) };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/*  E2E-расшифровка через ECSR (те же ключи, что в приложении)         */
/* ------------------------------------------------------------------ */

const decryptedCache = new Map();
const failedDecrypt = new Set();

async function getAccessToken() {
  try {
    const { data } = await sb.auth.getSession();
    return data?.session?.access_token || '';
  } catch {
    return '';
  }
}

async function recoverBatch(chatId, ids) {
  const list = (ids || []).filter(Boolean).slice(0, 300);
  if (!list.length) return new Map();
  const token = await getAccessToken();
  if (!token) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${ECSR_URL}/recover`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, message_ids: list }),
      signal: ctrl.signal,
    });
    const data = await res.json();
    const texts = data?.texts;
    if (data?.ok !== true || !texts || typeof texts !== 'object') return null;
    const out = new Map();
    for (const [id, text] of Object.entries(texts)) {
      if (typeof text === 'string') out.set(id, text);
    }
    return out;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function decryptRows(chatId, rows) {
  const need = [];
  for (const r of rows || []) {
    if (r.encrypted && !decryptedCache.has(r.id) && !failedDecrypt.has(r.id)) need.push(r.id);
  }
  if (!need.length) return false;
  const recovered = await recoverBatch(chatId, need);
  if (!recovered) return false;
  for (const id of need) {
    if (recovered.has(id)) decryptedCache.set(id, recovered.get(id));
    else {
      if (failedDecrypt.size > 400) failedDecrypt.clear();
      failedDecrypt.add(id);
    }
  }
  return true;
}

function messageDisplayText(m) {
  if (!m.encrypted) return { text: m.text || '', state: 'ok' };
  if (decryptedCache.has(m.id)) return { text: decryptedCache.get(m.id), state: 'ok' };
  if (failedDecrypt.has(m.id)) return { text: '', state: 'failed' };
  return { text: '', state: 'pending' };
}

function resolveMediaUrl(path) {
  if (!path) return null;
  const p = String(path);
  if (p.startsWith('telegram-file:')) {
    return `${SUPABASE_URL}/functions/v1/telegram-media?f=${encodeURIComponent(p.slice('telegram-file:'.length))}`;
  }
  if (/^https?:\/\//i.test(p)) return p;
  if (/^(\/|data:|blob:)/i.test(p)) return p;
  return `${SUPABASE_URL}/storage/v1/object/public/${p.replace(/^\/+/, '')}`;
}

function nftImageUrl(image, assetId) {
  if (!image) return null;
  if (/^https?:\/\/picsum\.photos\//i.test(image)) return `${SUPABASE_URL}/storage/v1/object/public/attachments/nft/${assetId}.jpg`;
  return resolveMediaUrl(image);
}

const NFT_ANIM_KINDS = { sparkle: 'sparkle', sparkles: 'sparkle', pulse: 'pulse', shake: 'shake', glitch: 'glitch', spin: 'spin' };
function nftAnimKind(animation) {
  const v = String(animation || '').trim().toLowerCase();
  return NFT_ANIM_KINDS[v] || null;
}
function nftAnimUrl(animation) {
  const v = String(animation || '').trim();
  if (!v) return null;
  return NFT_ANIM_KINDS[v.toLowerCase()] ? null : resolveMediaUrl(v);
}

const RARITY_COLOR = { common: '#94A3B8', rare: '#38BDF8', epic: '#A78BFA', legendary: '#F59E0B' };
function rarityColor(r) {
  return RARITY_COLOR[String(r || '').toLowerCase()] || '#8b5cf6';
}
function rarityLabel(r) {
  const s = String(r || '').toLowerCase();
  return s ? s[0].toUpperCase() + s.slice(1) : 'Подарок';
}

/* ------------------------------------------------------------------ */
/*  Voxly Plus: гирлянды, обои профиля. Новогодние константы и эффекты  */
/* ------------------------------------------------------------------ */

const marketCollectionTitle = (name) => (name === 'Классика Voxly' ? 'NFT Badges' : name || 'Серии Unix');

const SANTA_HANDLE = 'santa';
const SANTA_PROFILE_ID = '00000000-0000-4000-8000-0000000000f2';

const GARLAND_STORAGE = garlandBaseUrl();
const GARLANDS = [
  { id: 'gold', name: 'Золото', hint: 'Благородное кольцо с бриллиантами', color: '#E7C75F' },
  { id: 'neon', name: 'Неон', hint: 'Светящиеся дуги и пульс', color: '#22D3EE' },
  { id: 'sakura', name: 'Сакура', hint: 'Венок из нежных лепестков', color: '#FF8FBF' },
  { id: 'cosmos', name: 'Космос', hint: 'Орбиты планет и звёзды', color: '#A78BFA' },
  { id: 'ice', name: 'Кристалл', hint: 'Ледяные грани и блики', color: '#7DD3FC' },
  { id: 'lights', name: 'Гирлянда огоньков', hint: 'Разноцветные лампочки по кругу', color: '#FFC857' },
  { id: 'pine', name: 'Ёлочный венок', hint: 'Хвоя, золотые шары и ягоды', color: '#3E9B4F' },
  { id: 'flowers', name: 'Ромашковый венок', hint: 'Белые ромашки с листочками', color: '#FFD966' },
  { id: 'bells', name: 'Колокольчики с бантами', hint: 'Хвоя, золотые колокольчики и алые банты', color: '#D64545' },
  { id: 'jingles', name: 'Изумрудные колокольчики', hint: 'Зелёные колокольчики и золотые банты', color: '#2FA37A' },
  { id: 'glow', name: 'Тёплые огоньки', hint: 'Хвойный венок в золотых огоньках', color: '#FFC857' },
  { id: 'frost', name: 'Заснеженный венок', hint: 'Снежная хвоя, шары и шишки', color: '#9AD0E8' },
  { id: 'citrus', name: 'Цитрусовый венок', hint: 'Апельсины, корица и хвоя', color: '#F59E0B' },
  { id: 'knit', name: 'Вязаный венок', hint: 'Мягкая вязка с золотыми лентами', color: '#2E8B57' },
];
const GARLAND_ART = {
  lights: { file: 'lights.png', scale: 1.61 },
  pine: { file: 'pine.png', scale: 1.678 },
  flowers: { file: 'flowers.png', scale: 1.643 },
  bells: { file: 'bells.png', scale: 1.571 },
  jingles: { file: 'jingles.png', scale: 1.571 },
  glow: { file: 'glow.png', scale: 1.571 },
  frost: { file: 'frost.png', scale: 1.571 },
  citrus: { file: 'citrus.png', scale: 1.574 },
  knit: { file: 'knit.png', scale: 1.571 },
};
const garlandById = (id) => GARLANDS.find((g) => g.id === id) || null;

const PROFILE_WALLPAPER_BASE = profileWallpaperBaseUrl();
const PROFILE_WALLPAPERS = [
  { id: 'pw1', name: 'Зимние огни', url: PROFILE_WALLPAPER_BASE + 'pw1.jpg' },
  { id: 'pw2', name: 'Морозное утро', url: PROFILE_WALLPAPER_BASE + 'pw2.jpg' },
  { id: 'pw3', name: 'Синий лёд', url: PROFILE_WALLPAPER_BASE + 'pw3.jpg' },
  { id: 'pw4', name: 'Хвойный вечер', url: PROFILE_WALLPAPER_BASE + 'pw4.jpg' },
  { id: 'pw5', name: 'Полярное сияние', url: PROFILE_WALLPAPER_BASE + 'pw5.jpg' },
  { id: 'pw6', name: 'Бордовое золото', url: PROFILE_WALLPAPER_BASE + 'pw6.jpg' },
  { id: 'pw7', name: 'Зимний лес', url: PROFILE_WALLPAPER_BASE + 'pw7.jpg' },
  { id: 'pw8', name: 'Золотая метель', url: PROFILE_WALLPAPER_BASE + 'pw8.jpg' },
];

/* Авто-эффекты по тексту сообщения (как в мобильном Voxly): */
function detectMessageEffect(text) {
  const t = String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (/(^|[^а-яёa-z])с новым( \d{4})? годом|с наступающим новым годом|с новым годом/.test(t)) return 'confetti';
  if (/[❤💖💘💕💗😍🥰]|люблю|love you/.test(t)) return 'hearts';
  if (/[🔥]|огонь|fire\b/.test(t)) return 'fire';
  if (/[🎉🎊🥳]|поздравля|с дн[её]м рожд|ура\b|юбилей/.test(t)) return 'confetti';
  if (/[✨🌟⭐💫]|звезда|sparkle/.test(t)) return 'stars';
  return null;
}

let confettiCanvas = null;
function fireEffect(kind = 'confetti') {
  if (typeof document === 'undefined') return;
  if (!confettiCanvas) {
    confettiCanvas = document.createElement('canvas');
    confettiCanvas.id = 'fxCanvas';
    confettiCanvas.className = 'fx-canvas';
    document.body.appendChild(confettiCanvas);
  }
  const cv = confettiCanvas;
  const ctx = cv.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth;
  const H = window.innerHeight;
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const now = performance.now();
  const lists = (cv._fx = cv._fx || {});
  const palettes = {
    confetti: ['#FFD700', '#FF4D6D', '#4DD4FF', '#7CF29B', '#C084FC', '#FFFFFF', '#FF9F43'],
    hearts: ['#FF4D6D', '#FF7BA9', '#FFB3C7', '#E11D48'],
    fire: ['#FF7B00', '#FFBE0B', '#FF3D00', '#FFE066'],
    stars: ['#FFE066', '#FFF4B8', '#C084FC', '#A5B4FC'],
  };
  const palette = palettes[kind] || palettes.confetti;
  const isConfetti = kind === 'confetti';
  const count = kind === 'confetti' ? 160 : 42;
  const parts = [];
  for (let i = 0; i < count; i++) {
    const fromLeft = Math.random() < 0.35;
    const fromRight = Math.random() < 0.35;
    parts.push({
      x: fromLeft ? -20 : fromRight ? W + 20 : Math.random() * W,
      y: fromLeft || fromRight ? Math.random() * H * 0.55 : -20 - Math.random() * 60,
      vx: (fromLeft ? 1 : fromRight ? -1 : 0) * (2 + Math.random() * 5) + (Math.random() - 0.5) * 2,
      vy: fromLeft || fromRight ? 0.5 + Math.random() * 2 : 2 + Math.random() * 4,
      g: kind === 'hearts' ? -0.015 : 0.09 + Math.random() * 0.08,
      w: isConfetti ? 6 + Math.random() * 6 : 12 + Math.random() * 12,
      h: isConfetti ? 9 + Math.random() * 8 : 0,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      color: palette[(Math.random() * palette.length) | 0],
      life: 0,
      max: 2.8 + Math.random() * 1.6,
      shape: kind,
    });
  }
  lists[kind] = (lists[kind] || []).concat(parts);
  if (cv._fxRunning) return;
  cv._fxRunning = true;
  let last = now;
  const tick = (ts) => {
    const dt = Math.min(50, ts - last) / 16.67;
    last = ts;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const k of Object.keys(cv._fx)) {
      const arr = cv._fx[k];
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i];
        p.life += dt / 60;
        if (p.life > p.max || p.y > H + 60 || p.x < -80 || p.x > W + 80) {
          arr.splice(i, 1);
          continue;
        }
        p.vy += p.g * 16.67 * dt * 0.06;
        p.vx *= 0.995;
        p.x += p.vx * dt * 2.2;
        p.y += p.vy * dt * 2.2;
        p.rot += p.vr * dt;
        const alpha = Math.max(0, Math.min(1, (p.max - p.life) * 1.8));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'confetti') {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.shape === 'hearts') {
          const s = p.w;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.35);
          ctx.bezierCurveTo(s * 0.55, -s * 0.25, s * 0.3, -s * 0.7, 0, -s * 0.3);
          ctx.bezierCurveTo(-s * 0.3, -s * 0.7, -s * 0.55, -s * 0.25, 0, s * 0.35);
          ctx.fill();
        } else if (p.shape === 'fire') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha * 0.35;
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const s = p.w;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const r = j % 2 ? s * 0.22 : s * 0.55;
            const a = (j / 8) * Math.PI * 2;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (j === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        alive++;
      }
    }
    if (alive > 0) requestAnimationFrame(tick);
    else {
      cv._fxRunning = false;
      cv.style.display = 'none';
      ctx.clearRect(0, 0, W, H);
    }
  };
  cv.style.display = 'block';
  requestAnimationFrame(tick);
}
function fireConfetti() {
  fireEffect('confetti');
}

const NFT_SPARKLES = [
  { left: '14%', top: '16%', s: 1 },
  { left: '70%', top: '12%', s: 0.7 },
  { left: '20%', top: '68%', s: 0.8 },
  { left: '78%', top: '62%', s: 1.1 },
  { left: '46%', top: '42%', s: 0.6 },
];

function nftArtHtml({ image, animation, animationKind }, opts = {}) {
  const kind = animationKind ?? nftAnimKind(animation);
  const src = nftAnimUrl(animation) || resolveMediaUrl(image);
  const klass = `nft-art${kind ? ' anim-' + kind : ''}${opts.big ? ' big' : ''}`;
  const style = opts.style ? ` style="${opts.style}"` : '';
  const inner = src
    ? `<img class="nft-art-img" src="${esc(src)}" alt="" loading="lazy" onerror="this.style.display='none'" />`
    : `<span class="nft-art-empty">${ic('sparkles', 28)}</span>`;
  const fx =
    kind === 'sparkle'
      ? `<span class="nft-fx nft-sparkles">${NFT_SPARKLES.map((sp, i) => `<i style="left:${sp.left};top:${sp.top};width:${5 * sp.s}px;height:${5 * sp.s}px;animation-delay:${(i * 0.25).toFixed(2)}s"></i>`).join('')}</span>`
      : kind === 'pulse'
        ? '<span class="nft-fx nft-glow"></span>'
        : kind === 'glitch'
          ? '<span class="nft-fx nft-glitch"></span>'
          : '';
  return `<span class="${klass}"${style}><span class="nft-art-inner">${inner}</span>${fx}</span>`;
}

const NFT_CATALOG_CACHE = { at: 0, data: null };
async function fetchMarketCatalog(force = false) {
  if (!force && NFT_CATALOG_CACHE.data && Date.now() - NFT_CATALOG_CACHE.at < 60000) return NFT_CATALOG_CACHE.data;
  const { data, error } = await sb.rpc('nft_catalog');
  if (error) throw error;
  const list = (data || []).map((row) => ({
    id: row.id,
    name: row.name || '',
    description: row.description || '',
    image: nftImageUrl(row.image, row.id),
    animation: nftAnimUrl(row.animation),
    animationKind: nftAnimKind(row.animation),
    rarity: row.rarity || 'common',
    price: Number(row.price || 0),
    maxSupply: row.max_supply == null ? null : Number(row.max_supply),
    minted: Number(row.minted || 0),
    available: row.available == null ? null : Number(row.available),
    supplyReset: Number(row.supply_reset || 0),
    unlimited: !!row.unlimited,
    soldOut: !!row.sold_out,
    keynote: row.keynote || '',
    bonus: row.bonus || '',
    collection: row.collection || 'Классика Voxly',
    sort: Number(row.sort || 0),
  }));
  NFT_CATALOG_CACHE.at = Date.now();
  NFT_CATALOG_CACHE.data = list;
  return list;
}

async function fetchGiftTags() {
  try {
    const { data, error } = await sb.rpc('nft_gift_tags');
    if (error || !Array.isArray(data)) return {};
    const map = {};
    for (const row of data) {
      const tag = row?.sale_tag ? `#${String(row.sale_tag).replace(/^#/, '')}` : null;
      if (row?.token_id && tag) map[row.token_id] = tag;
    }
    return map;
  } catch {
    return {};
  }
}

async function fetchOwnedNfts() {
  const owned = await sb.rpc('nft_owned');
  if (owned.error) throw owned.error;
  const tags = await fetchGiftTags();
  return (owned.data || []).map((row) => ({
    id: row.id,
    assetId: row.asset_id,
    assetName: row.asset_name || '',
    image: nftImageUrl(row.image, row.asset_id || row.id),
    animation: nftAnimUrl(row.animation),
    animationKind: nftAnimKind(row.animation),
    rarity: row.rarity || 'common',
    collection: row.collection || '',
    bonus: row.bonus || '',
    serial: Number(row.serial || 0),
    signedAt: row.signed_at || null,
    listedPrice: row.listed_price ?? null,
    assetPrice: Number(row.asset_price || 0),
    saleTag: tags[row.id] || null,
  }));
}

async function fetchMyListings() {
  const { data, error } = await sb.rpc('nft_my_listings');
  if (error) throw error;
  return (data || []).map((row) => ({
    id: row.id,
    assetId: row.asset_id,
    name: row.name || '',
    image: nftImageUrl(row.image, row.asset_id || row.id),
    animation: nftAnimUrl(row.animation),
    animationKind: nftAnimKind(row.animation),
    rarity: row.rarity || 'common',
    serial: Number(row.serial || 0),
    price: Number(row.price || 0),
    collection: row.collection || '',
  }));
}

/* ------------------------------------------------------------------ */
/*  Истории (Stories)                                                  */
/* ------------------------------------------------------------------ */

function storyAgo(iso) {
  const d = new Date(iso || '').getTime();
  if (!d || isNaN(d)) return '';
  const diff = Math.max(0, Date.now() - d);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'только что';
  if (mins < 60) return mins + ' мин назад';
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + ' ч назад';
  return Math.floor(hrs / 24) + ' дн назад';
}

async function reloadStories() {
  if (!state.session) return;
  try {
    const { data, error } = await sb.from('story_feed').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    state.stories = (data || []).map((row) => ({
      id: row.id,
      authorId: row.author_id || '',
      name: row.name || '',
      handle: row.handle || '',
      initials: row.initials || 'V',
      tone: row.tone || 'violet',
      avatarUrl: row.avatar_url || '',
      image: resolveMediaUrl(row.image || '') || '',
      caption: row.caption || '',
      mediaType: row.media_type || 'image',
      createdAt: row.created_at || '',
      expiresAt: row.expires_at || '',
      seen: !!row.seen,
    }));
  } catch {
    if (!Array.isArray(state.stories)) state.stories = [];
  }
  renderStoriesRail();
}

function storyGroups() {
  const list = Array.isArray(state.stories) ? state.stories : [];
  const map = new Map();
  for (const s of list) {
    const key = s.authorId || s.handle || s.id;
    if (!map.has(key)) {
      map.set(key, { key, name: s.name || s.handle || 'История', handle: s.handle || '', initials: s.initials || 'V', tone: s.tone || 'violet', avatarUrl: s.avatarUrl || '', items: [], seen: true });
    }
    const g = map.get(key);
    g.items.push(s);
    if (!s.seen) g.seen = false;
    if (s.avatarUrl) g.avatarUrl = s.avatarUrl;
  }
  const uid = state.session ? state.session.user.id : '';
  const myHandle = String((state.profile && state.profile.handle) || '').toLowerCase();
  const isOwnGroup = (g) => g.items.some((x) => x.authorId === uid) || (myHandle && String(g.handle || '').toLowerCase() === myHandle);
  const groups = Array.from(map.values());
  for (const g of groups) g.items.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  groups.sort((a, b) => {
    const ao = isOwnGroup(a), bo = isOwnGroup(b);
    if (ao !== bo) return ao ? -1 : 1;
    if (a.seen !== b.seen) return a.seen ? 1 : -1;
    const at = new Date(a.items[a.items.length - 1].createdAt).getTime() || 0;
    const bt = new Date(b.items[b.items.length - 1].createdAt).getTime() || 0;
    return bt - at;
  });
  return groups;
}

function renderStoriesRail() {
  const host = document.getElementById('storiesRail');
  if (!host) return;
  if (state.sidebarTab === 'servers') return;
  const p = state.profile || {};
  const uid = state.session ? state.session.user.id : '';
  const myHandle = String(p.handle || '').toLowerCase();
  const groups = storyGroups();
  const own = groups.find((g) => g.items.some((x) => x.authorId === uid) || (myHandle && String(g.handle || '').toLowerCase() === myHandle));
  const others = groups.filter((g) => g !== own);
  const ownAvatar = avatarHtml({ name: p.name || p.handle, handle: p.handle, initials: p.initials, tone: p.tone, avatar_url: p.avatar_url, tier: p.tier, garland: p.garland }, 54);
  let html = '<div class="stories-scroll">';
  html += '<button class="story-item story-own" data-story-own="' + esc(own ? own.key : '') + '" type="button" title="' + (own ? 'Моя история' : 'Добавить историю') + '">'
    + '<span class="story-ring' + (own ? ' has-story' : ' no-story') + (own && own.seen ? ' seen' : '') + '">' + ownAvatar + '<span class="story-add-badge" title="Добавить историю">' + ic('plus', 13) + '</span></span>'
    + '<span class="story-name">Моя история</span></button>';
  for (const g of others) {
    const av = g.avatarUrl
      ? '<span class="avatar" style="width:54px;height:54px;font-size:19px;background:' + toneColor(g.tone) + '">' + esc(g.initials) + '<img src="' + esc(g.avatarUrl) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()" /></span>'
      : avatarHtml({ name: g.name, handle: g.handle, initials: g.initials, tone: g.tone }, 54);
    html += '<button class="story-item" data-story-key="' + esc(g.key) + '" type="button" title="' + esc(g.name) + '">'
      + '<span class="story-ring has-story' + (g.seen ? ' seen' : '') + '">' + av + '</span>'
      + '<span class="story-name">' + esc(g.name || '@' + g.handle) + '</span></button>';
  }
  html += '</div>';
  host.innerHTML = html;

  const ownBtn = host.querySelector('[data-story-own]');
  if (ownBtn) {
    ownBtn.addEventListener('click', (e) => {
      const badge = e.target.closest && e.target.closest('.story-add-badge');
      const ownKey = ownBtn.getAttribute('data-story-own');
      if (badge || !ownKey) {
        e.stopPropagation();
        openStoryComposer();
        return;
      }
      openStoryViewer(ownKey, 0);
    });
  }
  $$('[data-story-key]', host).forEach((btn) =>
    btn.addEventListener('click', () => openStoryViewer(btn.getAttribute('data-story-key'), 0)),
  );
}

let storyViewer = null;

function closeStoryViewer() {
  if (storyViewer && storyViewer.timer) clearTimeout(storyViewer.timer);
  if (storyViewer && storyViewer.keyHandler) document.removeEventListener('keydown', storyViewer.keyHandler);
  const el = document.getElementById('storyViewer');
  if (el) el.remove();
  storyViewer = null;
}

function markStorySeen(story) {
  if (!story || story.seen) return;
  const uid = state.session ? state.session.user.id : '';
  story.seen = true;
  if (uid && story.authorId && story.authorId !== uid) {
    try {
      sb.from('story_views').upsert({ story_id: story.id, viewer_id: uid }, { onConflict: 'story_id,viewer_id', ignoreDuplicates: true }).then(() => {}, () => {});
    } catch {
      /* ignore */
    }
  }
}

async function openStoryViewer(groupKey, index = 0) {
  closeStoryViewer();
  const groups = storyGroups();
  const group = groups.find((g) => String(g.key) === String(groupKey));
  if (!group || !group.items.length) return;
  storyViewer = { group, index: Math.max(0, Math.min(index, group.items.length - 1)), timer: null };
  const host = document.createElement('div');
  host.id = 'storyViewer';
  host.className = 'story-viewer';
  host.setAttribute('role', 'dialog');
  host.setAttribute('aria-modal', 'true');
  document.body.appendChild(host);
  storyViewer.keyHandler = (e) => {
    if (!storyViewer) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeStoryViewer();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      storyStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      storyStep(-1);
    }
  };
  document.addEventListener('keydown', storyViewer.keyHandler);
  host.addEventListener('mousedown', (e) => {
    if (e.target === host) closeStoryViewer();
  });
  renderStoryViewer();
}

function storyStep(dir) {
  if (!storyViewer) return;
  const len = storyViewer.group.items.length;
  const next = storyViewer.index + dir;
  if (next < 0) return;
  if (next >= len) {
    closeStoryViewer();
    return;
  }
  storyViewer.index = next;
  renderStoryViewer();
}

function renderStoryViewer() {
  const host = document.getElementById('storyViewer');
  if (!host || !storyViewer) return;
  if (storyViewer.timer) {
    clearTimeout(storyViewer.timer);
    storyViewer.timer = null;
  }
  const g = storyViewer.group;
  const story = g.items[storyViewer.index];
  if (!story) {
    closeStoryViewer();
    return;
  }
  const uid = state.session ? state.session.user.id : '';
  const myHandle = String((state.profile && state.profile.handle) || '').toLowerCase();
  const isOwn = story.authorId === uid || (myHandle && String(g.handle || '').toLowerCase() === myHandle);
  markStorySeen(story);

  const segs = g.items
    .map((_, i) => '<span class="sv-seg' + (i < storyViewer.index ? ' done' : '') + (i === storyViewer.index ? ' active' : '') + '"><i></i></span>')
    .join('');
  const ava = avatarHtml({ name: g.name, handle: g.handle, initials: g.initials, tone: g.tone, avatar_url: g.avatarUrl }, 38);
  const ownTools = isOwn
    ? '<span class="sv-own-actions"><button class="sv-tool" data-story-viewers="' + esc(story.id) + '" type="button" title="Кто смотрел">' + ic('users', 15) + ' <span data-viewers-count="' + esc(story.id) + '">…</span></button><button class="sv-tool danger" data-story-delete="' + esc(story.id) + '" type="button" title="Удалить историю">' + ic('trash', 15) + '</button></span>'
    : '';

  host.innerHTML = ''
    + '<div class="sv-backdrop" style="background-image:url(&quot;' + esc(story.image) + '&quot;)"></div>'
    + '<button class="sv-close" type="button" title="Закрыть (Esc)" aria-label="Закрыть">' + ic('x', 20) + '</button>'
    + '<div class="sv-card">'
    + '  <div class="sv-progress">' + segs + '</div>'
    + '  <div class="sv-head">'
    + '    <span class="sv-ava">' + ava + '</span>'
    + '    <div class="sv-meta"><div class="sv-name">' + esc(g.name || '@' + g.handle) + '</div>'
    + '      <div class="sv-sub">' + (g.handle ? '@' + esc(g.handle) + ' · ' : '') + esc(storyAgo(story.createdAt)) + '</div></div>'
    + ownTools
    + '  </div>'
    + '  <div class="sv-media"><img src="' + esc(story.image) + '" alt="" draggable="false" /></div>'
    + (story.caption ? '<div class="sv-caption">' + esc(story.caption) + '</div>' : '')
    + '  <button class="sv-nav sv-prev" type="button" aria-label="Предыдущая история"' + (storyViewer.index === 0 ? ' disabled' : '') + '></button>'
    + '  <button class="sv-nav sv-next" type="button" aria-label="Следующая история"></button>'
    + '</div>';

  host.querySelector('.sv-close')?.addEventListener('click', closeStoryViewer);
  host.querySelector('.sv-prev')?.addEventListener('click', () => storyStep(-1));
  host.querySelector('.sv-next')?.addEventListener('click', () => storyStep(1));
  const delBtn = host.querySelector('[data-story-delete]');
  if (delBtn) {
    delBtn.addEventListener('click', async () => {
      const id = delBtn.getAttribute('data-story-delete');
      if (!confirm('Удалить эту историю?')) return;
      try {
        const { error } = await sb.from('stories').delete().eq('id', id);
        if (error) throw error;
        toast('История удалена');
        g.items = g.items.filter((x) => x.id !== id);
        state.stories = (state.stories || []).filter((x) => x.id !== id);
        renderStoriesRail();
        if (!g.items.length) {
          closeStoryViewer();
          return;
        }
        if (storyViewer && storyViewer.index >= g.items.length) storyViewer.index = g.items.length - 1;
        renderStoryViewer();
      } catch (e) {
        toast(e?.message || 'Не удалось удалить историю', 'error');
      }
    });
  }
  const viewersBtn = host.querySelector('[data-story-viewers]');
  if (viewersBtn) viewersBtn.addEventListener('click', () => void openStoryViewersModal(story.id));
  if (isOwn) void loadStoryViewersCount(story.id, host);

  storyViewer.timer = setTimeout(() => storyStep(1), 6000);
}

async function loadStoryViewersCount(storyId, host) {
  try {
    const { data, error } = await sb.from('story_views').select('viewer_id').eq('story_id', storyId);
    if (error) throw error;
    const el = host.querySelector('[data-viewers-count="' + storyId + '"]');
    if (el) el.textContent = String((data || []).length);
  } catch {
    const el = host.querySelector('[data-viewers-count="' + storyId + '"]');
    if (el) el.textContent = '0';
  }
}

async function openStoryViewersModal(storyId) {
  closeStoryViewer();
  const wrap = openModal('Смотрели историю', '<div class="empty-hint">Загружаем…</div>');
  try {
    const { data, error } = await sb
      .from('story_views')
      .select('viewer_id, created_at, profiles:viewer_id(name, handle, initials, tone, avatar_url)')
      .eq('story_id', storyId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    const rows = data || [];
    const body = wrap.querySelector('.modal-body');
    if (!body) return;
    if (!rows.length) {
      body.innerHTML = '<div class="empty-hint">Пока никто не смотрел эту историю.</div>';
      return;
    }
    body.innerHTML = '<div class="people-results">' + rows
      .map((r) => {
        const pr = Array.isArray(r.profiles) ? r.profiles[0] : r.profiles;
        const p = pr || { name: 'Пользователь', handle: '', initials: 'V', tone: 'violet' };
        return '<div class="person-row"><div class="person-main">' + avatarHtml(p, 36) + '<div class="person-info"><div class="person-name">' + esc(p.name || '@' + (p.handle || '')) + '</div><div class="person-handle muted small">@' + esc(p.handle || '') + ' · ' + esc(storyAgo(r.created_at)) + '</div></div></div></div>';
      })
      .join('') + '</div>';
  } catch (e) {
    const body = wrap.querySelector('.modal-body');
    if (body) body.innerHTML = '<div class="empty-hint">Не удалось загрузить список: ' + esc(e?.message || 'ошибка') + '</div>';
  }
}

function openStoryComposer() {
  const uid = state.session ? state.session.user.id : '';
  if (!uid) return;
  let chosenFile = null;
  let previewUrl = '';
  const wrap = openModal(
    'Новая история',
    '<div class="story-composer">'
      + '<label class="story-drop" for="storyFile" id="storyDrop">'
      + '<input id="storyFile" type="file" accept="image/*" hidden />'
      + '<span class="story-drop-ico">' + ic('image', 26) + '</span>'
      + '<span class="story-drop-title">Выбери фото для истории</span>'
      + '<span class="muted small">PNG, JPG или WEBP · до 8 МБ · история исчезнет через 24 часа</span>'
      + '</label>'
      + '<div class="story-preview" id="storyPreview" hidden><img alt="" /><button class="btn btn-ghost btn-sm" id="storyChangeBtn" type="button">Выбрать другое фото</button></div>'
      + '<label class="field" style="margin-top:12px"><span>Подпись (необязательно)</span><input id="storyCaption" maxlength="200" placeholder="Что происходит?" autocomplete="off" /></label>'
      + '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn btn-primary btn-block" id="storyPublishBtn" type="button" disabled>Опубликовать историю</button></div>'
      + '</div>',
  );
  const fileInput = $('#storyFile', wrap);
  const preview = $('#storyPreview', wrap);
  const publishBtn = $('#storyPublishBtn', wrap);
  const drop = $('#storyDrop', wrap);

  const setFile = (file) => {
    if (!file) return;
    if (!/^image\//i.test(file.type || '')) {
      toast('Нужна картинка (PNG, JPG, WEBP)', 'error');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast('Файл слишком большой (до 8 МБ)', 'error');
      return;
    }
    chosenFile = file;
    if (previewUrl) {
      try {
        URL.revokeObjectURL(previewUrl);
      } catch {
        /* ignore */
      }
    }
    previewUrl = URL.createObjectURL(file);
    const img = preview.querySelector('img');
    if (img) img.src = previewUrl;
    preview.hidden = false;
    if (drop) drop.hidden = true;
    if (publishBtn) publishBtn.disabled = false;
  };

  fileInput?.addEventListener('change', () => setFile(fileInput.files && fileInput.files[0]));
  $('#storyChangeBtn', wrap)?.addEventListener('click', () => fileInput?.click());
  if (drop) {
    drop.addEventListener('dragover', (e) => {
      e.preventDefault();
      drop.classList.add('dragover');
    });
    drop.addEventListener('dragleave', () => drop.classList.remove('dragover'));
    drop.addEventListener('drop', (e) => {
      e.preventDefault();
      drop.classList.remove('dragover');
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) setFile(f);
    });
  }

  publishBtn?.addEventListener('click', async () => {
    if (!chosenFile) return;
    const caption = ($('#storyCaption', wrap)?.value || '').trim();
    publishBtn.disabled = true;
    const oldText = publishBtn.textContent;
    publishBtn.textContent = 'Публикуем…';
    try {
      const extMatch = /\.(png|webp|gif|jpe?g)$/i.exec(chosenFile.name || '');
      const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
      const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'gif' ? 'image/gif' : 'image/jpeg';
      const named = new File([chosenFile], 'story-' + Date.now() + '.' + ext, { type: mime });
      const imageUrl = await uploadToStorage('stories', uid, named);
      const { error } = await sb.from('stories').insert({ author_id: uid, image: imageUrl, caption, media_type: 'image' });
      if (error) throw error;
      closeModal();
      toast('История опубликована — видна 24 часа');
      await reloadStories();
      const groups = storyGroups();
      const own = groups.find((g) => g.items.some((x) => x.authorId === uid));
      if (own) openStoryViewer(own.key, own.items.length - 1);
    } catch (e) {
      toast(e?.message || 'Не удалось опубликовать историю', 'error');
      publishBtn.disabled = false;
      publishBtn.textContent = oldText;
    }
  });
}


async function fetchProfileNfts(userId) {
  const res = await sb.rpc('fetch_profile_nfts', { p_user_id: userId });
  const tags = await fetchGiftTags();
  if (res.error) throw res.error;
  return (res.data || []).map((row) => ({
    id: row.id,
    assetId: row.asset_id,
    assetName: row.asset_name || '',
    image: nftImageUrl(row.image, row.asset_id || row.id),
    animation: nftAnimUrl(row.animation),
    animationKind: nftAnimKind(row.animation),
    rarity: row.rarity || 'common',
    collection: row.collection || '',
    bonus: row.bonus || '',
    serial: Number(row.serial || 0),
    signedAt: row.signed_at || null,
    listedPrice: row.listed_price ?? null,
    saleTag: tags[row.id] || null,
  }));
}

async function fetchGiftHistory(toId) {
  const { data, error } = await sb.rpc('gift_history', { p_to: toId });
  if (error) throw error;
  return (data || []).map((row) => ({
    assetName: row.asset_name || '',
    image: nftImageUrl(row.image, row.asset_id || ''),
    rarity: row.rarity || '',
    serial: Number(row.serial || 0),
    createdAt: row.created_at || '',
    note: row.note || '',
  }));
}

async function giftNewNft(assetId, toId) {
  const { data, error } = await sb.rpc('gift_new_nft', { p_asset: assetId, p_to: toId });
  if (error) throw error;
  return data || {};
}
async function giftExistingNft(tokenId, toId) {
  const { data, error } = await sb.rpc('gift_nft', { p_token: tokenId, p_to: toId });
  if (error) throw error;
  return !!data?.ok;
}
async function postGiftMessage(chatId, text, image, rarityToken) {
  const uid = state.session.user.id;
  const { error } = await sb.from('messages').insert({
    chat_id: chatId,
    sender_id: uid,
    text,
    attachment_url: image,
    attachment_name: rarityToken || null,
    attachment_type: 'gift',
  });
  if (error) throw error;
}

function nftInfoHtml(nft) {
  if (!nft) return '';
  const rc = rarityColor(nft.rarity);
  const signedAt = nft.signedAt
    ? new Date(nft.signedAt).toLocaleString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
  return `<div class="nft-sheet">
    <div class="nft-sheet-art" style="border-color:${rc}">
      ${nft.image || nft.animation ? nftArtHtml(nft, { big: true }) : `<span class="nft-sheet-fallback">${ic('sparkles', 84)}</span>`}
    </div>
    <div class="nft-sheet-title">
      <div class="nft-name">${esc(nft.assetName || 'NFT')}</div>
      <div class="nft-serial" style="color:${rc}">#${esc(nft.serial)}</div>
      <span class="rarity-pill" style="background:${rc}">${esc(String(nft.rarity || '').toUpperCase())}</span>
    </div>
    <div class="nft-facts">
      <div><span class="fact-k">Коллекция</span><span class="fact-v">${esc(nft.collection || '—')}</span></div>
      ${nft.bonus ? `<div><span class="fact-k">Описание</span><span class="fact-v">${esc(nft.bonus)}</span></div>` : ''}
      ${nft.saleTag ? `<div><span class="fact-k">Бирка</span><span class="fact-v">${esc(nft.saleTag)}</span></div>` : ''}
      ${signedAt ? `<div><span class="fact-k">Подписан</span><span class="fact-v">${esc(signedAt)}</span></div>` : ''}
      ${nft.id ? `<div><span class="fact-k">ID токена</span><span class="fact-v mono">${esc(nft.id)}</span></div>` : ''}
    </div>
  </div>`;
}

function openNftInfo(nft) {
  const rc = rarityColor(nft?.rarity);
  const wrap = openModal('', '', {});
  wrap.querySelector('.modal').classList.add('modal-nft');
  wrap.querySelector('.modal-body').innerHTML = `
    <div class="modal-head" style="margin:-16px -18px 14px;padding:16px 18px 12px">
      <div><h3>NFT</h3><div class="muted small">${esc(nft?.collection || 'Коллекция Voxly')}</div></div>
      <button class="icon-btn" id="modalCloseBtn" type="button" aria-label="Закрыть">${ic('x', 15)}</button>
    </div>
    ${nftInfoHtml(nft)}
  `;
  wrap.style.setProperty('--nft-glow', rc);
  wrap.querySelector('.modal').style.setProperty('--nft-glow', rc);
  wrap.querySelector('#modalCloseBtn').addEventListener('click', closeModal);
}

function parseGiftText(m) {
  const raw = String(m?.text || '');
  const clean = raw.replace(/^🎁\s*/, '');
  const serial = raw.split(' #')[1] || '';
  const model = serial && clean.endsWith(`#${serial}`) ? clean.slice(0, -(serial.length + 1)).trim() : clean;
  return { raw, model, serial };
}

function giftCardHtml(m, mine) {
  const { model, serial } = parseGiftText(m);
  const rarity = String(m.attachment_name || '').toLowerCase();
  const rc = RARITY_COLOR[rarity] || '#8b5cf6';
  const img = resolveMediaUrl(m.attachment_url);
  return `<div class="gift-card${mine ? ' mine' : ''}" data-gift-open="${esc(m.id)}" style="border-color:${rc}55">
    <div class="gift-card-label" style="color:${rc}">${ic('gift', 14)} ПОДАРОК</div>
    <div class="gift-card-art" style="border-color:${rc}">
      ${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : `<span class="gift-card-empty">${ic('gift', 56)}</span>`}
    </div>
    <div class="gift-card-name">${esc(model || 'Подарок')}</div>
    ${serial ? `<div class="gift-card-serial" style="color:${rc}">#${esc(serial)}</div>` : ''}
    <div class="gift-card-hint">нажми на карточку, чтобы открыть</div>
  </div>`;
}

function openGiftDetail(m) {
  const chat = state.activeChat;
  if (!chat) return;
  const { model, serial } = parseGiftText(m);
  const rarity = String(m.attachment_name || '').toLowerCase();
  const rc = RARITY_COLOR[rarity] || '#8b5cf6';
  const label = rarity ? rarity[0].toUpperCase() + rarity.slice(1) : 'Подарок';
  const uid = state.session.user.id;
  const mine = m.sender_id === uid;
  const author = state.chatMembers.get(m.sender_id) || state.profile || {};
  const peer = [...state.chatMembers.values()].find((x) => x.id !== uid);
  const img = resolveMediaUrl(m.attachment_url);
  const sentAt = m.created_at ? new Date(m.created_at).toLocaleString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const fromHtml = mine
    ? { name: 'Вы', av: state.profile || {} }
    : { name: author.name || 'Пользователь', av: author };
  const toHtml = mine ? { name: peer?.name || chat.name || 'Собеседник', av: peer || {} } : { name: 'Вы', av: state.profile || {} };
  const wrap = openModal(`${'Подарок'}`, '');
  wrap.querySelector('.modal').classList.add('modal-nft');
  wrap.querySelector('.modal').style.setProperty('--nft-glow', rc);
  wrap.querySelector('.modal-body').innerHTML = `<div class="gift-detail">
    <div class="gift-detail-sub">${esc(label)} · #NFT</div>
    <div class="gift-detail-art" style="border-color:${rc}">${img ? `<img src="${esc(img)}" alt="" onerror="this.style.display='none'" />` : `<span class="nft-sheet-fallback">${ic('gift', 84)}</span>`}</div>
    <div class="nft-name center">${esc(model || 'Подарок')}</div>
    ${serial ? `<div class="nft-serial center" style="color:${rc}">#${esc(serial)}</div>` : ''}
    <div class="gift-detail-pill" style="background:${rc}22;color:${rc}">${esc(label.toUpperCase())}</div>
    <div class="nft-facts">
      <div class="fact-person">${avatarHtml(fromHtml.av, 34)}<div><span class="fact-k">От кого</span><span class="fact-v">${esc(fromHtml.name)}</span></div></div>
      <div class="fact-person">${avatarHtml(toHtml.av, 34)}<div><span class="fact-k">Кому</span><span class="fact-v">${esc(toHtml.name)}</span></div></div>
      <div class="fact-grid">
        <div><span class="fact-k">Модель</span><span class="fact-v">${esc(model || '—')}</span></div>
        <div><span class="fact-k">Отправлено</span><span class="fact-v">${esc(sentAt || '—')}</span></div>
      </div>
    </div>
    <div class="gift-note" style="background:${rc}18"><span class="gift-note-ico" style="color:${rc}">∞</span><span>Подарок хранится в коллекции навсегда — его нельзя потерять или отобрать.</span></div>
  </div>`;
  wrap.querySelector('.modal-head h3').textContent = 'Подарок';
  wrap.querySelector('#modalCloseBtn').addEventListener('click', closeModal);
}

/* ---------- Unix Market: покупка, перепродажа, передача, лоты ---------- */
async function openMarket(initialTab) {
  const wrap = openModal('Unix Market', `<div class="gift-tabs">
      <button class="gift-tab active" data-market-tab="all" type="button">Витрина</button>
      <button class="gift-tab" data-market-tab="mine" type="button">Мои NFT</button>
      <button class="gift-tab" data-market-tab="lots" type="button">Рынок</button>
    </div>
    <div class="form-error" id="marketError" hidden></div>
    <div id="marketBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true });
  const body = $('#marketBody', wrap);
  const errBox = $('#marketError', wrap);
  const tabs = $$('[data-market-tab]', wrap);
  let tab = initialTab || 'all';
  let activeCollection = null;
  let ownedCache = [];
  const myBal = () => Number((state.profile && state.profile.balance) || 0);
  function showErr(msg) { errBox.textContent = msg; errBox.hidden = false; }
  async function refreshProfile() {
    try { const { data } = await sb.from('profiles').select('balance').eq('id', state.session.user.id).maybeSingle(); if (data && state.profile) state.profile.balance = data.balance; } catch (e) { /* ignore */ }
  }
  function groupList(list) {
    const names = Array.from(new Set(list.map((x) => x.collection || 'Серии Unix')));
    return names.map((name) => ({ name, title: marketCollectionTitle(name), items: list.filter((x) => (x.collection || 'Серии Unix') === name) }));
  }
  function cardHtml(a) {
    const left = a.unlimited ? '∞' : a.soldOut ? '0' : (a.available ?? Math.max(0, (a.maxSupply || 0) - a.minted));
    return `<button class="gift-tile${a.soldOut ? ' sold' : ''}" data-buy-id="${esc(a.id)}" type="button" ${a.soldOut ? 'disabled' : ''} style="border-color:${rarityColor(a.rarity)}55">
      <div class="gift-tile-art">${nftArtHtml(a, { style: 'width:100%;height:118px' })}<span class="rarity-pill small" style="background:${rarityColor(a.rarity)}">${esc(String(a.rarity || '').toUpperCase())}</span></div>
      <div class="gift-tile-name">${esc(a.name)}</div>
      <div class="gift-tile-foot"><span class="gift-tile-price">${ic('bolt', 13)} ${esc(a.price)}</span><span class="gift-tile-stock">${a.soldOut ? 'Sold out' : 'осталось ' + esc(left)}</span></div>
    </button>`;
  }
  function collectionCardHtml(g) {
    const cover = g.items[0] || {};
    const coverArt = cover.image || cover.animation ? nftArtHtml(cover, { style: 'width:100%;height:100%' }) : `<span class="nft-art"><span class="nft-art-empty">${ic('sparkles', 28)}</span></span>`;
    return `<button class="gift-collection-card" data-market-collection="${esc(g.name)}" type="button">
      <span class="gift-collection-cover">${coverArt}<span class="gift-collection-count">${g.items.length}</span></span>
      <span class="gift-collection-title">${esc(g.title)}</span>
      <span class="gift-collection-sub">NFT · ${g.items.length} шт.</span>
    </button>`;
  }
  function collectionHeadHtml(g) {
    return `<div class="gift-collection-head"><button class="gift-back-btn" data-market-back type="button" aria-label="Назад">${ic('arrowLeft', 18)}</button><div><h4>${esc(g.title)}</h4><div class="muted">${g.items.length} NFT</div></div></div>`;
  }

  async function buyAsset(assetId) {
    const catalog = NFT_CATALOG_CACHE.data || [];
    const asset = catalog.find((a) => a.id === assetId);
    if (!asset) return;
    if (!confirm(`Купить «${asset.name}» за ${asset.price} ⚡?`)) return;
    try {
      const { data, error } = await sb.rpc('buy_nft', { p_asset: asset.id });
      if (error) throw error;
      await refreshProfile();
      await load();
      const left = asset.maxSupply == null ? 'без тиража' : `осталось ${data?.assets_left ?? 0} из ${asset.maxSupply}`;
      toast(`Куплено: ${asset.name} #${data?.serial ?? ''} · ${left}`);
    } catch (e) { showErr(e?.message || 'Покупка не удалась.'); }
  }
  async function listMine(tokenId, name, serial, price) {
    if (!confirm(`Выставить «${name} #${serial}» на рынок за ${price} ⚡?\nЭкземпляр снимется с тебя. При продаже ты получишь 50% − 2% комиссия.`)) return;
    try {
      const { error } = await sb.rpc('list_nft', { p_token: tokenId });
      if (error) throw error;
      await load();
      toast('Выставлено на рынок');
    } catch (e) { showErr(e?.message || 'Не удалось выставить.'); }
  }
  async function cancelLot(tokenId) {
    try {
      const { error } = await sb.rpc('cancel_nft_listing', { p_token: tokenId });
      if (error) throw error;
      await load();
      toast('Снято с рынка');
    } catch (e) { showErr(e?.message || 'Не удалось снять с рынка.'); }
  }
  async function buyLot(item) {
    if (!confirm(`Купить «${item.name} #${item.serial}» с рынка за ${item.price} ⚡?\nПродавец получит 50% − 2% комиссия.`)) return;
    try {
      const { data, error } = await sb.rpc('buy_listed_nft', { p_token: item.id });
      if (error) throw error;
      await refreshProfile();
      await load();
      toast(`Куплено: ${item.name} #${item.serial} за ${data?.paid ?? item.price} ⚡`);
    } catch (e) { showErr(e?.message || 'Покупка не удалась.'); }
  }
  async function sendToUser(tokenId, name, serial) {
    const handle = (prompt('Кому передать? Введите @username', '') || '').trim().replace(/^@/, '');
    if (!handle) return;
    try {
      const { data: prof, error: pe } = await sb.from('profiles').select('id,handle').eq('handle', handle).maybeSingle();
      if (pe || !prof) throw new Error('Пользователь @' + handle + ' не найден');
      if (prof.id === state.session.user.id) throw new Error('Это ты сам');
      if (!confirm(`Передать «${name} #${serial}» пользователю @${prof.handle}?`)) return;
      const { error } = await sb.rpc('gift_nft', { p_token: tokenId, p_to: prof.id });
      if (error) throw error;
      await load();
      toast(`${name} #${serial} теперь у @${prof.handle}`);
    } catch (e) { showErr(e?.message || 'Не удалось передать.'); }
  }

  function setTab(x) {
    tab = x; activeCollection = null;
    tabs.forEach((b) => b.classList.toggle('active', b.getAttribute('data-market-tab') === x));
    void load();
  }
  async function load() {
    errBox.hidden = true;
    body.innerHTML = '<div class="empty-hint">Загружаем…</div>';
    try {
      if (tab === 'all') {
        const list = await fetchMarketCatalog(true);
        if (!list.length) { body.innerHTML = '<div class="empty-hint">Каталог пуст.</div>'; return; }
        const groups = groupList(list);
        const g = activeCollection ? groups.find((x) => x.name === activeCollection) : null;
        if (!g) {
          body.innerHTML = `<div class="muted small" style="margin-bottom:10px">Баланс: ${ic('bolt', 12)} ${myBal()} ⚡</div><div class="gift-collections">${groups.map(collectionCardHtml).join('')}</div>`;
          $$('[data-market-collection]', body).forEach((b) => b.addEventListener('click', () => { activeCollection = b.getAttribute('data-market-collection'); void load(); }));
          return;
        }
        body.innerHTML = `${collectionHeadHtml(g)}<div class="gift-grid">${g.items.map(cardHtml).join('')}</div>`;
        $('[data-market-back]', body)?.addEventListener('click', () => { activeCollection = null; void load(); });
        $$('[data-buy-id]', body).forEach((b) => b.addEventListener('click', () => void buyAsset(b.getAttribute('data-buy-id'))));
      } else if (tab === 'mine') {
        ownedCache = await fetchOwnedNfts();
        if (!ownedCache.length) { body.innerHTML = '<div class="empty-hint">У тебя пока нет NFT. Купи их во вкладке «Витрина».</div>'; return; }
        const groups = groupList(ownedCache);
        const g = activeCollection ? groups.find((x) => x.name === activeCollection) : null;
        if (!g) {
          body.innerHTML = `<div class="gift-collections">${groups.map(collectionCardHtml).join('')}</div>`;
          $$('[data-market-collection]', body).forEach((b) => b.addEventListener('click', () => { activeCollection = b.getAttribute('data-market-collection'); void load(); }));
          return;
        }
        body.innerHTML = `${collectionHeadHtml(g)}${g.items.map((n) => `<div class="gift-row">
            <div class="gift-row-art" style="border-color:${rarityColor(n.rarity)}">${nftArtHtml(n, { style: 'width:56px;height:56px' })}</div>
            <div class="gift-row-meta"><div class="gift-row-name">${esc(n.assetName)} <span style="color:${rarityColor(n.rarity)}">#${esc(n.serial)}</span></div>
              <div class="muted small">${esc(n.bonus || n.collection || '')} · цена ${n.assetPrice || 0} ⚡</div></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
              <button class="btn btn-primary btn-sm" data-market-list="${esc(n.id)}" type="button">На рынок</button>
              <button class="btn btn-ghost btn-sm" data-market-send="${esc(n.id)}" type="button">Передать</button>
            </div>
          </div>`).join('')}`;
        $('[data-market-back]', body)?.addEventListener('click', () => { activeCollection = null; void load(); });
        $$('[data-market-list]', body).forEach((b) => b.addEventListener('click', () => { const n = ownedCache.find((x) => x.id === b.getAttribute('data-market-list')); if (n) void listMine(n.id, n.assetName, n.serial, n.assetPrice || 0); }));
        $$('[data-market-send]', body).forEach((b) => b.addEventListener('click', () => { const n = ownedCache.find((x) => x.id === b.getAttribute('data-market-send')); if (n) void sendToUser(n.id, n.assetName, n.serial); }));
      } else {
        const [listedRes, myRes] = await Promise.all([sb.rpc('nft_listed'), fetchMyListings().catch(() => [])]);
        if (listedRes.error) throw listedRes.error;
        const listed = (listedRes.data || []).map((row) => ({ id: row.id, assetId: row.asset_id, name: row.name || '', image: nftImageUrl(row.image, row.asset_id || row.id), animation: nftAnimUrl(row.animation), animationKind: nftAnimKind(row.animation), rarity: row.rarity || 'common', serial: Number(row.serial || 0), price: Number(row.price || 0), seller: row.seller || null, collection: row.collection || '' }));
        const my = myRes || [];
        if (!listed.length && !my.length) { body.innerHTML = '<div class="empty-hint">На рынке сейчас ничего нет.</div>'; return; }
        let html = '';
        if (my.length) html += `<h4 style="margin:6px 0 8px">Мои лоты</h4>${my.map((l) => `<div class="gift-row" style="border-color:#22C55E55">
            <div class="gift-row-art" style="border-color:#22C55E">${nftArtHtml(l, { style: 'width:56px;height:56px' })}</div>
            <div class="gift-row-meta"><div class="gift-row-name">${esc(l.name)} <span style="color:${rarityColor(l.rarity)}">#${esc(l.serial)}</span></div><div class="muted small">Ждёт покупателя · ${ic('bolt', 12)} ${l.price}</div></div>
            <button class="btn btn-ghost btn-sm" data-market-cancel="${esc(l.id)}" type="button">Снять</button>
          </div>`).join('')}`;
        if (listed.length) html += `<h4 style="margin:12px 0 8px">Лоты игроков · продавец получит 50% − 2%</h4>${listed.map((l) => `<div class="gift-row">
            <div class="gift-row-art" style="border-color:${rarityColor(l.rarity)}">${nftArtHtml(l, { style: 'width:56px;height:56px' })}</div>
            <div class="gift-row-meta"><div class="gift-row-name">${esc(l.name)} <span style="color:${rarityColor(l.rarity)}">#${esc(l.serial)}</span></div><div class="muted small">лот @${esc(l.seller || '—')} · ${ic('bolt', 12)} ${l.price}</div></div>
            <button class="btn btn-primary btn-sm" data-market-buy="${esc(l.id)}" type="button">Купить</button>
          </div>`).join('')}`;
        body.innerHTML = html;
        $$('[data-market-cancel]', body).forEach((b) => b.addEventListener('click', () => void cancelLot(b.getAttribute('data-market-cancel'))));
        $$('[data-market-buy]', body).forEach((b) => b.addEventListener('click', () => { const it = listed.find((x) => x.id === b.getAttribute('data-market-buy')); if (it) void buyLot(it); }));
      }
    } catch (e) {
      body.innerHTML = `<div class="empty-hint">Ошибка загрузки: ${esc(e?.message || 'сеть')}</div>`;
    }
  }
  tabs.forEach((b) => b.addEventListener('click', () => setTab(b.getAttribute('data-market-tab'))));
  if (initialTab) tabs.forEach((b) => b.classList.toggle('active', b.getAttribute('data-market-tab') === initialTab));
  await load();
}

async function openGiftShop() {
  const chat = state.activeChat;
  if (!chat) return;
  if (chat.isChannel || chat.isGroup || chat.isCommunity || !chat.participantId) {
    toast('Подарки доступны в личных диалогах');
    return;
  }
  const peer = [...state.chatMembers.values()].find((x) => x.id !== state.session.user.id);
  const peerName = peer?.name || chat.name || 'собеседник';
  const peerHandle = peer?.handle || chat.handle || '';
  const wrap = openModal('Подарки', `<div class="muted small" style="margin-bottom:12px">для @${esc(peerHandle || peerName)}</div>
    <div class="gift-tabs">
      <button class="gift-tab active" data-gift-tab="buy" type="button">Купить</button>
      <button class="gift-tab" data-gift-tab="mine" type="button">Мои NFT</button>
      <button class="gift-tab" data-gift-tab="history" type="button">История</button>
    </div>
    <div class="form-error" id="giftShopError" hidden></div>
    <div id="giftShopBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true });
  const body = $('#giftShopBody', wrap);
  const errBox = $('#giftShopError', wrap);
  const tabs = $$('[data-gift-tab]', wrap);
  let active = 'buy';
  let activeCollection = null;

  function collectionGroups(list) {
    const names = Array.from(new Set(list.map((x) => x.collection || 'Серии Unix')));
    return names.map((name) => ({
      name,
      title: marketCollectionTitle(name),
      items: list.filter((x) => (x.collection || 'Серии Unix') === name),
    }));
  }
  function collectionCardHtml(g) {
    const cover = g.items[0] || {};
    const coverArt = cover.image || cover.animation ? nftArtHtml(cover, { style: 'width:100%;height:100%' }) : `<span class="nft-art"><span class="nft-art-empty">${ic('sparkles', 28)}</span></span>`;
    return `<button class="gift-collection-card" data-gift-collection="${esc(g.name)}" type="button">
      <span class="gift-collection-cover">${coverArt}<span class="gift-collection-count">${g.items.length}</span></span>
      <span class="gift-collection-title">${esc(g.title)}</span>
      <span class="gift-collection-sub">NFT · ${g.items.length} шт.</span>
    </button>`;
  }
  function collectionHeadHtml(g) {
    return `<div class="gift-collection-head"><button class="gift-back-btn" data-gift-back type="button" aria-label="Назад">${ic('arrowLeft', 18)}</button><div><h4>${esc(g.title)}</h4><div class="muted">${g.items.length} NFT</div></div></div>`;
  }
  function bindCollectionCards() {
    $$('[data-gift-collection]', body).forEach((btn) =>
      btn.addEventListener('click', () => {
        activeCollection = btn.getAttribute('data-gift-collection');
        void load();
      }),
    );
  }

  function setTab(t) {
    active = t;
    activeCollection = null;
    tabs.forEach((b) => b.classList.toggle('active', b.getAttribute('data-gift-tab') === t));
    void load();
  }
  async function load() {
    errBox.hidden = true;
    body.innerHTML = `<div class="empty-hint">Загружаем…</div>`;
    try {
      if (active === 'buy') {
        const list = await fetchMarketCatalog(true);
        if (!list.length) { body.innerHTML = `<div class="empty-hint">Каталог подарков пуст.</div>`; return; }
        const groups = collectionGroups(list);
        const activeGroup = activeCollection ? groups.find((g) => g.name === activeCollection) : null;
        if (!activeGroup) {
          body.innerHTML = `<div class="gift-collections">${groups.map((g) => collectionCardHtml(g)).join('')}</div>`;
          bindCollectionCards();
          return;
        }
        body.innerHTML = `${collectionHeadHtml(activeGroup)}<div class="gift-grid">${activeGroup.items.map((a) => `<button class="gift-tile${a.soldOut ? ' sold' : ''}" data-buy-id="${esc(a.id)}" type="button" ${a.soldOut ? 'disabled' : ''} style="border-color:${rarityColor(a.rarity)}55">
            <div class="gift-tile-art">${nftArtHtml(a, { style: 'width:100%;height:118px' })}<span class="rarity-pill small" style="background:${rarityColor(a.rarity)}">${esc(String(a.rarity || '').toUpperCase())}</span></div>
            <div class="gift-tile-name">${esc(a.name)}</div>
            <div class="gift-tile-foot"><span class="gift-tile-price">${ic('bolt', 13)} ${esc(a.price)}</span><span class="gift-tile-stock">${a.soldOut ? 'Sold out' : a.unlimited ? '∞' : ('осталось ' + esc(a.available ?? 0))}</span></div>
          </button>`).join('')}</div>`;
        $('[data-gift-back]', body)?.addEventListener('click', () => { activeCollection = null; void load(); });
        $$('[data-buy-id]', body).forEach((btn) => btn.addEventListener('click', () => void buyGiftForPeer(btn.getAttribute('data-buy-id'))));
      } else if (active === 'mine') {
        const list = await fetchOwnedNfts();
        if (!list.length) { body.innerHTML = `<div class="empty-hint">Здесь пусто. Купи подарок во вкладке «Купить».</div>`; return; }
        const groups = collectionGroups(list);
        const activeGroup = activeCollection ? groups.find((g) => g.name === activeCollection) : null;
        if (!activeGroup) {
          body.innerHTML = `<div class="gift-collections">${groups.map((g) => collectionCardHtml(g)).join('')}</div>`;
          bindCollectionCards();
          return;
        }
        body.innerHTML = `${collectionHeadHtml(activeGroup)}${activeGroup.items.map((n) => `<div class="gift-row">
            <button class="gift-row-art" data-open-nft="${esc(n.id)}" type="button" style="border-color:${rarityColor(n.rarity)}">${nftArtHtml(n, { style: 'width:56px;height:56px' })}</button>
            <div class="gift-row-meta"><div class="gift-row-name">${esc(n.assetName)} <span style="color:${rarityColor(n.rarity)}">#${esc(n.serial)}</span>${n.saleTag ? ` <span class="muted">· ${esc(n.saleTag)}</span>` : ''}</div>
              <div class="muted small">${esc(n.listedPrice ? `в продаже за ${n.listedPrice} Units` : (n.bonus || n.collection || ''))}</div></div>
            <button class="btn btn-primary btn-sm" data-send-nft="${esc(n.id)}" type="button">Отправить</button>
          </div>`).join('')}`;
        $('[data-gift-back]', body)?.addEventListener('click', () => { activeCollection = null; void load(); });
        $$('[data-send-nft]', body).forEach((btn) => btn.addEventListener('click', () => void sendOwnedGift(btn.getAttribute('data-send-nft'))));
        $$('[data-open-nft]', body).forEach((btn) => btn.addEventListener('click', () => { const n = activeGroup.items.find((x) => x.id === btn.getAttribute('data-open-nft')); if (n) openNftInfo(n); }));
      } else {
        const list = peer ? await fetchGiftHistory(peer.id) : [];
        if (!list.length) { body.innerHTML = `<div class="empty-hint">Ты пока никому не дарил(а) в этом диалоге.</div>`; return; }
        body.innerHTML = list.map((h) => `<div class="gift-row">
            <div class="gift-row-art" style="border-color:${rarityColor(h.rarity)}">${h.image ? `<img src="${esc(h.image)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:12px" />` : ic('gift', 22)}</div>
            <div class="gift-row-meta"><div class="gift-row-name">${esc(h.assetName)} <span style="color:${rarityColor(h.rarity)}">#${esc(h.serial)}</span></div>
              <div class="muted small">${esc(h.createdAt ? new Date(h.createdAt).toLocaleString('ru-RU') : '')}${h.note ? ` · ${esc(h.note)}` : ''}</div></div>
            <span class="gift-row-ico">${ic('gift', 16)}</span>
          </div>`).join('');
      }
    } catch (e) {
      body.innerHTML = `<div class="empty-hint">Ошибка загрузки: ${esc(e?.message || 'сеть')}</div>`;
    }
  }

  function showErr(msg) {
    errBox.textContent = msg;
    errBox.hidden = false;
  }

  async function refreshChat() {
    const rows = await fetchMessages(chat.id);
    state.messages = rows;
    renderMessages();
    scrollMessagesBottom();
  }

  async function buyGiftForPeer(assetId) {
    const catalog = NFT_CATALOG_CACHE.data || [];
    const asset = catalog.find((a) => a.id === assetId);
    if (!asset || !peer) return;
    if (!confirm(`Купить «${asset.name}» за ${asset.price} Units и отправить @${peerHandle || peerName}?`)) return;
    try {
      const r = await giftNewNft(asset.id, peer.id);
      const img = resolveMediaUrl(asset.animation || asset.image);
      await postGiftMessage(chat.id, `🎁 ${asset.name} #${r.serial}`, img, asset.rarity);
      await refreshChat();
      await load();
      toast(`Подарок отправлен: ${asset.name} #${r.serial} — @${peerHandle}`);
    } catch (e) {
      showErr(e?.message || 'Не удалось отправить подарок.');
    }
  }

  async function sendOwnedGift(tokenId) {
    const owned = await fetchOwnedNfts();
    const token = owned.find((n) => n.id === tokenId);
    if (!token || !peer) return;
    if (!confirm(`Отправить «${token.assetName} #${token.serial}» пользователю @${peerHandle || peerName}?`)) return;
    try {
      await giftExistingNft(token.id, peer.id);
      const tagLine = token.saleTag ? ` · ${token.saleTag}` : '';
      await postGiftMessage(chat.id, `🎁 ${token.assetName} #${token.serial}${tagLine}`, resolveMediaUrl(token.animation || token.image), token.rarity);
      await refreshChat();
      await load();
      toast(`Отправлено: ${token.assetName} #${token.serial}`);
    } catch (e) {
      showErr(e?.message || 'Не удалось отправить.');
    }
  }

  tabs.forEach((b) => b.addEventListener('click', () => setTab(b.getAttribute('data-gift-tab'))));
  void load();
}

function profileNftsHtml(nfts, isPlus) {
  if (!nfts || !nfts.length) return '';
  return `<div class="nft-collection">
    <div class="nft-collection-title" style="color:${isPlus ? '#E7C75F' : 'var(--muted)'}"><span>${ic('sparkles', 14)}</span> Коллекция NFT · ${nfts.length}</div>
    <div class="nft-strip">${nfts.slice(0, 12).map((n) => `<button class="nft-strip-item" data-nft-id="${esc(n.id)}" type="button">
        <span class="nft-strip-art" style="border-color:${rarityColor(n.rarity)}">${n.image || n.animation ? nftArtHtml(n, { style: 'width:100%;height:100%' }) : ic('sparkles', 22)}</span>
        <span class="nft-strip-name">${esc(n.assetName)}</span>
        <span class="nft-strip-serial" style="color:${rarityColor(n.rarity)}">#${esc(n.serial)}</span>
      </button>`).join('')}${nfts.length > 12 ? `<div class="nft-strip-more">+${nfts.length - 12}</div>` : ''}</div>
  </div>`;
}

function bindProfileNftStrip(nfts) {
  const modal = document.querySelector('.modal');
  if (!modal) return;
  $$('[data-nft-id]', modal).forEach((el) => el.addEventListener('click', () => {
    const n = nfts.find((x) => x.id === el.getAttribute('data-nft-id'));
    if (n) openNftInfo(n);
  }));
}

function attachmentHtml(rawUrl, type, name, mediaUrl) {
  const raw = rawUrl || mediaUrl;
  if (!raw) return '';
  const src = resolveMediaUrl(raw);
  const t = String(type || '').toLowerCase();
  const label = name || 'Вложение';
  if (!src) return '';
  if (t.startsWith('image/') || /\.(png|jpe?g|gif|webp|bmp|avif)(\?|$)/i.test(src)) {
    return `<a class="att-img-link" href="${esc(src)}" target="_blank" rel="noopener"><img class="att-img" src="${esc(src)}" alt="${esc(label)}" loading="lazy" /></a>`;
  }
  if (t.startsWith('audio/') || /\.(mp3|ogg|oga|m4a|wav|opus|aac|flac)(\?|$)/i.test(src)) {
    return `<audio class="att-audio" controls preload="none" src="${esc(src)}"></audio>`;
  }
  if (t.startsWith('video/') || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src)) {
    return `<video class="att-video" controls preload="metadata" src="${esc(src)}"></video>`;
  }
  const ico = /\.(pdf)(\?|$)/i.test(src) ? ic('file', 15) : ic('paperclip', 15);
  return `<a class="att-link" href="${esc(src)}" target="_blank" rel="noopener">${ico} ${esc(label)}</a>`;
}

function avatarOf(item) {
  return { name: item?.name, handle: item?.handle || item?.username, initials: item?.initials, tone: item?.tone, avatar_url: item?.avatar_url };
}

const WALLPAPER_BASE = wallpaperBaseUrl();
const CHAT_WALLPAPERS = [
  { id: 'cosmic', name: 'Космос', file: 'wp1_cosmic.jpg' },
  { id: 'aurora', name: 'Сияние', file: 'wp2_aurora.jpg' },
  { id: 'sunset', name: 'Закат', file: 'wp3_sunset.jpg' },
  { id: 'ocean', name: 'Океан', file: 'wp4_ocean.jpg' },
  { id: 'grid', name: 'Сетка', file: 'wp5_grid.jpg' },
  { id: 'forest', name: 'Лес', file: 'wp6_forest.jpg' },
  { id: 'veil', name: 'Дымка', file: 'wp7_veil.jpg' },
  { id: 'cosmicveil', name: 'Космическая вуаль', file: 'wp8_cosmicveil.jpg' },
  { id: 'scarletdusk', name: 'Алый закат', file: 'wp9_scarletdusk.jpg' },
  { id: 'nyrain', name: 'Нью-Йорк под дождём', file: 'wp10_nyrain.jpg' },
  { id: 'redlanterns', name: 'Красные фонари', file: 'wp11_redlanterns.jpg' },
  { id: 'storm', name: 'Штормовой город', file: 'wp12_storm.jpg' },
  { id: 'pier', name: 'Закатный пирс', file: 'wp13_pier.jpg' },
  { id: 'violetwaves', name: 'Неопаловые волны', file: 'wp14_violetwaves.jpg' },
  { id: 'peaks', name: 'Зеркальные вершины', file: 'wp15_peaks.jpg' },
  { id: 'prism', name: 'Кристалл', file: 'wp16_prism.jpg' },
].map((w) => ({ ...w, url: WALLPAPER_BASE + w.file }));
const CHAT_THEMES = [
  { name: 'Стандарт', bg: 'transparent' },
  { name: 'Океан', bg: '#0E7490' },
  { name: 'Ночь', bg: '#1E293B' },
  { name: 'Шалфей', bg: '#3F6212' },
  { name: 'Бордо', bg: '#7F1D1D' },
  { name: 'Тыква', bg: '#9A3412' },
];


const SERVER_CATEGORIES = [
  ['development', 'Разработка'],
  ['projects', 'Проекты'],
  ['games', 'Игры'],
  ['education', 'Обучение'],
  ['music', 'Музыка'],
  ['art', 'Искусство'],
  ['sport', 'Спорт'],
  ['other', 'Другое'],
];
function categoryLabel(c) {
  return SERVER_CATEGORIES.find(([k]) => k === c)?.[1] || 'Другое';
}

async function uploadToStorage(bucket, key, file) {
  const token = await getAccessToken();
  const path = `${key}/${file.name.replace(/[^\w.\-]+/g, '_')}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      apikey: SUPABASE_ANON_KEY,
      'Content-Type': file.type || 'application/octet-stream',
      'x-upsert': 'true',
    },
    body: file,
  });
  if (!res.ok) throw new Error(`Не удалось загрузить файл (${res.status})`);
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`;
}

async function searchProfiles(q) {
  const term = stripAt(q).trim();
  if (!term) return [];
  const safe = term.replace(/[%_,()]/g, '');
  if (!safe) return [];
  const { data, error } = await sb
    .from('profiles')
    .select('id,name,handle,initials,tone,avatar_url,verified,online,last_seen')
    .or(`name.ilike.%${safe}%,handle.ilike.%${safe}%`)
    .limit(30);
  if (error) throw error;
  return data || [];
}

async function fetchServers() {
  const { data, error } = await sb.rpc('list_my_servers');
  if (error) throw error;
  return data || [];
}

async function fetchServerDetails(serverId) {
  const { data, error } = await sb.rpc('get_server', { p_server: serverId });
  if (error) throw error;
  return data || null;
}

async function fetchServerChannels(serverId) {
  const { data, error } = await sb.rpc('list_server_channels', { p_server: serverId });
  if (error) throw error;
  return data || [];
}

async function fetchServerMessages(channelId) {
  const { data, error } = await sb.rpc('list_server_messages', { p_channel: channelId, p_limit: 150 });
  if (error) throw error;
  return data || [];
}

async function sendServerMessage(channelId, text) {
  const { error } = await sb.rpc('send_server_message', { p_channel: channelId, p_text: text });
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Роутер                                                             */
/* ------------------------------------------------------------------ */

async function route() {
  stopTimers();
  state.activeChat = null;
  state.messages = [];
  state.chatMembers = new Map();
  state.chatRole = '';
  state.server = null;
  state.serverChannels = [];
  state.serverChannel = null;
  state.serverMessages = [];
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
  if (first === 'server' || first === 's') return renderServerCard(stripServerRef(segs[1] || ''));
  if (first === 'dl') return renderDownload();
  return renderNotFound();
}

function stripServerRef(s) {
  return String(s || '').replace(/^@?!?/, '').trim();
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
    <a class="brand" href="${url('/')}"><img src="assets/icon.png" alt="" /> Voxly <span class="brand-sfx">ПК</span></a>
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
        <div class="badge">Настольное приложение · для Windows</div>
        <h1>Voxly — мессенджер,<br /><em>в котором есть всё</em></h1>
        <p class="lead">Личные чаты, группы, каналы и сообщества. Открывай Voxly в приложении или делись ссылкой-визиткой, которая сразу открывает контакт, группу или канал.</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="${url('/login')}">Войти в Voxly</a>
          <a class="btn btn-ghost btn-lg" href="${APP_DOWNLOAD_URL}" target="_blank" rel="noopener">Скачать приложение</a>
        </div>
      </section>
      <section class="feature-grid">
        <div class="card">
          <div class="feat-ico">${ic('message', 20)}</div>
          <h3>Мессенджер Voxly</h3>
          <p>Твои чаты из Voxly в одном приложении: читай сообщения, пиши, отвечай.</p>
        </div>
        <div class="card">
          <div class="feat-ico">${ic('link', 20)}</div>
          <h3>Ссылки-визитки</h3>
          <p>Кидай ссылку в любой мессенджер — она откроет карточку профиля и предложит открыть чат в Voxly.</p>
          <code>${esc(location.origin + url('/user/@username'))}</code>
        </div>
        <div class="card">
          <div class="feat-ico">${ic('users', 20)}</div>
          <h3>Группы и каналы</h3>
          <p>Создавай группы и каналы прямо в приложении, публикуй посты и делись ссылками-визитками.</p>
          <code>${esc(location.origin + url('/group/@channel'))}</code>
        </div>
        <div class="card">
          <div class="feat-ico">${ic('home', 20)}</div>
          <h3>Серверы с ветками</h3>
          <p>Экосистема серверов как в Discord: ветки #general, правила, голосовые, роли участников и код приглашения.</p>
          <code>${esc(location.origin + url('/server/@!servername'))}</code>
        </div>
        <div class="card">
          <div class="feat-ico">${ic('shield', 20)}</div>
          <h3>Расшифровка E2E</h3>
          <p>Зашифрованные сообщения из мобильного Voxly читаются в приложении — расшифровка идёт через ECSR с теми же ключами.</p>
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
        <p class="muted">${isLogin ? 'Войди по @юзернейму или e-mail и паролю своего аккаунта Voxly.' : 'Создай аккаунт Voxly — и он сразу откроется в приложении.'}</p>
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
      location.href = safeNext(next);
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
        <div class="placeholder">${ic('phone', 40)}</div>
        <h1>Приложение Voxly</h1>
        <p class="muted">Мобильное приложение Voxly для Android и другие продукты Voxly Team — на официальном сайте.</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${APP_DOWNLOAD_URL}" target="_blank" rel="noopener">Открыть страницу загрузки</a>
          <a class="btn btn-ghost btn-block" href="${url('/login')}">Открыть Voxly</a>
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
  let nfts = [];
  try {
    nfts = await fetchProfileNfts(profile.id);
  } catch {
    nfts = [];
  }

  setHtml(
    cardShell(`
      <div class="profile-avatar-wrap">${avatarHtml(profile, 96, true)}</div>
      <h1>${esc(profile.name || '@' + displayHandle)}${profile.verified ? `<span class="verified" title="Подтверждён">${ic('check', 12)}</span>` : ''}</h1>
      <div class="handle">@${esc(displayHandle)}</div>
      ${bio}
      ${status}
      ${profileNftsHtml(nfts, String(profile.tier || '') === 'unit_plus' || String(profile.tier || '') === 'plus')}
      <div class="card-actions">
        <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
        <button class="btn btn-secondary btn-block" id="webChatBtn" type="button">Написать в Voxly</button>
        <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
      </div>
      <p class="hint">Если приложение Voxly установлено — ссылка сразу откроет его. Иначе нажми «Написать в Voxly».</p>
    `),
  );
  bindCopyLink();
  bindProfileNftStrip(nfts);
  const wall = profile.profile_wallpaper ? resolveMediaUrl(profile.profile_wallpaper) || profile.profile_wallpaper : '';
  const cardEl = document.querySelector('.card-profile');
  if (wall && cardEl) {
    cardEl.classList.add('has-profile-wallpaper');
    cardEl.style.backgroundImage = 'linear-gradient(180deg, rgba(6,9,16,.45), rgba(6,9,16,.72)), url("' + wall.replace(/"/g, '%22') + '")';
  }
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
        webBtn.textContent = 'Написать в Voxly';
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
          <button class="btn btn-secondary btn-block" id="webOpenBtn" type="button">Открыть в Voxly</button>
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        </div>
        <p class="hint">Канал откроется сразу, если ты уже подписан.</p>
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
      <div class="placeholder">${ic('users', 40)}</div>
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
      <div class="placeholder">${ic('bot', 40)}</div>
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
/*  Мессенджер Voxly                                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Страница сервера (ссылка-визитка)                                  */
/* ------------------------------------------------------------------ */

async function renderServerCard(username) {
  document.title = `@!${username} — сервер Voxly`;
  setHtml(cardShell(`<div class="muted">Загружаем сервер…</div>`));
  let srv = null;
  if (username) {
    try {
      const { data } = await sb.rpc('server_preview', { p_username: username });
      if (data && typeof data === 'object') srv = data;
    } catch {
      srv = null;
    }
  }
  if (srv) {
    document.title = `${srv.name} — сервер Voxly`;
    const members = Number(srv.members_count || 0);
    setHtml(
      cardShell(`
        ${avatarHtml(
          { name: srv.name, handle: srv.username, initials: String(srv.name || 'S').slice(0, 2).toUpperCase(), tone: 'indigo', avatar_url: srv.avatar_url },
          96,
          true,
        )}
        <h1>${esc(srv.name || username)}</h1>
        <div class="handle">@!${esc(srv.username || username)}</div>
        <div class="channel-meta">Сервер · ${esc(categoryLabel(srv.category))}${members > 0 ? ` · ${members} участников` : ''}</div>
        ${srv.description ? `<p class="channel-desc">${esc(srv.description)}</p>` : ''}
        <div class="card-actions">
          ${
            srv.is_member
              ? `<button class="btn btn-primary btn-block" id="openServerBtn" type="button">Открыть в Voxly</button>`
              : `<button class="btn btn-primary btn-block" id="joinServerBtn" type="button">Присоединиться</button>`
          }
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        </div>
        <p class="hint">Ссылка вида <code>${esc(location.origin + url('/server/@!' + (srv.username || username)))}</code> открывает карточку сервера Voxly. Присоединиться можно и по 6-значному коду приглашения.</p>
      `),
    );
    bindCopyLink();
    const joinBtn = $('#joinServerBtn');
    if (joinBtn) joinBtn.addEventListener('click', joinServerFromCard);
    const openBtn = $('#openServerBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        const dest = url('/app?server=' + encodeURIComponent(srv.id));
        if (state.session) location.href = dest;
        else location.href = url('/login') + '?next=' + encodeURIComponent(dest);
      });
    }
    return;
  }
  setHtml(
    cardShell(`
      <div class="placeholder">${ic('home', 40)}</div>
      <h1>${username ? '@!' + esc(username) : 'Сервер Voxly'}</h1>
      <p class="muted">Сервер по этой ссылке не найден — возможно, ссылка устарела или сервер удалён.</p>
      <div class="card-actions">
        <a class="btn btn-primary btn-block" href="${state.session ? url('/app') : url('/login')}">${state.session ? 'Открыть Voxly' : 'Войти'}</a>
        <a class="btn btn-ghost btn-block" href="${url('/')}">На главную</a>
      </div>
    `),
  );
}

async function joinServerFromCard() {
  const btn = $('#joinServerBtn');
  const segs = currentRoute();
  const username = stripServerRef(segs[1] || '');
  if (!state.session) {
    location.href = url('/login') + '?next=' + encodeURIComponent(location.pathname + location.search);
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Присоединяемся…';
  }
  try {
    const { data, error } = await sb.rpc('join_server', { p_username: username, p_code: null, p_server: null });
    if (error || !data) throw error || new Error('Не удалось присоединиться');
    location.href = url('/app?server=' + encodeURIComponent(data.server_id));
  } catch (e) {
    toast(e?.message || 'Не удалось присоединиться', 'error');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Присоединиться';
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Мессенджер Voxly                                             */
/* ------------------------------------------------------------------ */

function appTopbarHtml() {
  const p = state.profile || { name: state.session.user.email || 'Профиль', initials: 'V', tone: 'violet' };
  return `<header class="topbar topbar-app">
    <a class="brand" href="${url('/app')}"><img src="assets/icon.png" alt="" /> Voxly <span class="brand-sfx">ПК</span></a>
    <nav class="topbar-right">
      <button class="proxy-btn${__PROXY_MODE ? ' proxy-on' : ''}" id="proxyToggleBtn" type="button" title="${__PROXY_MODE ? 'Мост включён — трафик через onreza' : 'Прямой трафик на supabase.co'}" aria-label="Переключить режим моста"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.2" fill="none"><circle cx="12" cy="12" r="9"/>${__PROXY_MODE ? '<line x1="7" y1="7" x2="17" y2="17"/>' : ''}</svg></button>
      <button class="me-chip me-chip-btn" data-open-settings type="button" title="Личный кабинет">${avatarHtml(p, 28)}<span class="me-name">${esc(p.name || p.handle || 'Профиль')}</span></button>
      <span class="balance-chip" title="Баланс Unit">${ic('bolt', 13)} ${Number(p.balance || 0)}</span>
      ${window.__vxExtras && typeof window.__vxExtras.topbarHtml === 'function' ? window.__vxExtras.topbarHtml() : ''}
      <button class="icon-btn" id="marketBtn" type="button" title="Unix Market — NFT" aria-label="Unix Market">${ic('diamond', 17)}</button>
      <button class="icon-btn" data-open-settings type="button" title="Личный кабинет" aria-label="Личный кабинет">${ic('settings', 17)}</button>
      <button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">Выйти</button>
    </nav>
  </header>`;
}

async function doLogout() {
  stopTimers();
  try {
    await sb.auth.signOut();
  } catch {
    /* ignore */
  }
  state.session = null;
  state.profile = null;
  state.chats = [];
  state.servers = [];
  state.server = null;
  state.activeChat = null;
  state.messages = [];
  state.webPrefs = null;
  state.stories = [];
  window.__vxApps?.onLogout();
  closeStoryViewer();
  location.href = url('/');
}

let __spentTimer = null;
async function flushSpent() {
  if (!state.session || document.hidden) return;
  try { await sb.rpc('add_time_spent', { p_seconds: 45 }); } catch { /* ignore */ }
}
function startSpentTimer() {
  if (__spentTimer) return;
  __spentTimer = setInterval(() => { void flushSpent(); }, 45000);
}
function bindLogout() {
  $('#logoutBtn')?.addEventListener('click', () => void doLogout());
  $('#proxyToggleBtn')?.addEventListener('click', () => applyProxyMode(!__PROXY_MODE));
  $('#marketBtn')?.addEventListener('click', () => void openMarket());
  $$('[data-open-settings]').forEach((el) => el.addEventListener('click', () => openSettings()));
}

async function renderApp() {
  if (!state.session) {
    const next = url('/app') + location.search;
    history.replaceState(null, '', url('/login?next=' + encodeURIComponent(next)));
    return renderAuth('login');
  }
  const uid = state.session.user.id;
  document.title = 'Voxly — чаты';
  setHtml(`<div class="app-loading">Загружаем Voxly…</div>`);
  try {
    if (!state.profile || state.profile.id !== uid) state.profile = await fetchMyProfile(uid);
    state.chats = await fetchChats(uid);
    applyWebPrefs();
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
  try {
    state.servers = await fetchServers();
  } catch {
    state.servers = [];
  }

  setHtml(`
    <div class="messenger" id="messenger">
      ${appTopbarHtml()}
      <div class="workspace">
        <aside class="sidebar" id="sidebar"></aside>
        <section class="chatpane" id="chatPane"></section>
      </div>
    </div>
  `);
  document.body.classList.add('in-app');
  bindLogout();
  renderSidebar();
  renderChatPlaceholder();
  void reloadStories();
  startChatsRefresh();
  window.__vxCall?.subscribeIncoming?.();
  askNotifyPermission();
  updateTitle();

  const params = new URLSearchParams(location.search);
  const userParam = params.get('user');
  const chatParam = params.get('chat');
  const serverParam = params.get('server');
  const channelParam = params.get('channel');
  if (serverParam) {
    state.sidebarTab = 'servers';
    await openServer(serverParam, channelParam);
  } else if (userParam) {
    const handle = stripAt(userParam);
    try {
      const person = await fetchProfileByHandle(handle);
      if (!person) toast(`Пользователь @${handle} не найден`);
      else if (person.id === uid) toast('Это твой профиль');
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

/* ---------- модальные окна ---------- */

function openModal(title, bodyHtml, opts = {}) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop';
  wrap.id = 'modalBackdrop';
  wrap.innerHTML = `<div class="modal${opts.wide ? ' modal-wide' : ''}" role="dialog" aria-modal="true">
    <div class="modal-head"><h3>${esc(title)}</h3><button class="icon-btn" id="modalCloseBtn" type="button" aria-label="Закрыть">${ic('x', 15)}</button></div>
    <div class="modal-body">${bodyHtml}</div>
  </div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener('mousedown', (e) => {
    if (e.target === wrap) closeModal();
  });
  const close = $('#modalCloseBtn', wrap);
  if (close) close.addEventListener('click', closeModal);
  return wrap;
}
function closeModal() {
  document.getElementById('modalBackdrop')?.remove();
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (settingsState.open) closeSettings();
    closeModal();
    return;
  }
  const inApp = document.body.classList.contains('in-app') && state.session;
  if (!inApp) return;
  if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) {
    e.preventDefault();
    const s = $('#chatSearch');
    if (s) {
      s.focus();
      s.select();
    }
    return;
  }
  if (e.key === 'ArrowUp' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const el = document.activeElement;
    const tag = el && el.tagName ? el.tagName.toLowerCase() : '';
    const input = $('#messageInput');
    if (!input || state.editing || state.sending || tag === 'input' || tag === 'textarea' || tag === 'select' || (el && el.isContentEditable)) return;
    const uid = state.session.user.id;
    const hidden = hiddenMessageIds();
    const mine = state.messages
      .filter((m) => m.mine && m.sender_id === uid && !m.is_deleted && !hidden.has(m.id) && m.attachment_type !== 'gift' && m.attachment_type !== 'unit_transfer')
      .reverse();
    const target = mine.find((m) => messageDisplayText(m).state === 'ok');
    if (!target) return;
    e.preventDefault();
    state.editing = target;
    state.replyTo = null;
    updateComposerBars();
  }
});

/* ---------- боковая панель ---------- */

function renderSidebar() {
  const sbEl = $('#sidebar');
  if (!sbEl) return;
  const tab = state.sidebarTab === 'servers' ? 'servers' : 'chats';
  let head = '';
  let placeholder = 'Поиск по чатам';

  if (tab === 'servers') {
    if (state.server) {
      const s = state.server;
      placeholder = 'Поиск по веткам';
      head = `<div class="server-head">
        <button class="icon-btn" id="serverBackBtn" type="button" title="К списку серверов">${ic('arrowLeft', 16)}</button>
        ${avatarHtml({ name: s.name, handle: s.username, initials: String(s.name || 'S').slice(0, 2).toUpperCase(), tone: 'indigo', avatar_url: s.avatar_url }, 34)}
        <div class="server-head-meta">
          <div class="server-head-name">${esc(s.name)}</div>
          <div class="server-head-user">@!${esc(s.username)}</div>
        </div>
        <button class="icon-btn" id="serverMembersBtn" type="button" title="Участники">${ic('users', 16)}</button>
        <button class="icon-btn" id="serverSettingsBtn" type="button" title="Настройки">${ic('settings', 16)}</button>
      </div>`;
    } else {
      placeholder = 'Поиск по серверам';
    }
  }

  sbEl.innerHTML = `
    <div class="side-tabs">
      <button class="side-tab${tab === 'chats' ? ' active' : ''}" data-tab="chats" type="button">Чаты</button>
      <button class="side-tab${tab === 'servers' ? ' active' : ''}" data-tab="servers" type="button">Серверы</button>
      <div class="side-plus" id="sidePlus">
        <button class="icon-btn plus-btn" id="sidePlusBtn" type="button" aria-label="Создать" aria-haspopup="menu" aria-expanded="false">${ic('plus', 19)}</button>
        <div class="plus-menu" id="sidePlusMenu" role="menu" hidden></div>
      </div>
    </div>
    ${head}
    <div class="sidebar-search"><input id="chatSearch" type="search" placeholder="${placeholder}" value="${esc(state.searchQuery)}" autocomplete="off" /></div>
    ${tab === 'chats' ? '<div class="stories-rail" id="storiesRail" aria-label="Истории"></div>' : ''}
    <div class="chats" id="chatsList"></div>
  `;
  state._chatsSig = null;
  bindSidebarEvents();
  buildPlusMenu();
  if (tab === 'servers' && state.server) renderServerChannelsList();
  else if (tab === 'servers') renderServersList();
  else renderChatsList();
  if (tab === 'chats') renderStoriesRail();
}

function plusMenuItems() {
  const tab = state.sidebarTab === 'servers' ? 'servers' : 'chats';
  if (tab === 'servers' && state.server) {
    const p = serverPermissions();
    const items = [];
    if (p.canManageChannels) items.push({ icon: 'plus', label: 'Новая ветка', act: () => void openCreateChannelModal() });
    items.push({ icon: 'users', label: 'Участники', act: () => void openServerMembersModal() });
    if (p.canManageServer) items.push({ icon: 'settings', label: 'Настройки сервера', act: () => void openServerSettingsModal() });
    items.push({ icon: 'info', label: 'О сервере', act: () => void openServerInfoModal() });
    if (p.isOwner) items.push({ icon: 'trash', label: 'Удалить сервер', danger: true, act: () => void deleteCurrentServer() });
    else items.push({ icon: 'leave', label: 'Покинуть сервер', danger: true, act: () => void leaveCurrentServer() });
    return items;
  }
  if (tab === 'servers')
    return [
      { icon: 'plus', label: 'Создать сервер', act: () => openCreateServerModal() },
      { icon: 'search', label: 'Найти сервер', act: () => openSearchServersModal() },
      { icon: 'key', label: 'Войти по коду', act: () => openJoinServerModal() },
    ];
  return [
    { icon: 'users', label: 'Новая группа', act: () => void openGroupModal(false) },
    { icon: 'megaphone', label: 'Новый канал', act: () => void openGroupModal(true) },
    { icon: 'user', label: 'Найти людей', act: () => openPeopleModal() },
  ];
}

function closePlusMenu() {
  const menu = $('#sidePlusMenu');
  const btn = $('#sidePlusBtn');
  if (menu) menu.hidden = true;
  if (btn) {
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
}

function buildPlusMenu() {
  const btn = $('#sidePlusBtn');
  const menu = $('#sidePlusMenu');
  const wrap = $('#sidePlus');
  if (!btn || !menu || !wrap) return;
  const items = plusMenuItems();
  menu.innerHTML = items
    .map(
      (it, i) =>
        `<button class="plus-menu-item${it.danger ? ' danger' : ''}" data-plus-idx="${i}" type="button" role="menuitem"><span class="plus-menu-ico">${ic(it.icon, 16)}</span><span>${esc(it.label)}</span></button>`,
    )
    .join('');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = menu.hidden;
    closePlusMenu();
    if (willOpen) {
      menu.hidden = false;
      btn.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
  $$('[data-plus-idx]', menu).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const it = items[Number(el.getAttribute('data-plus-idx'))];
      closePlusMenu();
      if (it) it.act();
    }),
  );
}

document.addEventListener('click', (e) => {
  if (!e.target.closest || !e.target.closest('#sidePlus')) closePlusMenu();
});

async function leaveCurrentServer() {
  const srv = state.server;
  if (!srv) return;
  try {
    const { error } = await sb.rpc('leave_server', { p_server: srv.id });
    if (error) throw error;
    toast('Ты покинул сервер');
    state.servers = await fetchServers();
    closeServer();
  } catch (e) {
    toast(e?.message || 'Не удалось выйти', 'error');
  }
}

function bindSidebarEvents() {
  $$('.side-tab').forEach((el) => {
    el.addEventListener('click', () => {
      const tab = el.getAttribute('data-tab');
      if (tab === state.sidebarTab) return;
      state.sidebarTab = tab;
      state.searchQuery = '';
      if (tab === 'chats') {
        stopServerPolling();
        state.server = null;
        state.serverChannels = [];
        state.serverChannel = null;
        state.serverMessages = [];
      }
      renderSidebar();
    });
  });
  const search = $('#chatSearch');
  if (search) {
    search.addEventListener('input', (e) => {
      state.searchQuery = e.target.value || '';
      if (state.sidebarTab === 'servers' && state.server) renderServerChannelsList();
      else if (state.sidebarTab === 'servers') renderServersList();
      else renderChatsList();
    });
  }
  $('#serverBackBtn')?.addEventListener('click', closeServer);
  $('#serverMembersBtn')?.addEventListener('click', () => void openServerMembersModal());
  $('#serverSettingsBtn')?.addEventListener('click', () => void openServerSettingsModal());
}

/* ---------- список чатов ---------- */

function renderChatsList() {
  const list = $('#chatsList');
  if (!list) return;
  if (state.sidebarTab === 'servers') return;
  const q = (state.searchQuery || '').trim().toLowerCase();
  const chats = q
    ? state.chats.filter((c) => (c.name || '').toLowerCase().includes(q) || (c.handle || '').toLowerCase().includes(q))
    : state.chats;
  if (!chats.length) {
    state._chatsSig = null;
    list.innerHTML = `<div class="empty-hint">${
      state.chats.length ? 'Ничего не найдено' : 'Чатов пока нет. Найди людей, создай группу или напиши из приложения Voxly.'
    }</div>`;
    return;
  }
  const _sig =
    [state.searchQuery || '', state.activeChat ? state.activeChat.id : '', getWebPrefs().hideListPreview ? 'h' : ''] .join('|') + '//' +
    chats
      .map((c) => [c.id, c.name, c.handle, c.lastMessage, c.lastMessageAt, c.unread, c.starred ? 1 : 0, c.isChannel ? 1 : 0, c.isGroup || c.isCommunity ? 1 : 0, c.avatar_url, c.tier, c.garland].join('|'))
      .join('~');
  if (state._chatsSig === _sig) return;
  state._chatsSig = _sig;
  const head = `<div class="chat-list-head"><span>${q ? 'Поиск' : 'Чаты'}</span><span class="chat-list-count">${chats.length}</span></div>`;
  list.innerHTML = head + chats
    .map((c) => {
      const active = !!(state.activeChat && state.activeChat.id === c.id);
      const unreadN = Number(c.unread || 0);
      const kind = c.isChannel
        ? `<span class="chat-kind channel">${ic('megaphone', 10)} канал</span>`
        : c.isGroup || c.isCommunity
          ? `<span class="chat-kind group">${ic('users', 10)} группа</span>`
          : '';
      const star = c.starred ? `<span class="star-mark" title="В избранном">${ic('starFill', 11)}</span>` : '';
      const unread = unreadN > 0 ? `<span class="unread">${unreadN > 99 ? '99+' : unreadN}</span>` : '';
      const hasText = !!(c.lastMessage || c.handle);
      const preview = getWebPrefs().hideListPreview ? '•••' : c.lastMessage || (c.handle ? '@' + c.handle : 'Нет сообщений');
      return `<button class="chat-item${active ? ' active' : ''}${unreadN > 0 ? ' has-unread' : ''}" data-chat-id="${esc(c.id)}" type="button">
        <span class="chat-avatar">${avatarHtml(c, 46)}</span>
        <span class="chat-meta">
          <span class="chat-row">
            <span class="chat-name">${star}${esc(c.name || 'Чат')}${kind}</span>
            <span class="chat-time">${esc(fmtTime(c.lastMessageAt))}</span>
          </span>
          <span class="chat-row chat-row-bottom">
            <span class="chat-preview${hasText ? '' : ' is-empty'}">${esc(preview)}</span>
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

/* ---------- список серверов ---------- */

function renderServersList() {
  const list = $('#chatsList');
  if (!list) return;
  const q = (state.searchQuery || '').trim().toLowerCase();
  const servers = q
    ? state.servers.filter((s) => (s.name || '').toLowerCase().includes(q) || (s.username || '').toLowerCase().includes(q))
    : state.servers;
  if (!servers.length) {
    list.innerHTML = `<div class="empty-hint">${
      state.servers.length
        ? 'Ничего не найдено'
        : 'Ты пока не состоишь ни в одном сервере. Найди сервер по названию, присоединись по коду или создай свой (нужен Unit Plus).'
    }</div>`;
    return;
  }
  list.innerHTML = servers
    .map(
      (s) => `<button class="chat-item${state.server && state.server.id === s.id ? ' active' : ''}" data-server-id="${esc(s.id)}" type="button">
        ${avatarHtml({ name: s.name, handle: s.username, initials: String(s.name || 'S').slice(0, 2).toUpperCase(), tone: 'indigo', avatar_url: s.avatar_url }, 46)}
        <span class="chat-meta">
          <span class="chat-row">
            <span class="chat-name">${esc(s.name || 'Сервер')}</span>
            <span class="chat-time">${esc(categoryLabel(s.category))}</span>
          </span>
          <span class="chat-row">
            <span class="chat-preview">@!${esc(s.username)} · ${Number(s.members_count || 0)} участн.</span>
            ${s.my_role === 'owner' ? '<em class="role-badge owner">владелец</em>' : s.my_role === 'admin' ? '<em class="role-badge">админ</em>' : ''}
          </span>
        </span>
      </button>`,
    )
    .join('');
  $$('[data-server-id]', list).forEach((el) => {
    el.addEventListener('click', () => {
      void openServer(el.getAttribute('data-server-id'));
    });
  });
}

function serverChannelKindLabel(c) {
  if (c.kind === 'voice') return 'Голосовые';
  if (c.special === 'rules') return 'Правила';
  return 'Текстовые';
}

function renderServerChannelsList() {
  const list = $('#chatsList');
  const srv = state.server;
  if (!list || !srv) return;
  const q = (state.searchQuery || '').trim().toLowerCase();
  const channels = q ? state.serverChannels.filter((c) => (c.name || '').toLowerCase().includes(q)) : state.serverChannels;
  const groups = new Map();
  for (const c of channels) {
    const cat = serverChannelKindLabel(c);
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(c);
  }
  const order = [...groups.keys()].sort((a, b) => {
    if (a === 'Правила' && b !== 'Правила') return -1;
    if (b === 'Правила' && a !== 'Правила') return 1;
    if (a === 'Текстовые' && b !== 'Текстовые') return -1;
    if (b === 'Текстовые' && a !== 'Текстовые') return 1;
    return 0;
  });
  let html = '';
  html += '<div class="srv-side-head">';
  html += `<button class="srv-side-back" id="srvBackBtn" type="button" title="Все серверы">${ic('arrowLeft', 15)}</button>`;
  html += `<span class="srv-side-avatar">${avatarHtml({ name: srv.name, handle: srv.username, initials: String(srv.name || 'S').slice(0, 2).toUpperCase(), tone: 'indigo', avatar_url: srv.avatar_url }, 34)}</span>`;
  html += `<span class="srv-side-meta"><span class="srv-side-name">${esc(srv.name || 'Сервер')}</span><span class="srv-side-sub">@!${esc(srv.username || '')} · ${Number(srv.members_count || 0)} уч.</span></span>`;
  html += `<button class="srv-side-gear" id="srvSettingsBtn" type="button" title="Настройки сервера">${ic('settings', 16)}</button>`;
  html += '</div>';
  if (srv.invite_code) {
    html += `<button class="invite-chip" id="copyInviteBtn" type="button" title="Скопировать код">Код: <code>${esc(srv.invite_code)}</code></button>`;
  }
  for (const cat of order) {
    const items = groups.get(cat) || [];
    if (!items.length) continue;
    html += `<div class="srv-cat"><span class="srv-cat-name">${esc(cat)}</span><span class="srv-cat-count">${items.length}</span></div>`;
    html += items
      .map((c) => {
        const active = state.serverChannel && state.serverChannel.id === c.id;
        const ico = c.kind === 'voice' ? ic('volume', 15) : c.special === 'rules' ? ic('scroll', 15) : c.restricted ? ic('lock', 15) : ic('hash', 15);
        const extra =
          c.kind === 'voice'
            ? `<span class="chat-preview">${Number(c.voice_count || 0)}/${Number(c.max_users || 0)}</span>`
            : c.special === 'rules'
              ? '<span class="chat-preview">правила</span>'
              : '';
        return `<button class="chat-item channel-item${active ? ' active' : ''}" data-channel-id="${esc(c.id)}" type="button">
          <span class="chan-ico">${ico}</span>
          <span class="chat-meta">
            <span class="chat-row">
              <span class="chat-name">${esc(c.name)}</span>
              ${extra}
            </span>
          </span>
        </button>`;
      })
      .join('');
  }
  if (!channels.length) html += `<div class="empty-hint">Веток пока нет</div>`;
  list.innerHTML = html;
  $('#srvBackBtn', list)?.addEventListener('click', () => {
    state.server = null;
    state.serverChannels = [];
    state.serverChannel = null;
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('srv-mode');
    renderServersList();
  });
  $('#srvSettingsBtn', list)?.addEventListener('click', () => {
    void openServerSettingsModal();
  });
  $('#copyInviteBtn')?.addEventListener('click', () => {
    const code = state.server?.invite_code || '';
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(() => toast('Код приглашения скопирован'), () => {});
    else toast('Код: ' + code);
  });
  $$('[data-channel-id]', list).forEach((el) => {
    el.addEventListener('click', () => {
      void openServerChannel(el.getAttribute('data-channel-id'));
    });
  });
}

function renderChatPlaceholder() {
  const pane = $('#chatPane');
  if (pane) {
    pane.style.backgroundImage = '';
    pane.style.backgroundColor = '';
    pane.classList.remove('has-wallpaper');
    pane.innerHTML = `<div class="chat-empty">
      <div class="chat-empty-ico">${ic('message', 40)}</div>
      <h3>Выбери чат</h3>
      <p class="muted">Слева — твои чаты из Voxly. Открывай и общайся в приложении.</p>
    </div>`;
  }
  document.getElementById('messenger')?.classList.remove('chat-open');
}

function clearChatBg() {
  const pane = $('#chatPane');
  if (!pane) return;
  pane.style.backgroundImage = '';
  pane.style.backgroundColor = '';
  pane.classList.remove('has-wallpaper');
}

function applyChatBg() {
  const pane = $('#chatPane');
  if (!pane) return;
  pane.style.backgroundImage = '';
  pane.style.backgroundColor = '';
  const chat = state.activeChat;
  if (!chat) return;
  if (chat.bgWallpaper) {
    const u = String(chat.bgWallpaper).replace(/'/g, '%27');
    pane.style.backgroundImage = `linear-gradient(rgba(8,8,16,.42),rgba(8,8,16,.42)),url('${u}')`;
    pane.classList.add('has-wallpaper');
  } else {
    pane.classList.remove('has-wallpaper');
    if (chat.bgColor) pane.style.backgroundColor = chat.bgColor;
  }
}

async function reloadChatBg(chatId) {
  try {
    const { data } = await sb.from('chats').select('id,bg_color,bg_wallpaper').eq('id', chatId).maybeSingle();
    if (!data) return;
    const c = state.activeChat;
    if (c && c.id === chatId) {
      c.bgColor = data.bg_color || null;
      c.bgWallpaper = data.bg_wallpaper || null;
      applyChatBg();
    }
  } catch {
    /* не критично */
  }
}

function openChatAppearanceModal() {
  const chat = state.activeChat;
  if (!chat) return;
  const uid = state.session.user.id;
  const isOwner = chat.ownerId === uid;
  const isPlus = state.profile && state.profile.tier === 'unit_plus';
  const canChange = isPlus || isOwner;
  const wrap = openModal(
    'Оформление чата',
    `<p class="muted" style="margin:0 0 10px">Свои обои, готовые фоны или цвет темы.</p>
     ${
       canChange
         ? ''
         : `<div class="lock-note">${ic('lock', 15)} Обои и темы чата доступны с подпиской Unit Plus (или владельцу чата).</div>`
     }
     ${
       canChange
         ? `<div class="appearance-actions">
              <label class="btn btn-primary btn-sm" for="bgFileInput">${ic('image', 15)} Свои обои</label>
              <input type="file" id="bgFileInput" accept="image/*" hidden />
              <button class="btn btn-ghost btn-sm" id="bgClearBtn" type="button">${ic('x', 13)} Убрать</button>
            </div>`
         : ''
     }
     <div class="appearance-label">Готовые обои</div>
     <div class="wallpaper-grid">${CHAT_WALLPAPERS.map(
       (w) =>
         `<button class="wp-tile${chat.bgWallpaper === w.url ? ' active' : ''}" data-bg-url="${esc(w.url)}" type="button"${canChange ? '' : ' disabled'}><img src="${esc(w.url)}" alt="" loading="lazy" /><span>${esc(w.name)}</span></button>`,
     ).join('')}</div>
     <div class="appearance-label">Цвет темы</div>
     <div class="theme-row">${CHAT_THEMES.map(
       (t) =>
         `<button class="theme-dot" data-bg-color="${esc(t.bg)}" type="button" title="${esc(t.name)}"${canChange ? '' : ' disabled'}><span style="${t.bg === 'transparent' ? '' : `background:${t.bg}`}"></span></button>`,
     ).join('')}</div>`,
  );
  const sync = () => {
    $$('.wp-tile', wrap).forEach((b) => b.classList.toggle('active', b.getAttribute('data-bg-url') === chat.bgWallpaper));
    $$('.theme-dot', wrap).forEach((b) => {
      const bg = b.getAttribute('data-bg-color');
      const on = (bg === 'transparent' && !chat.bgColor && !chat.bgWallpaper) || (bg === String(chat.bgColor || '').toUpperCase() && !chat.bgWallpaper);
      b.classList.toggle('active', on);
    });
    const clear = $('#bgClearBtn', wrap);
    if (clear) clear.disabled = !(chat.bgWallpaper || chat.bgColor);
  };
  sync();
  if (!canChange) return;

  $$('.wp-tile', wrap).forEach((b) =>
    b.addEventListener('click', async () => {
      const u = b.getAttribute('data-bg-url');
      try {
        const { error: e1 } = await sb.rpc('set_chat_wallpaper', { p_chat: chat.id, p_url: u });
        if (e1) throw e1;
        const { error: e2 } = await sb.rpc('set_chat_theme', { p_chat: chat.id, p_bg: null });
        if (e2) throw e2;
        chat.bgWallpaper = u;
        chat.bgColor = null;
        applyChatBg();
        closeModal();
        toast('Обои установлены');
      } catch (e) {
        toast(e?.message || 'Не удалось установить обои', 'error');
      }
    }),
  );
  $$('.theme-dot', wrap).forEach((b) =>
    b.addEventListener('click', async () => {
      const bg = b.getAttribute('data-bg-color');
      const value = bg === 'transparent' ? null : bg;
      try {
        const { error: e1 } = await sb.rpc('set_chat_wallpaper', { p_chat: chat.id, p_url: null });
        if (e1) throw e1;
        const { error: e2 } = await sb.rpc('set_chat_theme', { p_chat: chat.id, p_bg: value });
        if (e2) throw e2;
        chat.bgWallpaper = null;
        chat.bgColor = value;
        applyChatBg();
        closeModal();
        toast(value ? 'Цвет темы установлен' : 'Тема сброшена');
      } catch (e) {
        toast(e?.message || 'Не удалось изменить тему', 'error');
      }
    }),
  );
  $('#bgClearBtn', wrap)?.addEventListener('click', async () => {
    try {
      const { error: e1 } = await sb.rpc('set_chat_wallpaper', { p_chat: chat.id, p_url: null });
      if (e1) throw e1;
      const { error: e2 } = await sb.rpc('set_chat_theme', { p_chat: chat.id, p_bg: null });
      if (e2) throw e2;
      chat.bgWallpaper = null;
      chat.bgColor = null;
      applyChatBg();
      closeModal();
      toast('Оформление чата убрано');
    } catch (e) {
      toast(e?.message || 'Не удалось убрать оформление', 'error');
    }
  });
  $('#bgFileInput', wrap)?.addEventListener('change', async (ev) => {
    const f = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    if (!f) return;
    if (!String(f.type || '').startsWith('image/')) {
      toast('Выбери изображение', 'error');
      return;
    }
    try {
      const key = 'wallpapers/' + uid;
      const publicUrl = await uploadToStorage('attachments', key, new File([f], 'web-wp-' + chat.id.slice(0, 8) + '-' + Date.now() + '.jpg', { type: f.type || 'image/jpeg' }));
      const { error: e1 } = await sb.rpc('set_chat_wallpaper', { p_chat: chat.id, p_url: publicUrl });
      if (e1) throw e1;
      const { error: e2 } = await sb.rpc('set_chat_theme', { p_chat: chat.id, p_bg: null });
      if (e2) throw e2;
      chat.bgWallpaper = publicUrl;
      chat.bgColor = null;
      applyChatBg();
      closeModal();
      toast('Обои установлены');
    } catch (e) {
      toast(e?.message || 'Не удалось загрузить обои', 'error');
    }
  });
}

/* ---------- черновики сообщений ---------- */

const DRAFTS_KEY = 'voxly_web_drafts_v1';
function draftsMap() {
  try {
    const j = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}');
    return j && typeof j === 'object' ? j : {};
  } catch {
    return {};
  }
}
function saveDraft(chatId, text) {
  if (!chatId) return;
  const d = draftsMap();
  if (text && text.trim()) d[chatId] = text;
  else delete d[chatId];
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(d));
  } catch {
    /* ignore */
  }
}
function getDraft(chatId) {
  const d = draftsMap();
  return typeof d[chatId] === 'string' ? d[chatId] : '';
}

/* ---------- уведомления и заголовок вкладки ---------- */

let notifyPermissionAsked = false;
function unreadTotal() {
  return state.chats.reduce((s, c) => s + (Number(c.unread) || 0), 0);
}
function updateTitle() {
  if (document.body.classList.contains('in-app') && state.session) {
    const n = unreadTotal();
    const base = state.activeChat ? `Voxly — ${state.activeChat.name || 'Чат'}` : 'Voxly — чаты';
    document.title = (n > 0 ? `(${n > 99 ? '99+' : n}) ` : '') + base;
  }
}
function askNotifyPermission() {
  if (notifyPermissionAsked || !('Notification' in window)) return;
  if (Notification.permission !== 'default') return;
  notifyPermissionAsked = true;
  try {
    Notification.requestPermission().catch(() => {});
  } catch {
    /* ignore */
  }
}
function showNotification(chat, text, senderName) {
  const _wp = getWebPrefs();
  if (!_wp.notifications || _wp.dnd) return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (document.visibilityState === 'visible') return;
  try {
    const n = new Notification(senderName || chat?.name || 'Voxly', {
      body: text || 'Новое сообщение',
      icon: url('/assets/icon.png'),
      tag: 'voxly-' + (chat?.id || 'chat'),
    });
    n.onclick = () => {
      window.focus();
      n.close();
      if (chat?.id) void openChat(chat.id);
    };
  } catch {
    /* ignore */
  }
}

/* ---------- открытие чата ---------- */

async function openChat(chatId, replaceUrl = false) {
  stopPolling();
  stopChatRealtime();
  stopServerPolling();
  let chat = state.chats.find((c) => c.id === chatId) || null;
  const pane = $('#chatPane');
  if (pane) pane.innerHTML = `<div class="chat-empty"><div class="muted">Загружаем чат…</div></div>`;
  state.activeChat = null;
  state.messages = [];
  state.chatMembers = new Map();
  state.chatRole = '';
  state.replyTo = null;
  state.editing = null;
  state.readInfo = null;
  state.peerNfts = [];
  try {
    if (!chat) {
      await reloadChats();
      chat = state.chats.find((c) => c.id === chatId) || null;
      renderChatsList();
    }
    const { data: chatRow, error: chErr } = await sb
      .from('chats')
      .select('id,name,handle,description,owner_id,is_group,is_community,is_channel,only_admins,bg_color,bg_wallpaper')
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
    chat.bgColor = chatRow.bg_color || null;
    chat.bgWallpaper = chatRow.bg_wallpaper || null;

    // Участники (профили) — для имён в группах и заголовка ЛС
    try {
      const { data: members } = await sb
        .from('chat_members')
        .select('profile_id, role, profiles:profile_id(id,name,handle,initials,tone,avatar_url,tier,garland,profile_wallpaper,created_at,msg_count,time_spent_seconds)')
        .eq('chat_id', chatId);
      for (const m of members || []) {
        const pr = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
        if (pr && pr.id) state.chatMembers.set(pr.id, pr);
      }
      const mine = (members || []).find((m) => m.profile_id === state.session.user.id);
      if (mine && mine.role) state.chatRole = mine.role;
    } catch {
      /* не критично */
    }
    if (chat.isChannel && !state.chatRole) {
      try {
        const { data } = await sb.rpc('get_my_channel_role', { p_chat: chatId });
        if (typeof data === 'string') state.chatRole = data;
      } catch {
        /* ignore */
      }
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
        chat.tier = peer.tier || chat.tier || null;
        chat.garland = peer.garland || chat.garland || null;
      }
    }
    state.activeChat = chat;
    state.messages = await fetchMessages(chatId);
    state.seenMsgIds = new Set(state.messages.map((m) => m.id));
    const isDirect = !!chat.participantId && !chat.isGroup && !chat.isCommunity && !chat.isChannel;
    if (isDirect) {
      state.readInfo = await fetchReadInfo(chatId);
      const peerId = chat.participantId || [...state.chatMembers.keys()].find((id) => id !== state.session.user.id);
      if (peerId) {
        try {
          state.peerNfts = await fetchProfileNfts(peerId);
        } catch {
          state.peerNfts = [];
        }
        try {
          const { data: pr } = await sb.from('profiles').select('id,name,handle,initials,tone,avatar_url,verified,online,last_seen,tier,garland,profile_wallpaper,created_at,msg_count,time_spent_seconds').eq('id', peerId).maybeSingle();
          if (pr) {
            state.chatMembers.set(peerId, pr);
            chat.tier = pr.tier || null;
            chat.garland = pr.garland || null;
            chat.avatar_url = pr.avatar_url || null;
            chat.online = !!pr.online;
            chat.lastSeen = pr.last_seen || null;
          }
        } catch {
          /* ignore */
        }
      }
    }
    if (replaceUrl) history.replaceState(null, '', url('/app?chat=' + encodeURIComponent(chatId)));
    renderChatPane();
    applyChatBg();
    renderChatsList();
    document.getElementById('messenger')?.classList.add('chat-open');
    markRead(chatId);
    chat.unread = 0;
    renderChatsList();
    updateTitle();
    scrollMessagesBottom();
    startPolling(chatId);
    subscribeTyping(chatId);
    subscribeChatRealtime(chatId);
    reloadChats()
      .then(() => {
        renderChatsList();
        updateTitle();
      })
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
  if (chat.isChannel) return 'канал';
  if (chat.isGroup || chat.isCommunity) {
    const n = state.chatMembers.size;
    const base = n > 0 ? `${n} участников` : 'группа';
    return chat.handle ? `${base} · @${chat.handle}` : base;
  }
  if (chat.participantId) {
    if (state.peerTypingAt && Date.now() - state.peerTypingAt < 3500 && !getWebPrefs().hideTyping) return 'печатает…';
    const base = '@' + (chat.handle || '');
    if (chat.online) return `${base} · в сети`;
    if (chat.lastSeen) return `${base} · был(а) ${fmtLastSeen(chat.lastSeen)}`;
    return base || 'личный чат';
  }
  if (chat.handle) return '@' + chat.handle;
  return 'личный чат';
}

function fmtLastSeen(iso) {
  const d = new Date(iso);
  if (!iso || isNaN(d.getTime())) return '';
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'только что';
  if (diff < 3600) return `${Math.floor(diff / 60)} мин назад`;
  const hm = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return `сегодня в ${hm}`;
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return `вчера в ${hm}`;
  return `${d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })} в ${hm}`;
}

function updateChatSubtitleLive() {
  const el = document.getElementById('chatSubtitle');
  if (!el || !state.activeChat) return;
  el.textContent = chatSubtitle(state.activeChat);
}

function stopTyping() {
  if (state.typingChannel) {
    try {
      sb.removeChannel(state.typingChannel);
    } catch {
      /* ignore */
    }
    state.typingChannel = null;
  }
  clearTimeout(state.typingExpireTimer);
  state.typingExpireTimer = null;
  state.peerTypingAt = 0;
  state.lastTypingSentAt = 0;
}

function subscribeTyping(chatId) {
  stopTyping();
  const chat = state.activeChat;
  if (!chat || !chat.participantId || chat.isGroup || chat.isCommunity || chat.isChannel) return;
  try {
    const ch = sb.channel('typing:' + chatId);
    ch.on('broadcast', { event: 'typing' }, (msg) => {
      const p = msg?.payload;
      if (!p || p.userId === state.session?.user?.id) return;
      if (!state.activeChat || state.activeChat.id !== chatId) return;
      if (Date.now() - state.peerTypingAt < 600) return;
      state.peerTypingAt = Date.now();
      updateChatSubtitleLive();
      clearTimeout(state.typingExpireTimer);
      state.typingExpireTimer = setTimeout(() => {
        state.peerTypingAt = 0;
        updateChatSubtitleLive();
      }, 3600);
    });
    ch.subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        /* не критично — просто без индикатора */
      }
    });
    state.typingChannel = ch;
  } catch {
    state.typingChannel = null;
  }
}

function publishTyping() {
  const chat = state.activeChat;
  if (!chat || !state.typingChannel || !chat.participantId || chat.isGroup || chat.isCommunity || chat.isChannel) return;
  const now = Date.now();
  if (now - (state.lastTypingSentAt || 0) < 2200) return;
  state.lastTypingSentAt = now;
  const p = state.profile || {};
  try {
    state.typingChannel.send({ type: 'broadcast', event: 'typing', payload: { userId: state.session.user.id, name: p.name || p.handle || '' } });
  } catch {
    /* ignore */
  }
}

function canPostToChat(chat) {
  if (!chat) return false;
  if (!chat.isChannel) return true;
  const uid = state.session?.user?.id;
  if (chat.ownerId && uid && chat.ownerId === uid) return true;
  return state.chatRole === 'admin' || state.chatRole === 'moderator';
}

function chatHeaderAvatarHtml(chat) {
  const nfts = (state.peerNfts || []).slice(0, 4);
  const badges = nfts
    .map(
      (n) =>
        `<button class="avatar-nft-badge" data-peer-nft="${esc(n.id)}" type="button" title="${esc(n.assetName)} #${esc(n.serial)}" style="border-color:${rarityColor(n.rarity)}">${
          n.image || n.animation ? `<img src="${esc(nftAnimUrl(n.animation) || n.image)}" alt="" loading="lazy" />` : ic('sparkles', 12)
        }</button>`,
    )
    .join('');
  const profileId = chat.participantId && !chat.isGroup && !chat.isCommunity && !chat.isChannel ? chat.participantId : '';
  const peer = profileId && state.profile && profileId === state.profile.id ? state.profile : state.chatMembers.get(profileId) || (chat.tier ? chat : null);
  const isSanta = chat && (chat.handle === 'santa' || profileId === '00000000-0000-4000-8000-0000000000f2');
  const santaDecor = isSanta
    ? `<span class="avatar-nft-row">${['🎅', '❄️', '🎄'].map((e) => `<span class="avatar-nft-badge santa-emoji" title="Санта" aria-hidden="true">${e}</span>`).join('')}</span>`
    : '';
  const av = `<span class="avatar-with-nfts">${avatarHtml(peer || chat, 40)}${isSanta ? santaDecor : badges ? `<span class="avatar-nft-row">${badges}</span>` : ''}</span>`;
  return profileId ? `<button class="avatar-btn" data-profile-id="${esc(profileId)}" type="button" title="Открыть профиль">${av}</button>` : av;
}

function replyPreviewText(m) {
  if (!m) return '';
  const d = messageDisplayText(m);
  if (d.text) return d.text.slice(0, 90);
  if (m.attachment_type === 'gift') return 'Подарок';
  if (m.attachment_type === 'unit_transfer') return 'Перевод Units';
  return 'Вложение';
}

function composerBarsHtml() {
  if (state.editing) {
    return `<div class="edit-bar"><span class="edit-bar-label">${ic('pencil', 14)} Редактирование сообщения</span><button class="icon-btn" id="editCancelBtn" type="button" aria-label="Отменить">${ic('x', 13)}</button></div>`;
  }
  if (state.replyTo) {
    return `<div class="reply-bar"><span class="reply-ico">${ic('reply', 14)}</span><span class="reply-text">Ответ на: ${esc(replyPreviewText(state.replyTo))}</span><button class="icon-btn" id="replyCancelBtn" type="button" aria-label="Отменить">${ic('x', 13)}</button></div>`;
  }
  return '';
}

function bindComposerBars() {
  $('#replyCancelBtn')?.addEventListener('click', () => {
    state.replyTo = null;
    updateComposerBars();
  });
  $('#editCancelBtn')?.addEventListener('click', () => {
    state.editing = null;
    const input = $('#messageInput');
    if (input) input.value = '';
    updateComposerBars();
  });
}

function updateComposerBars() {
  const bars = $('#composerBars');
  if (bars) bars.innerHTML = composerBarsHtml();
  bindComposerBars();
  const input = $('#messageInput');
  if (input) {
    if (state.editing) {
      input.value = messageDisplayText(state.editing).text || '';
      input.placeholder = 'Текст сообщения…';
    } else input.placeholder = state.activeChat?.isChannel ? 'Текст поста…' : 'Сообщение…';
    input.focus();
  }
}

function renderChatPane() {
  const pane = $('#chatPane');
  const chat = state.activeChat;
  if (!pane || !chat) return;
  const canWrite = canPostToChat(chat);
  const isChannel = !!chat.isChannel;
  const pinned = state.messages.filter((m) => m.is_pinned && !m.is_deleted);
  const lastPinned = pinned[pinned.length - 1] || null;
  pane.innerHTML = `
    <header class="chat-header">
      <button class="back-btn" id="backBtn" type="button" aria-label="Назад">${ic('arrowLeft', 20)}</button>
      ${chatHeaderAvatarHtml(chat)}
      <div class="chat-title" data-profile-id="${!isChannel && chat.participantId ? esc(chat.participantId) : ''}">
        <div class="chat-title-name">${esc(chat.name || 'Чат')}${chat.starred ? ` <span class="star-mark" title="В избранном">${ic('starFill', 12)}</span>` : ''}</div>
        <div class="chat-title-sub" id="chatSubtitle">${esc(chatSubtitle(chat))}</div>
      </div>
      ${chat.participantId && !isChannel ? `<button class="icon-btn" id="callAudioBtn" type="button" title="Аудиозвонок">${ic('phone', 17)}</button><button class="icon-btn" id="callVideoBtn" type="button" title="Видеозвонок">${ic('video', 17)}</button><button class="icon-btn gold" id="giftBtn" type="button" title="Подарить NFT">${ic('gift', 17)}</button>` : ''}
      <button class="icon-btn" id="chatMenuBtn" type="button" title="Действия чата">${ic('more', 18)}</button>
    </header>
    ${
      lastPinned
        ? `<button class="pinned-banner" id="pinnedBanner" data-jump="${esc(lastPinned.id)}" type="button">${ic('pin', 13)} <span>${esc(replyPreviewText(lastPinned).slice(0, 70))}</span>${pinned.length > 1 ? ` +${pinned.length - 1}` : ''}</button>`
        : ''
    }
    <div class="messages" id="messagesList"></div>
    ${
      canWrite
        ? `<div class="composer-wrap" id="composerWrap">
             <div id="composerBars">${composerBarsHtml()}</div>
             <form class="composer" id="composerForm">
               ${isChannel ? '' : `<label class="composer-attach" title="Прикрепить фото или файл">${ic('paperclip', 18)}<input type="file" id="fileInput" multiple hidden /></label>`}
               <input id="messageInput" class="composer-input" placeholder="${isChannel ? 'Текст поста…' : 'Сообщение…'}" autocomplete="off" maxlength="4000" />
               <button class="btn btn-primary send-btn" type="submit" aria-label="Отправить">${ic('send', 17)}</button>
             </form>
           </div>`
        : `<div class="composer composer-readonly">${isChannel ? 'Публиковать посты могут владелец, администраторы и модераторы канала.' : 'Читать можно здесь.'}</div>`
    }
  `;
  $('#backBtn')?.addEventListener('click', () => {
    stopPolling();
    stopChatRealtime();
    state.activeChat = null;
    state.messages = [];
    state.replyTo = null;
    state.editing = null;
    history.replaceState(null, '', url('/app'));
    renderChatPlaceholder();
    renderChatsList();
    updateTitle();
  });
  $('#callAudioBtn')?.addEventListener('click', () => { if (chat.participantId) window.__vxCall?.start(chat.participantId, false); });
  $('#callVideoBtn')?.addEventListener('click', () => { if (chat.participantId) window.__vxCall?.start(chat.participantId, true); });
  $('#giftBtn')?.addEventListener('click', () => void openGiftShop());
  $('#chatMenuBtn')?.addEventListener('click', openChatMenu);
  $$('[data-profile-id]', pane).forEach((el) => {
    const pid = el.getAttribute('data-profile-id');
    if (!pid) return;
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-peer-nft]')) return;
      e.stopPropagation();
      void openProfileModal(pid);
    });
  });
  const cleanInput = $('#messageInput');
  if (cleanInput) {
    cleanInput.addEventListener('input', () => {
      publishTyping();
      if (state.activeChat) saveDraft(state.activeChat.id, cleanInput.value);
    });
    const draft = getDraft(chat.id);
    if (draft && !state.editing) cleanInput.value = draft;
  }
  $('#pinnedBanner')?.addEventListener('click', () => {
    const id = $('#pinnedBanner')?.getAttribute('data-jump');
    if (id) scrollToMessage(id);
  });
  $$('[data-peer-nft]', pane).forEach((b) =>
    b.addEventListener('click', () => {
      const n = (state.peerNfts || []).find((x) => x.id === b.getAttribute('data-peer-nft'));
      if (n) openNftInfo(n);
    }),
  );
  bindComposerBars();
  renderMessages();
  const form = $('#composerForm');
  if (form) form.addEventListener('submit', onSendMessage);
  const fileInput = $('#fileInput');
  if (fileInput) {
    fileInput.addEventListener('change', () => {
      const files = Array.from(fileInput.files || []);
      fileInput.value = '';
      if (files.length) void sendFiles(files);
    });
  }
  const input = $('#messageInput');
  if (input) {
    input.addEventListener('paste', (e) => {
      const items = Array.from(e.clipboardData?.files || []);
      if (items.length) {
        e.preventDefault();
        void sendFiles(items);
      }
    });
  }
  if (!isChannel) {
    pane.ondragover = (e) => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
        e.preventDefault();
        pane.classList.add('drag-over');
      }
    };
    pane.ondragleave = () => pane.classList.remove('drag-over');
    pane.ondrop = (e) => {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        e.preventDefault();
        pane.classList.remove('drag-over');
        void sendFiles(Array.from(e.dataTransfer.files));
      }
    };
  } else {
    pane.ondragover = null;
    pane.ondragleave = null;
    pane.ondrop = null;
  }
}

function hiddenMessageIds() {
  try {
    return new Set(JSON.parse(localStorage.getItem('voxly_web_hidden_v1') || '[]'));
  } catch {
    return new Set();
  }
}
function hideMessageLocally(id) {
  const set = hiddenMessageIds();
  set.add(id);
  try {
    localStorage.setItem('voxly_web_hidden_v1', JSON.stringify([...set].slice(-500)));
  } catch {
    /* ignore */
  }
}

function messageBodyHtml(m, box) {
  const disp = messageDisplayText(m);
  let content = '';
  if (disp.state === 'ok') content = `<div class="bubble-text">${esc(disp.text)}</div>`;
  else if (disp.state === 'failed') content = `<span class="locked">${ic('lock', 13)} Не удалось расшифровать</span>`;
  else content = `<span class="locked">${ic('lockOpen', 13)} Расшифровываем…</span>`;
  const isSpecial = m.attachment_type === 'gift' || m.attachment_type === 'unit_transfer';
  const att = isSpecial ? '' : attachmentHtml(m.attachment_url || m.media_url, m.attachment_type, m.attachment_name, m.media_url);
  return `${content}${att}`;
}

function reactionsHtml(m) {
  const list = state.reactions?.get(m.id) || [];
  if (!list.length) return '';
  return `<div class="reaction-row">${list
    .map(
      (r) =>
        `<button class="reaction-chip${r.mine ? ' mine' : ''}" data-msg-react="${esc(m.id)}" data-emoji="${esc(r.emoji)}" type="button">${esc(r.emoji)} ${r.count}</button>`,
    )
    .join('')}</div>`;
}

function receiptMarkerHtml(m, canReceipt) {
  if (!m.mine || !canReceipt || !m.created_at) return '';
  if (!m._receiptShown) return '';
  return '';
}

function renderMessages() {
  const box = $('#messagesList');
  if (!box) return;
  const uid = state.session.user.id;
  const chat = state.activeChat;
  if (!chat) return;
  const hidden = hiddenMessageIds();
  const rows = state.messages.filter((m) => !m.is_deleted && !hidden.has(m.id));
  // Авто-эффекты по тексту новых сообщений (конфетти на «с новым годом» и т.п.)
  if (!state.seenMsgIds) state.seenMsgIds = new Set();
  for (const m of rows) {
    if (state.seenMsgIds.has(m.id)) continue;
    const disp = messageDisplayText(m);
    if (disp.state === 'pending') continue;
    state.seenMsgIds.add(m.id);
    if (disp.state === 'ok') {
      const eff = detectMessageEffect(disp.text || '');
      if (eff) setTimeout(() => fireEffect(eff), 60);
    }
  }
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  const prevScrollTop = box.scrollTop;
  const prevScrollHeight = box.scrollHeight;
  if (!rows.length) {
    box.innerHTML = `<div class="empty-hint">Сообщений пока нет — напиши первым.</div>`;
    return;
  }
  const byId = new Map(state.messages.map((m) => [m.id, m]));
  const canReceipt = !!chat.participantId && !chat.isGroup && !chat.isCommunity && !chat.isChannel;
  const peerRead = state.readInfo?.peerLastRead || null;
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
    const authorHtml = showAuthor
      ? `<button class="msg-author" data-profile-id="${esc(m.sender_id)}" type="button">${esc(authorName)}</button>`
      : '';
    const commentsBtn = chat.isChannel
      ? `<button class="post-comments-btn" data-post-comments="${esc(m.id)}" type="button">${ic('message', 13)} Комментарии</button>`
      : '';
    const receiptRead = !!(mine && canReceipt && peerRead && m.created_at && peerRead >= m.created_at);
    const receipt = mine && canReceipt ? `<span class="msg-receipt${receiptRead ? ' read' : ''}" title="${receiptRead ? 'Прочитано' : 'Отправлено'}">${ic(receiptRead ? 'checkCheck' : 'check', 13)}</span>` : '';
    const replySrc = m.reply_to_id ? byId.get(m.reply_to_id) : null;
    const replyHtml = replySrc ? `<button class="reply-quote" data-jump="${esc(replySrc.id)}" type="button">${ic('reply', 12)} ${esc(replyPreviewText(replySrc).slice(0, 80))}</button>` : m.reply_to_id ? `<span class="reply-quote muted">${ic('reply', 12)} сообщение</span>` : '';
    const meta = `<span class="msg-meta"><span class="msg-time">${esc(fmtTime(m.created_at))}${m.is_edited ? ' · изменено' : ''}${m.is_pinned ? ` · ${ic('pin', 11)}` : ''}</span>${receipt}</span>`;
    if (m.attachment_type === 'gift') {
      html += `<div class="msg msg-gift${mine ? ' mine' : ''}" id="msg-${esc(m.id)}" data-msg-id="${esc(m.id)}">
        ${authorHtml}
        ${giftCardHtml(m, mine)}
        <div class="gift-card-meta">${meta}</div>
        ${reactionsHtml(m)}
        ${commentsBtn}
      </div>`;
      continue;
    }
    if (m.attachment_type === 'unit_transfer') {
      const d = messageDisplayText(m);
      html += `<div class="msg${mine ? ' mine' : ''}" id="msg-${esc(m.id)}" data-msg-id="${esc(m.id)}">
        ${authorHtml}
        <div class="bubble unit-bubble">
          <div class="unit-card"><span class="unit-ico">${ic('bolt', 15)}</span><span>${d.state === 'ok' ? esc(d.text || 'Перевод Units') : `<span class="locked">${ic('lockOpen', 13)} Расшифровываем…</span>`}</span></div>
          <div class="bubble-foot">${meta}</div>
        </div>
        ${reactionsHtml(m)}
        ${commentsBtn}
      </div>`;
      continue;
    }
    html += `<div class="msg${mine ? ' mine' : ''}" id="msg-${esc(m.id)}" data-msg-id="${esc(m.id)}">
      ${authorHtml}
      <div class="bubble">
        ${replyHtml}
        ${messageBodyHtml(m, box)}
        <div class="bubble-foot">${meta}</div>
      </div>
      ${reactionsHtml(m)}
      ${commentsBtn}
    </div>`;
  }
  box.innerHTML = html;
  bindMessageEvents(box);
  if (state.highlightId) {
    const hel = document.getElementById('msg-' + state.highlightId);
    if (hel) hel.classList.add('highlight');
  }
  if (nearBottom) scrollMessagesBottom();
  else box.scrollTop = prevScrollTop + (box.scrollHeight - prevScrollHeight);
}

const LONG_PRESS_MS = 480;
let longPressTimer = null;
let longPressFired = false;

function bindMessageEvents(box) {
  $$('[data-jump]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      scrollToMessage(el.getAttribute('data-jump'));
    }),
  );
  $$('[data-msg-react]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      void toggleReaction(el.getAttribute('data-msg-react'), el.getAttribute('data-emoji'));
    }),
  );
  $$('[data-gift-open]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (longPressFired) return;
      const m = state.messages.find((x) => x.id === el.getAttribute('data-gift-open'));
      if (m) openGiftDetail(m);
    }),
  );
  $$('[data-post-comments]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const m = state.messages.find((x) => x.id === el.getAttribute('data-post-comments'));
      if (m) void openCommentsModal(m.id);
    }),
  );
  $$('[data-profile-id]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      void openProfileModal(el.getAttribute('data-profile-id'));
    }),
  );
  $$('.msg[data-msg-id]', box).forEach((el) => {
    const id = el.getAttribute('data-msg-id');
    const find = () => state.messages.find((x) => x.id === id);
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const m = find();
      if (m) openMessageMenu(m);
    });
    let downX = 0;
    let downY = 0;
    let lastDownWasTouch = false;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      downX = e.clientX;
      downY = e.clientY;
      lastDownWasTouch = e.pointerType === 'touch' || e.pointerType === 'pen';
      if (e.pointerType === 'mouse') return;
      longPressFired = false;
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        longPressFired = true;
        el.classList.remove('pressing');
        const m = find();
        if (m) openMessageMenu(m);
      }, LONG_PRESS_MS);
      el.classList.add('pressing');
    });
    const cancel = () => {
      clearTimeout(longPressTimer);
      el.classList.remove('pressing');
      if (longPressFired) setTimeout(() => (longPressFired = false), 350);
    };
    el.addEventListener('pointerup', cancel);
    el.addEventListener('pointercancel', cancel);
    el.addEventListener('pointerleave', cancel);
    el.addEventListener('pointermove', (e) => {
      if (el.classList.contains('pressing') && (Math.abs(e.clientX - downX) > 8 || Math.abs(e.clientY - downY) > 8)) {
        clearTimeout(longPressTimer);
        el.classList.remove('pressing');
      }
    });
    el.addEventListener('click', (e) => {
      if (longPressFired) {
        e.stopPropagation();
        e.preventDefault();
        longPressFired = false;
        lastDownWasTouch = false;
        return;
      }
      if (e.pointerType === 'touch' || lastDownWasTouch) {
        lastDownWasTouch = false;
        return;
      }
      if (e.target.closest && e.target.closest('a, audio, video, button')) return;
      if (!window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        e.stopPropagation();
        const m = find();
        if (m) openMessageMenu(m);
      }
    });
  });
}

function scrollToMessage(id) {
  const el = document.getElementById('msg-' + id);
  if (!el) {
    toast('Сообщение не найдено в загруженной истории');
    return;
  }
  state.highlightId = id;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('highlight');
  setTimeout(() => {
    if (state.highlightId === id) state.highlightId = null;
    el.classList.remove('highlight');
  }, 2400);
}

async function toggleReaction(messageId, emoji) {
  try {
    const { error } = await sb.rpc('toggle_reaction', { p_message: messageId, p_emoji: emoji });
    if (error) throw error;
    state.reactions = await loadReactionMap(state.messages.map((m) => m.id));
    renderMessages();
  } catch (e) {
    toast(e?.message || 'Не удалось поставить реакцию', 'error');
  }
}

const MSG_REACTIONS = ['❤️', '👍', '🔥', '😂', '😮', '😢', '🎉', '👏'];

function openMessageMenu(m) {
  const uid = state.session.user.id;
  const chat = state.activeChat;
  const mine = m.sender_id === uid;
  const disp = messageDisplayText(m);
  const canDelete = mine || (chat && chat.ownerId === uid);
  const wrap = openModal('Действия', `
    <div class="msg-menu-react">${MSG_REACTIONS.map((e) => `<button class="react-pick" data-pick-emoji="${e}" type="button">${e}</button>`).join('')}</div>
    <div class="msg-menu-list">
      <button class="menu-row" data-act="reply" type="button"><span class="menu-ico">${ic('reply', 17)}</span> Ответить</button>
      <button class="menu-row" data-act="forward" type="button"><span class="menu-ico">${ic('forward', 17)}</span> Переслать</button>
      ${disp.state === 'ok' && disp.text ? `<button class="menu-row" data-act="copy" type="button"><span class="menu-ico">${ic('copy', 17)}</span> Копировать</button>` : ''}
      ${mine && disp.state === 'ok' && disp.text ? `<button class="menu-row" data-act="edit" type="button"><span class="menu-ico">${ic('pencil', 17)}</span> Редактировать</button>` : ''}
      ${canDelete ? `<button class="menu-row danger" data-act="delete" type="button"><span class="menu-ico">${ic('trash', 17)}</span> Удалить для всех</button>` : ''}
      <button class="menu-row danger" data-act="hide" type="button"><span class="menu-ico">${ic('eyeOff', 17)}</span> Удалить у себя</button>
      ${chat && !chat.isChannel ? `<button class="menu-row" data-act="pin" type="button"><span class="menu-ico">${ic('pin', 17)}</span> ${m.is_pinned ? 'Открепить' : 'Закрепить'}</button>` : ''}
      ${!mine && chat && chat.participantId && !chat.isChannel ? `<button class="menu-row" data-act="mute" type="button"><span class="menu-ico">${ic('bellOff', 17)}</span> Запретить писать</button>` : ''}
      ${!mine ? `<button class="menu-row" data-act="report" type="button"><span class="menu-ico">${ic('flag', 17)}</span> Пожаловаться</button>` : ''}
    </div>
  `);
  $$('[data-pick-emoji]', wrap).forEach((b) =>
    b.addEventListener('click', async () => {
      const emoji = b.getAttribute('data-pick-emoji');
      closeModal();
      await toggleReaction(m.id, emoji);
    }),
  );
  $$('[data-act]', wrap).forEach((btn) =>
    btn.addEventListener('click', async () => {
      const act = btn.getAttribute('data-act');
      closeModal();
      if (act === 'reply') {
        state.editing = null;
        state.replyTo = m;
        updateComposerBars();
      } else if (act === 'forward') {
        openForwardModal(m);
      } else if (act === 'mute') {
        try {
          const { error } = await sb.rpc('chat_mute_peer', { p_chat: chat.id });
          if (error) throw error;
          toast('Собеседнику запрещено писать в этот чат');
        } catch (e) {
          toast(e?.message || 'Не удалось выполнить', 'error');
        }
      } else if (act === 'copy') {
        const text = disp.text || '';
        try {
          await navigator.clipboard.writeText(text);
          toast('Скопировано');
        } catch {
          toast('Не удалось скопировать', 'error');
        }
      } else if (act === 'edit') {
        state.replyTo = null;
        state.editing = m;
        updateComposerBars();
      } else if (act === 'delete') {
        if (!confirm('Удалить сообщение для всех?')) return;
        try {
          const { error } = await sb.rpc('delete_message', { p_message: m.id });
          if (error) throw error;
          await reloadMessages();
        } catch (e) {
          toast(e?.message || 'Не удалось удалить', 'error');
        }
      } else if (act === 'hide') {
        hideMessageLocally(m.id);
        renderMessages();
      } else if (act === 'pin') {
        try {
          const { error } = await sb.rpc('pin_message', { p_message_id: m.id, p_pinned: !m.is_pinned });
          if (error) throw error;
          await reloadMessages();
          renderChatPane();
          toast(m.is_pinned ? 'Сообщение откреплено' : 'Сообщение закреплено');
        } catch (e) {
          toast(e?.message || 'Не удалось закрепить', 'error');
        }
      } else if (act === 'report') {
        try {
          const { error } = await sb.rpc('report_message', { p_message: m.id, p_reason: 'other', p_comment: null });
          if (error) throw error;
          toast('Жалоба отправлена модераторам');
        } catch (e) {
          toast(e?.message || 'Не удалось отправить жалобу', 'error');
        }
      }
    }),
  );
}

/* ------------------------------------------------------------------ */
/*  Действия чата: меню, поиск, медиа, пересылка, участники, Units     */
/* ------------------------------------------------------------------ */

function openChatMenu() {
  const chat = state.activeChat;
  const uid = state.session.user.id;
  if (!chat) return;
  const isChannel = !!chat.isChannel;
  const isDirect = !!chat.participantId && !chat.isGroup && !chat.isCommunity && !isChannel;
  const isGroup = (chat.isGroup || chat.isCommunity) && !isChannel;
  const isOwner = chat.ownerId === uid;
  const canManage = isOwner || state.chatRole === 'admin';
  const subscribed = !!state.chatRole;
  const items = [];
  items.push({ icon: 'search', label: 'Поиск по сообщениям', act: () => openSearchMessagesModal(chat.id) });
  items.push({ icon: 'image', label: 'Медиа и файлы', act: () => openChatMediaModal() });
  items.push({ icon: 'palette', label: 'Оформление чата', act: () => void openChatAppearanceModal() });
  if (isDirect) {
    items.push({ icon: 'bolt', label: 'Перевести Units', act: () => openUnitsSendModal() });
    items.push({ icon: 'gift', label: 'Подарить NFT', act: () => void openGiftShop() });
    items.push({
      icon: 'bellOff',
      label: 'Запретить писать собеседнику',
      act: async () => {
        try {
          const { error } = await sb.rpc('chat_mute_peer', { p_chat: chat.id });
          if (error) throw error;
          toast('Собеседнику запрещено писать в этот чат');
        } catch (e) {
          toast(e?.message || 'Не удалось выполнить', 'error');
        }
      },
    });
    items.push({
      icon: 'bell',
      label: 'Разрешить писать собеседнику',
      act: async () => {
        try {
          const { error } = await sb.rpc('chat_unmute_peer', { p_chat: chat.id });
          if (error) throw error;
          toast('Собеседник снова может писать');
        } catch (e) {
          toast(e?.message || 'Не удалось выполнить', 'error');
        }
      },
    });
  }
  if (isGroup || isChannel) items.push({ icon: 'users', label: 'Участники', act: () => void openGroupMembersModal() });
  if (isGroup && canManage) items.push({ icon: 'userPlus', label: 'Добавить участника', act: () => openAddMemberModal() });
  if (isChannel) items.push({ icon: 'help', label: canManage ? 'Вопросы подписчиков' : 'Задать анонимный вопрос', act: () => void openChannelQuestionsModal() });
  if (isChannel && !canManage) {
    items.push({
      icon: subscribed ? 'bellOff' : 'bell',
      label: subscribed ? 'Отписаться от канала' : 'Подписаться на канал',
      act: async () => {
        try {
          const rpcName = subscribed ? 'unsubscribe_channel' : 'subscribe_channel';
          const { error } = await sb.rpc(rpcName, { p_chat: chat.id });
          if (error) throw error;
          toast(subscribed ? 'Ты отписался от канала' : 'Ты подписан на канал');
          await reloadChats();
          renderChatsList();
          await openChat(chat.id);
        } catch (e) {
          toast(e?.message || 'Не удалось изменить подписку', 'error');
        }
      },
    });
  }
  items.push({
    icon: chat.starred ? 'starFill' : 'star',
    label: chat.starred ? 'Убрать из избранного' : 'В избранное',
    act: async () => {
      try {
        const { error } = await sb.rpc('toggle_star', { p_kind: 'chat', p_target: chat.id, p_starred: !chat.starred });
        if (error) throw error;
        chat.starred = !chat.starred;
        await reloadChats();
        renderChatsList();
        renderChatPane();
        toast(chat.starred ? 'Чат добавлен в избранное' : 'Чат убран из избранного');
      } catch (e) {
        toast(e?.message || 'Не удалось изменить', 'error');
      }
    },
  });
  if (isGroup) {
    items.push({
      icon: isOwner ? 'trash' : 'leave',
      label: isOwner ? 'Удалить группу' : 'Выйти из группы',
      danger: true,
      act: async () => {
        if (!confirm(isOwner ? 'Удалить группу для всех?' : 'Выйти из группы?')) return;
        try {
          const { error } = await sb.rpc(isOwner ? 'delete_group' : 'leave_group', { p_chat: chat.id });
          if (error) throw error;
          state.activeChat = null;
          stopPolling();
          state.messages = [];
          history.replaceState(null, '', url('/app'));
          renderChatPlaceholder();
          await reloadChats();
          renderChatsList();
          toast(isOwner ? 'Группа удалена' : 'Ты вышел из группы');
        } catch (e) {
          toast(e?.message || 'Не удалось выполнить', 'error');
        }
      },
    });
  }
  const wrap = openModal('Чат', `<div class="msg-menu-list">${items
    .map((it, i) => `<button class="menu-row${it.danger ? ' danger' : ''}" data-chat-act="${i}" type="button"><span class="menu-ico">${ic(it.icon, 17)}</span> ${esc(it.label)}</button>`)
    .join('')}</div>`);
  $$('[data-chat-act]', wrap).forEach((btn) =>
    btn.addEventListener('click', () => {
      const it = items[Number(btn.getAttribute('data-chat-act'))];
      closeModal();
      if (it) it.act();
    }),
  );
}

function openSearchMessagesModal(scopeChatId) {
  const wrap = openModal(
    'Поиск по сообщениям',
    `<div class="sidebar-search" style="padding:0 0 10px"><input id="msgSearchInput" type="search" placeholder="Текст сообщения…" autocomplete="off" /></div>
     <div class="people-results" id="msgSearchResults"><div class="empty-hint">Введи часть текста, чтобы найти сообщения${scopeChatId ? ' в этом чате' : ' во всех чатах'}.</div></div>`,
    { wide: true },
  );
  const input = $('#msgSearchInput', wrap);
  const results = $('#msgSearchResults', wrap);
  let timer = null;
  let seq = 0;
  async function run() {
    const q = input.value.trim();
    if (!q) {
      results.innerHTML = `<div class="empty-hint">Введи часть текста, чтобы найти сообщения.</div>`;
      return;
    }
    const my = ++seq;
    results.innerHTML = `<div class="empty-hint">Ищем…</div>`;
    try {
      const { data, error } = await sb.rpc('search_messages', { p_chat_id: scopeChatId || null, p_query: q });
      if (error) throw error;
      if (my !== seq) return;
      const rows = Array.isArray(data) ? data : [];
      if (!rows.length) {
        results.innerHTML = `<div class="empty-hint">Ничего не найдено.</div>`;
        return;
      }
      results.innerHTML = rows
        .slice(0, 40)
        .map(
          (r) => `<button class="search-result-row" data-res-id="${esc(r.id)}" data-res-chat="${esc(r.chat_id)}" type="button">
            <span class="search-result-text">${esc((r.text || '').slice(0, 160))}</span>
            <span class="search-result-meta">${esc(r.sender_handle ? '@' + r.sender_handle : '')}${r.chat_name ? ' · ' + esc(r.chat_name) : ''}${r.created_at ? ' · ' + esc(String(r.created_at).slice(0, 10)) : ''}</span>
          </button>`,
        )
        .join('');
      $$('[data-res-id]', results).forEach((btn) =>
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-res-id');
          const cid = btn.getAttribute('data-res-chat');
          closeModal();
          state.highlightId = id;
          try {
            if (!state.activeChat || state.activeChat.id !== cid) await openChat(cid, true);
            else await reloadMessages();
            requestAnimationFrame(() => scrollToMessage(id));
            setTimeout(() => {
              state.highlightId = null;
              document.getElementById('msg-' + id)?.classList.remove('highlight');
            }, 2600);
          } catch (e) {
            toast(e?.message || 'Не удалось открыть сообщение', 'error');
          }
        }),
      );
    } catch (e) {
      if (my !== seq) return;
      results.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
    }
  }
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(run, 300);
  });
  setTimeout(() => input.focus(), 30);
}

function isImageAttachment(m) {
  const t = String(m.attachment_type || '');
  if (t.startsWith('image/')) return true;
  const u = String(m.attachment_url || '');
  return /\.(png|jpe?g|gif|webp|bmp|avif)(\?|$)/i.test(u);
}

function openImageLightbox(src) {
  const wrap = openModal('Фото', `<div class="lightbox"><img src="${esc(src)}" alt="" /></div>`, { wide: true });
  wrap.querySelector('.modal').classList.add('modal-lightbox');
}

function openChatMediaModal() {
  const chat = state.activeChat;
  if (!chat) return;
  const msgs = state.messages.filter((m) => !m.is_deleted && m.attachment_type !== 'gift' && (m.attachment_url || m.media_url));
  const photos = msgs.filter((m) => isImageAttachment(m));
  const files = msgs.filter((m) => !isImageAttachment(m));
  const photoHtml = photos.length
    ? `<div class="media-grid">${photos
        .map((m) => {
          const src = resolveMediaUrl(m.attachment_url || m.media_url);
          return `<button class="media-thumb" data-photo-src="${esc(src)}" type="button"><img src="${esc(src)}" alt="" loading="lazy" onerror="this.style.opacity='.3'" /></button>`;
        })
        .join('')}</div>`
    : `<div class="empty-hint">Фото в этом чате пока нет.</div>`;
  const fileHtml = files.length
    ? `<div class="media-files">${files
        .map((m) => `<button class="gift-row media-file" data-file-src="${esc(resolveMediaUrl(m.attachment_url || m.media_url))}" type="button"><span class="media-file-ico">${ic('file', 20)}</span><span class="gift-row-meta"><span class="gift-row-name">${esc(m.attachment_name || 'Файл')}</span></span></button>`)
        .join('')}</div>`
    : '';
  const wrap = openModal(
    'Медиа и файлы',
    `<div class="media-tabs"><span class="media-tab-label">${ic('image', 13)} Фото · ${photos.length}</span></div>${photoHtml}${files.length ? `<div class="media-tabs"><span class="media-tab-label">${ic('file', 13)} Файлы · ${files.length}</span></div>${fileHtml}` : ''}`,
    { wide: true },
  );
  $$('[data-photo-src]', wrap).forEach((b) => b.addEventListener('click', () => openImageLightbox(b.getAttribute('data-photo-src'))));
  $$('[data-file-src]', wrap).forEach((b) =>
    b.addEventListener('click', () => {
      const src = b.getAttribute('data-file-src');
      if (src) window.open(src, '_blank', 'noopener');
    }),
  );
}

function openForwardModal(m) {
  const chat = state.activeChat;
  if (!chat || !state.chats.length) {
    toast('Нет чатов для пересылки');
    return;
  }
  const disp = messageDisplayText(m);
  const text = m.encrypted ? (disp.state === 'ok' ? disp.text : '') : m.text || '';
  const wrap = openModal(
    'Переслать',
    `<div class="muted small" style="margin-bottom:10px">Куда отправить сообщение?</div>
     <div class="people-results" id="forwardList">${state.chats
       .filter((c) => c.id !== chat.id)
       .map(
         (c) => `<button class="gift-row forward-row" data-fwd-chat="${esc(c.id)}" type="button">
           ${avatarHtml(c, 40)}
           <span class="gift-row-meta"><span class="gift-row-name">${esc(c.name || 'Чат')}</span><span class="muted small">${c.isChannel ? 'Канал' : c.isCommunity ? 'Сообщество' : c.isGroup ? 'Группа' : '@' + esc(c.handle || '')}</span></span>
         </button>`,
       )
       .join('') || '<div class="empty-hint">Нет других чатов.</div>'}</div>`,
  );
  $$('[data-fwd-chat]', wrap).forEach((btn) =>
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-fwd-chat');
      const target = state.chats.find((c) => c.id === targetId);
      if (!target) return;
      btn.disabled = true;
      try {
        if (target.isChannel) {
          const { error } = await sb.rpc('send_channel_post', { p_chat: target.id, p_text: text || 'Вложение', p_reply_to: null });
          if (error) throw error;
        } else {
          const row = {
            chat_id: target.id,
            sender_id: state.session.user.id,
            text: text || '',
            is_forwarded: true,
          };
          if (m.attachment_url) {
            row.attachment_url = m.attachment_url;
            row.attachment_name = m.attachment_name || null;
            row.attachment_type = m.attachment_type || null;
          }
          const { error } = await sb.from('messages').insert(row);
          if (error) throw error;
          const stamp = new Date().toISOString();
          sb.from('chats').update({ last_message: text || m.attachment_name || 'Вложение', last_message_at: stamp }).eq('id', target.id).then(
            () => {},
            () => {},
          );
        }
        closeModal();
        toast(`Переслано в «${target.name || 'чат'}»`);
        await reloadChats();
        renderChatsList();
        if (state.activeChat && state.activeChat.id === target.id) await reloadMessages();
      } catch (e) {
        toast(e?.message || 'Не удалось переслать', 'error');
        btn.disabled = false;
      }
    }),
  );
}

async function openUnitsSendModal() {
  const chat = state.activeChat;
  if (!chat || !chat.participantId) return;
  const peer = state.chatMembers.get(chat.participantId) || {};
  try {
    const fresh = await fetchMyProfile(state.session.user.id);
    if (fresh) state.profile = fresh;
  } catch {
    /* ignore */
  }
  const balance = Number(state.profile?.balance || 0);
  const wrap = openModal(
    'Перевести Units',
    `<div class="muted small" style="margin-bottom:10px">Получатель: <b>@${esc(peer.handle || chat.handle || '')}</b> · баланс: <b>${ic('bolt', 12)} ${balance}</b></div>
     <div class="units-presets">${[10, 50, 100, 500].map((v) => `<button class="gift-tab units-preset" data-units="${v}" type="button">${ic('bolt', 12)} ${v}</button>`).join('')}</div>
     <label class="field"><span>Сумма</span><input id="unitsAmount" type="number" min="1" inputmode="numeric" placeholder="Сколько Units" /></label>
     <label class="field"><span>Комментарий (необязательно)</span><input id="unitsText" maxlength="120" placeholder="Например, за кофе" /></label>
     <div class="form-error" id="unitsError" hidden></div>
     <button class="btn btn-primary btn-block" id="unitsSendBtn" type="button">Отправить</button>`,
  );
  const amountInput = $('#unitsAmount', wrap);
  $$('[data-units]', wrap).forEach((b) => b.addEventListener('click', () => (amountInput.value = b.getAttribute('data-units'))));
  const sendBtn = $('#unitsSendBtn', wrap);
  const errBox = $('#unitsError', wrap);
  sendBtn.addEventListener('click', async () => {
    errBox.hidden = true;
    const amount = parseInt(amountInput.value, 10) || 0;
    if (amount <= 0) {
      errBox.textContent = 'Введи сумму больше нуля.';
      errBox.hidden = false;
      return;
    }
    if (amount > balance) {
      errBox.textContent = 'Недостаточно Units на балансе.';
      errBox.hidden = false;
      return;
    }
    sendBtn.disabled = true;
    sendBtn.textContent = 'Отправляем…';
    try {
      const { error } = await sb.rpc('send_units', {
        p_chat_id: chat.id,
        p_recipient_id: chat.participantId,
        p_amount: amount,
        p_text: ($('#unitsText', wrap).value || '').trim(),
      });
      if (error) throw error;
      closeModal();
      toast(`${amount} Units отправлено @${peer.handle || ''}`);
      try {
        state.profile = await fetchMyProfile(state.session.user.id);
      } catch {
        /* ignore */
      }
      renderTopbar();
      await reloadMessages();
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось отправить';
      errBox.hidden = false;
      sendBtn.disabled = false;
      sendBtn.textContent = 'Отправить';
    }
  });
  setTimeout(() => amountInput.focus(), 30);
}

function renderTopbar() {
  const host = document.querySelector('.topbar-app');
  if (!host) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = appTopbarHtml();
  host.replaceWith(tmp.firstElementChild);
  bindLogout();
  window.__vxApps?.ensureBoot();
}

function garlandTileHtml(g, current) {
  const art = GARLAND_ART[g.id];
  const preview = art
    ? `<span class="garland-preview"><img src="${esc(GARLAND_STORAGE + art.file)}" alt="" loading="eager" decoding="async" onerror="this.remove()" /></span>`
    : `<span class="garland-preview ring" style="border-color:${g.color};box-shadow:0 0 8px ${g.color}55"></span>`;
  return `<button class="garland-tile${current === g.id ? ' active' : ''}" data-garland="${esc(g.id)}" type="button" title="${esc(g.hint)}">${preview}<span class="gl-name">${esc(g.name)}</span></button>`;
}

async function openProfileModal(userId) {
  if (!userId) return;
  const wrap = openModal('Профиль', `<div class="empty-hint">Загружаем профиль…</div>`);
  let pr = state.chatMembers.get(userId) || null;
  try {
    const { data } = await sb.from('profiles').select('id,name,handle,initials,tone,avatar_url,bio,verified,online,last_seen,tier,garland,profile_wallpaper,game_status').eq('id', userId).maybeSingle();
    if (data) pr = data;
  } catch {
    /* ignore */
  }
  if (!pr) {
    wrap.querySelector('.modal-body').innerHTML = `<div class="empty-hint">Профиль не найден.</div>`;
    return;
  }
  const isMe = userId === state.session.user.id;
  const isPlus = String(pr.tier || '') === 'unit_plus';
  const bodyEl = wrap.querySelector('.modal-body');

  const applyGarland = async (gid) => {
    try {
      const { error } = await sb.rpc('set_my_garland', { p_garland: gid || '' });
      if (error) throw error;
      pr.garland = gid || null;
      if (state.profile && state.profile.id === userId) { state.profile.garland = gid || null; syncActiveChatGarland(gid || null); }
      toast(gid ? `Гирлянда: ${garlandById(gid)?.name || gid}` : 'Гирлянда убрана');
      renderTopbar();
      renderChatsList();
      await render();
    } catch (e) {
      toast(e?.message || 'Не удалось сохранить гирлянду', 'error');
    }
  };
  const applyWallpaper = async (url) => {
    try {
      const { error } = await sb.rpc('set_profile_wallpaper', { p_url: url || '' });
      if (error) throw error;
      pr.profile_wallpaper = url || null;
      if (state.profile && state.profile.id === userId) state.profile.profile_wallpaper = url || null;
      toast(url ? 'Обои профиля обновлены' : 'Обои профиля убраны');
      await render();
    } catch (e) {
      toast(e?.message || 'Не удалось сохранить обои', 'error');
    }
  };

  const render = async () => {
    let nfts = [];
    try {
      nfts = await fetchProfileNfts(userId);
    } catch {
      nfts = [];
    }
    const wallpaper = pr.profile_wallpaper || '';
    const wallpaperUrl = wallpaper ? resolveMediaUrl(wallpaper) || wallpaper : '';
    bodyEl.innerHTML = `<div class="profile-modal${wallpaperUrl ? ' has-wallpaper' : ''}">
      ${wallpaperUrl ? `<div class="profile-modal-wall"><img src="${esc(wallpaperUrl)}" alt="" /></div>` : ''}
      <div class="profile-modal-head">
        ${avatarHtml(pr, 108, true)}
        <div class="profile-modal-name">${esc(pr.name || '@' + (pr.handle || ''))}${pr.verified ? `<span class="verified" title="Подтверждён">${ic('check', 12)}</span>` : ''}${isPlus ? ' <span class="plus-pill">Unit Plus</span>' : ''}</div>
        <div class="handle">@${esc(pr.handle || '')}</div>
        ${pr.online ? '<div class="status"><span class="online-dot"></span> в сети</div>' : pr.last_seen ? `<div class="status">был(а) ${esc(fmtLastSeen(pr.last_seen))}</div>` : ''}
        ${pr.game_status && pr.game_status.game ? `<div class="status" style="margin-top:4px">🎮 Играет в ${esc(pr.game_status.game)}</div>` : ''}
${pr.bio ? `<p class="bio">${esc(pr.bio)}</p>` : ''}
      </div>
      ${profileNftsHtml(nfts, isPlus)}
      ${
        isMe && isPlus
          ? `<div class="plus-panel">
              <div class="plus-panel-title">Гирлянда вокруг аватара</div>
              <div class="garland-grid">
                <button class="garland-tile${!pr.garland ? ' active' : ''}" data-garland="" type="button"><span class="garland-preview">—</span><span class="gl-name">Без гирлянды</span></button>
                ${GARLANDS.map((g) => garlandTileHtml(g, pr.garland)).join('')}
              </div>
            </div>
            <div class="plus-panel">
              <div class="plus-panel-title">Обои профиля</div>
              <div class="wallpaper-grid">
                <button class="wp-tile mini${!wallpaper ? ' active' : ''}" data-profile-wall="" type="button"><span style="display:grid;place-items:center;height:64px;font-size:11px;color:var(--muted)">Без обоев</span><span>Без обоев</span></button>
                ${PROFILE_WALLPAPERS.map((wp) => `<button class="wp-tile mini${wallpaper === wp.url ? ' active' : ''}" data-profile-wall="${esc(wp.url)}" type="button"><img src="${esc(wp.url)}" alt="" loading="eager" decoding="async" onerror="this.closest('.wp-tile').classList.add('wp-broken')" /><span>${esc(wp.name)}</span></button>`).join('')}
              </div>
            </div>`
          : ''
      }
      ${
        isMe
          ? ''
          : `<div class="card-actions"><button class="btn btn-primary btn-block" id="profileWriteBtn" type="button">Написать</button></div>`
      }
    </div>`;
    bindProfileNftStrip(nfts);
    $$('[data-garland]', bodyEl).forEach((btn) => btn.addEventListener('click', () => void applyGarland(btn.getAttribute('data-garland'))));
    $$('[data-profile-wall]', bodyEl).forEach((btn) => btn.addEventListener('click', () => void applyWallpaper(btn.getAttribute('data-profile-wall'))));
    $('#profileWriteBtn', wrap)?.addEventListener('click', async () => {
      const btn = $('#profileWriteBtn', wrap);
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Открываем чат…';
      }
      try {
        const { data: chatId, error } = await sb.rpc('create_direct_chat', { p_peer: userId });
        if (error || !chatId) throw error || new Error('Не удалось открыть чат');
        closeModal();
        await reloadChats();
        renderChatsList();
        await openChat(chatId, true);
      } catch (e) {
        toast(e?.message || 'Не удалось открыть чат', 'error');
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Написать';
        }
      }
    });
  };

  await render();
}

async function openGroupMembersModal() {
  const chat = state.activeChat;
  if (!chat) return;
  const wrap = openModal('Участники', `<div class="people-results" id="groupMembersList"><div class="empty-hint">Загружаем участников…</div></div>`);
  const list = $('#groupMembersList', wrap);
  try {
    const { data: members, error } = await sb
      .from('chat_members')
      .select('profile_id, role, profiles:profile_id(id,name,handle,initials,tone,avatar_url,tier,garland,verified,online,created_at,msg_count,time_spent_seconds)')
      .eq('chat_id', chat.id);
    if (error) throw error;
    const rows = members || [];
    if (!rows.length) {
      list.innerHTML = `<div class="empty-hint">Участников нет.</div>`;
      return;
    }
    rows.sort((a, b) => {
      const rank = (r) => (r === 'owner' ? 0 : r === 'admin' ? 1 : r === 'moderator' ? 2 : 3);
      return rank(a.role) - rank(b.role);
    });
    list.innerHTML = rows
      .map((m) => {
        const pr = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
        const p = pr || { id: m.profile_id, name: 'Участник' };
        if (p.id) state.chatMembers.set(p.id, p);
        const role = m.role || 'member';
        const roleLabel = role === 'owner' ? 'владелец' : role === 'admin' ? 'админ' : role === 'moderator' ? 'модер' : '';
        return `<div class="person-row" data-profile-id="${esc(p.id)}">
          ${avatarHtml(p, 40)}
          <div class="person-meta">
            <div class="person-name">${esc(p.name || '@' + (p.handle || ''))}${p.verified ? `<span class="verified" title="Подтверждён">${ic('check', 12)}</span>` : ''}${String(p.tier || '') === 'unit_plus' ? ' <span class="plus-pill">Plus</span>' : ''}</div>
            <div class="person-handle">${p.handle ? '@' + esc(p.handle) : ''}${p.online ? ' · в сети' : ''}</div>
          </div>
          ${roleLabel ? `<span class="role-badge${role === 'owner' ? ' owner' : ''}">${roleLabel}</span>` : ''}
        </div>`;
      })
      .join('');
    $$('[data-profile-id]', list).forEach((el) =>
      el.addEventListener('click', () => {
        const pid = el.getAttribute('data-profile-id');
        if (pid && pid !== state.session.user.id) openProfileModal(pid);
      }),
    );
  } catch (e) {
    list.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
  }
}

function openAddMemberModal() {
  const chat = state.activeChat;
  if (!chat) return;
  const wrap = openModal(
    'Добавить участника',
    `<div class="sidebar-search" style="padding:0 0 10px"><input id="addMemberSearch" type="search" placeholder="Имя или @юзернейм" autocomplete="off" /></div>
     <div class="people-results" id="addMemberResults"><div class="empty-hint">Найди человека, чтобы добавить его в «${esc(chat.name || 'группу')}».</div></div>`,
  );
  const input = $('#addMemberSearch', wrap);
  const results = $('#addMemberResults', wrap);
  let timer = null;
  let seq = 0;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      if (!q) {
        results.innerHTML = `<div class="empty-hint">Найди человека, чтобы добавить его в группу.</div>`;
        return;
      }
      const my = ++seq;
      results.innerHTML = `<div class="empty-hint">Ищем…</div>`;
      try {
        const found = (await searchProfiles(q)).filter((p) => p.id !== state.session.user.id && !state.chatMembers.has(p.id));
        if (my !== seq) return;
        if (!found.length) {
          results.innerHTML = `<div class="empty-hint">Никого не нашли (или они уже в группе).</div>`;
          return;
        }
        results.innerHTML = found
          .map(
            (p) => `<div class="person-row">
              ${avatarHtml(p, 40)}
              <div class="person-meta"><div class="person-name">${esc(p.name || '@' + (p.handle || ''))}</div><div class="person-handle">${p.handle ? '@' + esc(p.handle) : ''}</div></div>
              <button class="btn btn-secondary btn-sm" data-add-member="${esc(p.id)}" type="button">Добавить</button>
            </div>`,
          )
          .join('');
        $$('[data-add-member]', results).forEach((btn) =>
          btn.addEventListener('click', async () => {
            btn.disabled = true;
            btn.textContent = '…';
            try {
              const { error } = await sb.rpc('add_group_member', { p_chat: chat.id, p_user: btn.getAttribute('data-add-member') });
              if (error) throw error;
              const p = found.find((x) => x.id === btn.getAttribute('data-add-member'));
              if (p) state.chatMembers.set(p.id, p);
              btn.textContent = 'Добавлен';
              toast(`Участник добавлен в «${chat.name || 'группу'}»`);
              updateChatSubtitleLive();
            } catch (e) {
              toast(e?.message || 'Не удалось добавить', 'error');
              btn.disabled = false;
              btn.textContent = 'Добавить';
            }
          }),
        );
      } catch (e) {
        if (my !== seq) return;
        results.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
      }
    }, 280);
  });
  setTimeout(() => input.focus(), 30);
}

async function openChannelQuestionsModal() {
  const chat = state.activeChat;
  if (!chat || !chat.isChannel) return;
  const isAdmin = canPostToChat(chat);
  const wrap = openModal(isAdmin ? 'Вопросы подписчиков' : 'Анонимный вопрос', `<div id="questionsBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true });
  const body = $('#questionsBody', wrap);
  async function load() {
    body.innerHTML = `<div class="empty-hint">Загружаем…</div>`;
    try {
      const { data, error } = await sb.rpc('list_channel_questions', { p_chat: chat.id });
      if (error) throw error;
      const list = Array.isArray(data) ? data : [];
      let html = '';
      if (!isAdmin) {
        html += `<p class="muted small">Вопрос анонимный — автор канала увидит его, а остальные подписчики нет.</p>
          <label class="field"><textarea id="askQuestionText" class="input-area" rows="3" maxlength="500" placeholder="Напиши свой вопрос…"></textarea></label>
          <button class="btn btn-primary btn-block" id="askQuestionBtn" type="button" style="margin-bottom:14px">Задать вопрос</button>`;
      }
      if (!list.length) html += `<div class="empty-hint">${isAdmin ? 'Вопросов пока нет.' : ''}</div>`;
      else {
        html += list
          .map((q) => {
            const answered = !!q.answer;
            return `<div class="question-card${answered ? ' answered' : ''}">
              <div class="question-q">${ic('help', 15)} ${esc(q.question || '')}</div>
              <div class="muted small">${esc(fmtTime(q.created_at))}</div>
              ${
                answered
                  ? `<div class="question-a"><b>Ответ${q.answered_by_name ? ' · ' + esc(q.answered_by_name) : ''}:</b> ${esc(q.answer)}</div>`
                  : isAdmin
                    ? `<div class="question-answer-box"><textarea class="input-area" rows="2" maxlength="1000" placeholder="Твой ответ…" data-answer-input="${esc(q.id)}"></textarea><button class="btn btn-secondary btn-sm" data-answer-btn="${esc(q.id)}" type="button">Ответить</button></div>`
                    : `<div class="muted small">Ожидает ответа</div>`
              }
            </div>`;
          })
          .join('');
      }
      body.innerHTML = html;
      $('#askQuestionBtn', body)?.addEventListener('click', async () => {
        const el = $('#askQuestionText', body);
        const text = (el?.value || '').trim();
        if (!text) {
          toast('Напиши вопрос');
          return;
        }
        try {
          const { error } = await sb.rpc('ask_channel_question', { p_chat: chat.id, p_text: text });
          if (error) throw error;
          toast('Вопрос отправлен анонимно');
          await load();
        } catch (e) {
          toast(e?.message || 'Не удалось задать вопрос', 'error');
        }
      });
      $$('[data-answer-btn]', body).forEach((btn) =>
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-answer-btn');
          const ta = body.querySelector(`[data-answer-input="${id}"]`);
          const text = (ta?.value || '').trim();
          if (!text) {
            toast('Введи ответ');
            return;
          }
          btn.disabled = true;
          try {
            const { error } = await sb.rpc('answer_channel_question', { p_id: id, p_answer: text });
            if (error) throw error;
            toast('Ответ опубликован');
            await load();
          } catch (e) {
            toast(e?.message || 'Не удалось ответить', 'error');
            btn.disabled = false;
          }
        }),
      );
    } catch (e) {
      body.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
    }
  }
  await load();
}

async function openCommentsModal(postId) {
  const chat = state.activeChat;
  if (!chat) return;
  const wrap = openModal('Комментарии', `<div class="people-results" id="commentsList"><div class="empty-hint">Загружаем комментарии…</div></div>
    <form class="composer comment-composer" id="commentForm"><input class="composer-input" id="commentInput" placeholder="Комментарий…" maxlength="1000" autocomplete="off" /><button class="btn btn-primary send-btn" type="submit" aria-label="Отправить">${ic('send', 17)}</button></form>`, { wide: true });
  const list = $('#commentsList', wrap);
  async function load() {
    try {
      const { data, error } = await sb.rpc('fetch_channel_comments', { p_post: postId });
      if (error) throw error;
      const rows = Array.isArray(data) ? data : [];
      if (!rows.length) {
        list.innerHTML = `<div class="empty-hint">Комментариев пока нет — напиши первым.</div>`;
        return;
      }
      list.innerHTML = rows
        .map((r) => {
          const uid = state.session.user.id;
          const mine = r.sender_id === uid;
          const author = r.sender_name || (r.sender_handle ? '@' + r.sender_handle : '') || (mine ? 'Вы' : 'Подписчик');
          return `<div class="comment-row${mine ? ' mine' : ''}">
            <div class="comment-meta">${esc(author)} · ${esc(fmtTime(r.created_at))}</div>
            <div class="comment-text">${esc(r.text || '')}</div>
          </div>`;
        })
        .join('');
      list.scrollTop = list.scrollHeight;
    } catch (e) {
      list.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
    }
  }
  $('#commentForm', wrap)?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = $('#commentInput', wrap);
    const text = (input?.value || '').trim();
    if (!text) return;
    try {
      const { error } = await sb.rpc('send_channel_comment', { p_post: postId, p_text: text });
      if (error) throw error;
      input.value = '';
      await load();
    } catch (err) {
      toast(err?.message || 'Не удалось отправить комментарий', 'error');
    }
  });
  await load();
  setTimeout(() => $('#commentInput', wrap)?.focus(), 30);
}

async function reloadMessages() {
  const chat = state.activeChat;
  if (!chat) return;
  const rows = await fetchMessages(chat.id);
  state.messages = rows;
  renderMessages();
  scrollMessagesBottom();
}

/* ---------- Новогодний Санта (как в мобильном Voxly) ---------- */

function isSantaChat(chat) {
  if (!chat || chat.isGroup || chat.isCommunity || chat.isChannel) return false;
  const myId = state.session?.user?.id;
  const peer = chat.participantId || [...state.chatMembers.keys()].find((id) => id !== myId);
  return peer === SANTA_PROFILE_ID || String(chat.handle || '').toLowerCase() === SANTA_HANDLE;
}

let santaBusy = false;
async function replyAsSanta(outgoing) {
  if (santaBusy) return;
  const chat = state.activeChat;
  if (!chat || !state.session) return;
  santaBusy = true;
  try {
    const { data: stData } = await sb.rpc('santa_state');
    const st = stData || {};
    let botId = st.bot_id || '';
    if (!botId) {
      try {
        const { data: bp } = await sb.rpc('bot_page', { p_handle: SANTA_HANDLE });
        botId = bp?.id || '';
      } catch {
        /* ignore */
      }
    }
    if (!botId) return;
    const uid = state.session.user.id;
    const history = [];
    for (const m of state.messages) {
      const d = messageDisplayText(m);
      if (d.state !== 'ok') continue;
      const t = String(d.text || '').trim();
      if (!t || m.attachment_type === 'sticker') continue;
      history.push({ role: m.sender_id === uid ? 'user' : 'assistant', content: t.slice(0, 800) });
    }
    while (history.length && history[history.length - 1].role === 'user' && history[history.length - 1].content === String(outgoing).trim()) history.pop();
    const say = async (t) => {
      try {
        await sb.rpc('bot_say', { p_chat: chat.id, p_bot: botId, p_text: t });
      } catch {
        /* ответ бота не критичен */
      }
    };
    let reply = null;
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/voxly-santa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({ text: outgoing, history: history.slice(-12), gotGift: st.got_gift === true }),
      });
      reply = await res.json();
    } catch {
      return;
    }
    if (!reply || !reply.ok || !reply.text) return;
    await say(reply.text);
    if (reply.gift && st.got_gift !== true && !reply.asleep) {
      try {
        const { data: claim } = await sb.rpc('santa_claim_gift');
        if (claim && claim.ok) {
          await say(`🎁 Твой подарок: «${claim.asset_name}» #${claim.serial} — уже в профиле! А ещё +${claim.units} ⚡ юнитов на балансе. С Новым годом! 🎄`);
          fireConfetti();
          try {
            const fresh = await fetchMyProfile(uid);
            if (fresh) state.profile = fresh;
            renderTopbar();
          } catch {
            /* ignore */
          }
        } else if (claim && claim.error === 'sold_out') {
          await say('Ой, все подарки из новогодней коллекции уже разобрали! Но стишок всё равно чудесный 🎄');
        }
      } catch {
        /* подарок не критичен для ответа */
      }
    }
    if (state.activeChat && state.activeChat.id === chat.id) await refreshActiveChat();
  } catch {
    /* Санта недоступен — сообщение пользователя уже отправлено */
  } finally {
    santaBusy = false;
  }
}

async function sendFiles(files) {
  const chat = state.activeChat;
  if (!chat || !files?.length || state.sendingFiles) return;
  state.sendingFiles = true;
  toast(files.length > 1 ? `Отправляем файлы (${files.length})…` : 'Загружаем файл…');
  try {
    for (const f of files) {
      await uploadChatFile(chat.id, f);
    }
    await reloadMessages();
  } catch (e) {
    toast(e?.message || 'Не удалось отправить файл', 'error');
  } finally {
    state.sendingFiles = false;
  }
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
    if (state.editing) {
      const target = state.editing;
      const { error } = await sb.rpc('edit_message', { p_message_id: target.id, p_new_content: text });
      if (error) throw error;
      state.editing = null;
      updateComposerBars();
      await reloadMessages();
      return;
    }
    if (chat.isChannel) {
      const { error } = await sb.rpc('send_channel_post', { p_chat: chat.id, p_text: text, p_reply_to: state.replyTo?.id || null });
      if (error) throw error;
    } else {
      const extra = {};
      if (state.replyTo) extra.reply_to_id = state.replyTo.id;
      await sendMessage(chat.id, text, extra);
    }
    state.replyTo = null;
    updateComposerBars();
    input.value = '';
    saveDraft(chat.id, '');
    const rows = await fetchMessages(chat.id);
    state.messages = rows;
    const isDirect = !!chat.participantId && !chat.isGroup && !chat.isCommunity && !chat.isChannel;
    if (isDirect) state.readInfo = await fetchReadInfo(chat.id);
    renderMessages();
    scrollMessagesBottom();
    const c = state.chats.find((x) => x.id === chat.id);
    if (c) {
      c.lastMessage = text;
      c.lastMessageAt = new Date().toISOString();
      renderChatsList();
    }
    if (isSantaChat(chat)) void replyAsSanta(text);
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
    if (document.hidden) return;
    if (!state.activeChat || state.activeChat.id !== chatId) return;
    try {
      const rows = await fetchMessages(chatId);
      const prev = state.messages;
      const lastA = prev[prev.length - 1];
      const lastB = rows[rows.length - 1];
      const sig = (r) => `${r?.id || ''}:${r?.is_deleted ? '1' : '0'}:${r?.is_edited ? '1' : '0'}:${r?.is_pinned ? '1' : '0'}:${messageDisplayText(r).state}:${messageDisplayText(r).text || ''}`;
      const reactionsSig = (map, list) => JSON.stringify(list.map((m) => (map.get(m.id) || []).map((r) => `${r.emoji}${r.count}${r.mine ? '1' : '0'}`).join(',')));
      const sameRows = rows.length === prev.length && sig(lastA) === sig(lastB);
      const sameReacts = reactionsSig(state.reactions, rows) === reactionsSig(state.reactions, prev);
      const chat = state.activeChat;
      const isDirect = !!chat.participantId && !chat.isGroup && !chat.isCommunity && !chat.isChannel;
      let info = state.readInfo;
      if (isDirect) {
        info = await fetchReadInfo(chatId);
      }
      const sameRead = JSON.stringify(info) === JSON.stringify(state.readInfo);
      if (sameRows && sameReacts && sameRead) return;
      const pinnedChanged = rows.filter((m) => m.is_pinned).length !== prev.filter((m) => m.is_pinned).length;
      state.messages = rows;
      state.readInfo = info;
      if (sameRows && sameReacts) {
        renderMessages();
        return;
      }
      if (pinnedChanged) renderChatPane();
      else renderMessages();
      markRead(chatId);
    } catch {
      /* сеть моргнула — попробуем на следующем тике */
    }
  }, 3000);
}

function startChatsRefresh() {
  stopChatsRefresh();
  state.chatsTimer = setInterval(async () => {
    if (!state.session || document.hidden) return;
    await reloadChats();
    if (state.sidebarTab !== 'servers' || !state.server) renderChatsList();
    updateTitle();
  }, 25000);
  subscribeChatsRealtime();
}

/* ---------- Realtime: мгновенные обновления ---------- */

function stopChatRealtime() {
  clearTimeout(state.rtRefreshTimer);
  state.rtRefreshTimer = null;
  if (state.chatRealtime) {
    try {
      sb.removeChannel(state.chatRealtime);
    } catch {
      /* ignore */
    }
    state.chatRealtime = null;
  }
}

function stopChatsRealtime() {
  clearTimeout(state.chatsRefreshTimer);
  state.chatsRefreshTimer = null;
  if (state.chatsRealtime) {
    try {
      sb.removeChannel(state.chatsRealtime);
    } catch {
      /* ignore */
    }
    state.chatsRealtime = null;
  }
}

function scheduleMessagesRefresh(delay = 120) {
  clearTimeout(state.rtRefreshTimer);
  state.rtRefreshTimer = setTimeout(() => {
    state.rtRefreshTimer = null;
    void refreshActiveChat();
  }, delay);
}

async function refreshActiveChat() {
  const chat = state.activeChat;
  if (!chat || !state.session) return;
  try {
    const rows = await fetchMessages(chat.id);
    if (!state.activeChat || state.activeChat.id !== chat.id) return;
    const prev = state.messages;
    const lastA = prev[prev.length - 1];
    const lastB = rows[rows.length - 1];
    const sig = (r) => `${r?.id || ''}:${r?.is_deleted ? '1' : '0'}:${r?.is_edited ? '1' : '0'}:${r?.is_pinned ? '1' : '0'}:${messageDisplayText(r).state}:${messageDisplayText(r).text || ''}`;
    const sameRows = rows.length === prev.length && sig(lastA) === sig(lastB);
    if (sameRows) return;
    const pinnedChanged = rows.filter((m) => m.is_pinned).length !== prev.filter((m) => m.is_pinned).length;
    state.messages = rows;
    if (pinnedChanged) {
      renderChatPane();
      applyChatBg();
    } else {
      renderMessages();
    }
    markRead(chat.id);
  } catch {
    /* сеть моргнула — следующий тик таймера подтянет */
  }
}

function subscribeChatRealtime(chatId) {
  stopChatRealtime();
  if (!state.session || typeof sb.channel !== 'function' || typeof sb.removeChannel !== 'function') return;
  try {
    const ch = sb.channel('voxly-web-msgs-' + chatId);
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'messages', filter: 'chat_id=eq.' + chatId }, () => scheduleMessagesRefresh());
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'reactions' }, () => scheduleMessagesRefresh());
    ch.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'chats', filter: 'id=eq.' + chatId }, () => {
      void reloadChatBg(chatId);
    });
    ch.subscribe();
    state.chatRealtime = ch;
  } catch {
    /* Realtime недоступен — остаётся опрос */
  }
}

function scheduleChatsReload(delay = 400) {
  clearTimeout(state.chatsRefreshTimer);
  state.chatsRefreshTimer = setTimeout(async () => {
    state.chatsRefreshTimer = null;
    if (!state.session) return;
    const uid = state.session.user.id;
    const activeBefore = state.activeChat ? state.activeChat.id : null;
    const prevCount = state.chats.length;
    try {
      await reloadChats();
    } catch {
      return;
    }
    if (state.activeChat && state.activeChat.id === activeBefore) {
      state.activeChat.unread = 0;
    }
    if (state.sidebarTab !== 'servers' || !state.server) renderChatsList();
    updateTitle();
    if (state.session && state.session.user.id === uid && prevCount !== state.chats.length && state.activeChat === null) {
      /* новый чат появился на сервере — просто обновили список */
    }
  }, delay);
}

let lastInboxNotifyAt = 0;
function subscribeChatsRealtime() {
  stopChatsRealtime();
  const uid = state.session && state.session.user.id;
  if (!uid || typeof sb.channel !== 'function' || typeof sb.removeChannel !== 'function') return;
  try {
    const ch = sb.channel('voxly-web-chats-' + uid);
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, (payload) => {
      const row = payload && payload.new ? payload.new : null;
      if (!row || !row.id) {
        scheduleChatsReload();
        return;
      }
      if (row.sender_id === uid) {
        scheduleChatsReload(200);
        return;
      }
      if (row.chat_id && state.chats.length && !state.chats.some((c) => c.id === row.chat_id)) return;
      const active = state.activeChat;
      const chat = state.chats.find((c) => c.id === row.chat_id) || null;
      if (active && active.id === row.chat_id) {
        scheduleMessagesRefresh();
        scheduleChatsReload(500);
      } else {
        const now = Date.now();
        if (chat && now - lastInboxNotifyAt > 1500) {
          lastInboxNotifyAt = now;
          let preview = '';
          try {
            preview = (messageDisplayText(row).text || '').slice(0, 140);
          } catch {
            preview = '';
          }
          const sender = (state.chatMembers.get(row.sender_id) || {}).name || row.sender_name || chat.name || 'Voxly';
          showNotification(chat, preview || 'Новое сообщение', sender);
        }
        scheduleChatsReload(350);
      }
    });
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'chats' }, () => scheduleChatsReload(250));
    ch.on('postgres_changes', { event: '*', schema: 'public', table: 'chat_members' }, () => scheduleChatsReload(400));
    ch.subscribe();
    state.chatsRealtime = ch;
  } catch {
    /* Realtime недоступен — остаётся опрос */
  }
}

/* ------------------------------------------------------------------ */
/*  Серверы: просмотр, ветки, сообщения                                */
/* ------------------------------------------------------------------ */

async function openServer(serverId, channelId = null) {
  stopPolling();
  stopServerPolling();
  state.activeChat = null;
  state.messages = [];
  state.chatRole = '';
  state.serverChannel = null;
  state.serverMessages = [];
  state.sidebarTab = 'servers';
  state.searchQuery = '';
  const pane = $('#chatPane');
  if (pane) pane.innerHTML = `<div class="chat-empty"><div class="muted">Загружаем сервер…</div></div>`;
  try {
    const [details, channels] = await Promise.all([fetchServerDetails(serverId), fetchServerChannels(serverId)]);
    if (!details) throw new Error('Сервер не найден');
    state.server = details;
    state.serverChannels = channels;
    history.replaceState(null, '', url('/app?server=' + encodeURIComponent(serverId)));
    renderSidebar();
    document.getElementById('messenger')?.classList.add('chat-open');
    const target =
      (channelId && channels.find((c) => c.id === channelId)) ||
      channels.find((c) => c.kind === 'text' && c.special !== 'rules') ||
      channels.find((c) => c.kind === 'text') ||
      channels[0];
    if (target) await openServerChannel(target.id, true);
    else renderServerPaneEmpty();
  } catch (e) {
    toast(e?.message || 'Не удалось открыть сервер', 'error');
    state.server = null;
    renderSidebar();
    if (pane) {
      pane.innerHTML = `<div class="chat-empty">
        <h3>Сервер недоступен</h3>
        <p class="muted">${esc(e?.message || 'Не удалось открыть сервер')}</p>
        <button class="btn btn-ghost" id="srvBackListBtn" type="button">К списку серверов</button>
      </div>`;
      $('#srvBackListBtn')?.addEventListener('click', () => {
        history.replaceState(null, '', url('/app'));
        renderChatPlaceholder();
        renderSidebar();
      });
    }
  }
}

function closeServer() {
  stopServerPolling();
  state.server = null;
  state.serverChannels = [];
  state.serverChannel = null;
  state.serverMessages = [];
  state.searchQuery = '';
  history.replaceState(null, '', url('/app'));
  renderSidebar();
  renderChatPlaceholder();
}

async function openServerChannel(channelId, noHistory = false) {
  const srv = state.server;
  if (!srv) return;
  const ch = state.serverChannels.find((c) => c.id === channelId);
  if (!ch) return;
  stopServerPolling();
  state.serverChannel = ch;
  state.serverMessages = [];
  const pane = $('#chatPane');
  if (pane) pane.innerHTML = `<div class="chat-empty"><div class="muted">Загружаем ветку…</div></div>`;
  try {
    if (ch.kind === 'text') state.serverMessages = await fetchServerMessages(ch.id);
    if (!noHistory) history.replaceState(null, '', url('/app?server=' + encodeURIComponent(srv.id) + '&channel=' + encodeURIComponent(ch.id)));
    renderServerPane();
    renderServerChannelsList();
    document.getElementById('messenger')?.classList.add('chat-open');
    if (ch.kind === 'text') {
      scrollMessagesBottom();
      startServerPolling(ch.id);
    }
  } catch (e) {
    if (pane) {
      pane.innerHTML = `<div class="chat-empty">
        <h3>Ветка недоступна</h3>
        <p class="muted">${esc(e?.message || 'Не удалось загрузить ветку')}</p>
      </div>`;
    }
  }
}

function serverInitials(s) {
  const words = String(s?.name || 'S').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(s?.name || 'S').slice(0, 2).toUpperCase();
}

function renderServerPaneEmpty() {
  const pane = $('#chatPane');
  if (!pane || !state.server) return;
  pane.innerHTML = `<div class="chat-empty"><div class="chat-empty-ico">${ic('home', 40)}</div><h3>${esc(state.server.name)}</h3><p class="muted">На сервере пока нет веток. Создай первую ветку в списке слева.</p></div>`;
}

function serverPermissions() {
  const srv = state.server;
  const perms = Array.isArray(srv?.my_permissions) ? srv.my_permissions : [];
  const role = srv?.my_role || 'member';
  return {
    isOwner: role === 'owner',
    isAdmin: role === 'owner' || role === 'admin',
    canManageServer: perms.includes('manage_server') || role === 'owner' || role === 'admin',
    canManageChannels: perms.includes('manage_channels') || role === 'owner' || role === 'admin',
    canManageMembers: perms.includes('manage_members') || perms.includes('manage_roles') || role === 'owner' || role === 'admin',
    canBypassRestricted: perms.includes('bypass_restricted') || role === 'owner' || role === 'admin',
  };
}

function renderServerPane() {
  const pane = $('#chatPane');
  const srv = state.server;
  const ch = state.serverChannel;
  if (!pane || !srv || !ch) return;
  const p = serverPermissions();
  const readOnly = ch.kind === 'voice' || ch.special === 'rules' || (ch.restricted && !p.canBypassRestricted);
  const ico = ch.kind === 'voice' ? ic('volume', 15) : ch.special === 'rules' ? ic('scroll', 15) : ch.restricted ? ic('lock', 15) : ic('hash', 15);
  pane.innerHTML = `
    <header class="chat-header">
      <button class="back-btn" id="backBtn" type="button" aria-label="Назад">${ic('arrowLeft', 20)}</button>
      ${avatarHtml({ name: srv.name, handle: srv.username, initials: serverInitials(srv), tone: 'indigo', avatar_url: srv.avatar_url }, 40)}
      <div class="chat-title">
        <div class="chat-title-name">${ico} ${esc(ch.name)}</div>
        <div class="chat-title-sub">${esc(srv.name)} · @!${esc(srv.username)}${ch.kind === 'voice' ? ` · ${Number(ch.voice_count || 0)}/${Number(ch.max_users || 0)}` : ''}</div>
      </div>
      <button class="btn btn-ghost btn-sm" id="serverInfoBtn" type="button">О сервере</button>
    </header>
    ${
      ch.kind === 'voice'
        ? `<div class="messages" id="messagesList">${voiceChannelHtml(ch)}</div>
           <div class="composer composer-readonly">Голосовые ветки — в приложении Voxly. Здесь можно смотреть, кто в голосовой.</div>`
        : `<div class="messages" id="messagesList"></div>
           ${
             readOnly
               ? `<div class="composer composer-readonly">${ch.special === 'rules' ? 'Ветка правил — только чтение.' : 'Писать в этой ветке могут только администраторы и модераторы.'}</div>`
               : `<form class="composer" id="serverComposerForm">
                    <input id="serverMessageInput" class="composer-input" placeholder="Сообщение в #${esc(ch.name)}…" autocomplete="off" maxlength="2000" />
                    <button class="btn btn-primary send-btn" type="submit" aria-label="Отправить">${ic('send', 17)}</button>
                  </form>`
           }`
    }
  `;
  $('#backBtn')?.addEventListener('click', closeServer);
  $('#serverInfoBtn')?.addEventListener('click', () => void openServerInfoModal());
  if (ch.kind === 'text') {
    renderServerMessages();
    const form = $('#serverComposerForm');
    if (form) form.addEventListener('submit', onSendServerMessage);
  }
}

function voiceChannelHtml(ch) {
  const people = Array.isArray(ch.voice_people) ? ch.voice_people : [];
  if (!people.length) {
    return `<div class="empty-hint">В голосовой пока никого нет. Максимум участников: ${Number(ch.max_users || 0)}.</div>`;
  }
  return `<div class="voice-list">
    <div class="voice-title">В голосовой (${people.length}/${Number(ch.max_users || 0)})</div>
    ${people
      .map(
        (v) => `<div class="voice-person">${avatarHtml(v, 32)}<span>${esc(v.name || 'Участник')}</span></div>`,
      )
      .join('')}
  </div>`;
}

function renderServerMessages() {
  const box = $('#messagesList');
  if (!box) return;
  const uid = state.session.user.id;
  const rows = state.serverMessages || [];
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  if (!rows.length) {
    box.innerHTML = `<div class="empty-hint">${state.serverChannel?.special === 'rules' ? 'Правил пока нет.' : 'Сообщений пока нет — напиши первым.'}</div>`;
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
    const role = m.role || '';
    const roleLabel =
      role === 'owner' ? 'владелец' : role === 'admin' ? 'админ' : role === 'moderator' ? 'модер' : role === 'bot' ? 'бот' : '';
    const flags = `${roleLabel ? `<span class="role-badge">${roleLabel}</span>` : ''}`;
    html += `<div class="msg${mine ? ' mine' : ''}">
      <div class="msg-author">${esc(m.name || 'Участник')}${m.handle ? ` <span class="muted">@${esc(m.handle)}</span>` : ''} ${flags}${m.title ? ` <span class="msg-title">${esc(m.title)}</span>` : ''}</div>
      <div class="bubble">
        ${m.text ? `<div class="bubble-text">${esc(m.text)}</div>` : ''}
        ${attachmentHtml(m.attachment_url, m.attachment_type, m.attachment_name)}
        <span class="msg-time">${esc(fmtTime(m.created_at))}</span>
      </div>
    </div>`;
  }
  box.innerHTML = html;
  if (nearBottom) scrollMessagesBottom();
}

async function onSendServerMessage(e) {
  e.preventDefault();
  const input = $('#serverMessageInput');
  const ch = state.serverChannel;
  if (!input || !ch || state.serverSending) return;
  const text = input.value.trim();
  if (!text) return;
  state.serverSending = true;
  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;
  try {
    await sendServerMessage(ch.id, text);
    input.value = '';
    state.serverMessages = await fetchServerMessages(ch.id);
    renderServerMessages();
    scrollMessagesBottom();
  } catch (err) {
    toast(err?.message || 'Сообщение не отправлено', 'error');
  } finally {
    state.serverSending = false;
    if (btn) btn.disabled = false;
    input.focus();
  }
}

function startServerPolling(channelId) {
  stopServerPolling();
  state.serverPollTimer = setInterval(async () => {
    if (document.hidden) return;
    if (!state.serverChannel || state.serverChannel.id !== channelId) return;
    try {
      const rows = await fetchServerMessages(channelId);
      const prev = state.serverMessages || [];
      const lastA = prev[prev.length - 1];
      const lastB = rows[rows.length - 1];
      const same = rows.length === prev.length && (lastA?.id || '') === (lastB?.id || '') && String(lastA?.text || '') === String(lastB?.text || '');
      if (same) return;
      state.serverMessages = rows;
      renderServerMessages();
    } catch {
      /* сеть моргнула */
    }
  }, 3000);
}

/* ---------- модалки: люди и группы ---------- */

function personRowHtml(p, btnAttr = 'data-pick') {
  return `<div class="person-row">
    ${avatarHtml(p, 40)}
    <div class="person-meta">
      <div class="person-name">${esc(p.name || '@' + (p.handle || ''))}${p.verified ? `<span class="verified" title="Подтверждён">${ic('check', 12)}</span>` : ''}</div>
      <div class="person-handle">${p.handle ? '@' + esc(p.handle) : ''}</div>
    </div>
    <button class="btn btn-ghost btn-sm" ${btnAttr}="${esc(p.id)}" type="button">${ic('plus', 15)}</button>
  </div>`;
}

function openPeopleModal() {
  const wrap = openModal(
    'Найти людей',
    `<div class="sidebar-search" style="padding:0 0 10px"><input id="peopleSearch" type="search" placeholder="Имя или @юзернейм" autocomplete="off" /></div>
     <div class="people-results" id="peopleResults"><div class="empty-hint">Введи имя или @юзернейм, чтобы найти человека в Voxly.</div></div>`,
  );
  const input = $('#peopleSearch', wrap);
  const results = $('#peopleResults', wrap);
  let timer = null;
  let seq = 0;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      if (!q) {
        results.innerHTML = `<div class="empty-hint">Введи имя или @юзернейм, чтобы найти человека в Voxly.</div>`;
        return;
      }
      const my = ++seq;
      results.innerHTML = `<div class="empty-hint">Ищем…</div>`;
      try {
        const list = await searchProfiles(q);
        if (my !== seq) return;
        if (!list.length) {
          results.innerHTML = `<div class="empty-hint">Никого не нашли по запросу «${esc(q)}».</div>`;
          return;
        }
        results.innerHTML = list
          .map(
            (p) => `<div class="person-row">
              ${avatarHtml(p, 40)}
              <div class="person-meta">
                <div class="person-name">${esc(p.name || '@' + (p.handle || ''))}${p.verified ? `<span class="verified" title="Подтверждён">${ic('check', 12)}</span>` : ''}</div>
                <div class="person-handle">${p.handle ? '@' + esc(p.handle) : ''}</div>
              </div>
              <button class="btn btn-secondary btn-sm" data-write="${esc(p.id)}" type="button">Написать</button>
            </div>`,
          )
          .join('');
        $$('[data-write]', results).forEach((btn) => {
          btn.addEventListener('click', async () => {
            btn.disabled = true;
            btn.textContent = '…';
            try {
              const { data: chatId, error } = await sb.rpc('create_direct_chat', { p_peer: btn.getAttribute('data-write') });
              if (error || !chatId) throw error || new Error('Не удалось открыть чат');
              closeModal();
              await reloadChats();
              renderChatsList();
              await openChat(chatId, true);
            } catch (e) {
              toast(e?.message || 'Не удалось открыть чат', 'error');
              btn.disabled = false;
              btn.textContent = 'Написать';
            }
          });
        });
      } catch (e) {
        if (my !== seq) return;
        results.innerHTML = `<div class="empty-hint">Ошибка поиска: ${esc(e?.message || 'сеть')}</div>`;
      }
    }, 280);
  });
  setTimeout(() => input.focus(), 30);
}

function openGroupModal(isChannel) {
  const wrap = openModal(
    isChannel ? 'Новый канал' : 'Новая группа',
    `<label class="field"><span>Название</span><input id="grpName" maxlength="64" placeholder="${isChannel ? 'Например, Новости проекта' : 'Например, Друзья'}" /></label>
     <label class="check-line"><input type="checkbox" id="grpOnlyAdmins" ${isChannel ? 'checked' : ''} /> <span>Публиковать могут только администраторы</span></label>
     <div class="field">
       <span>Участники</span>
       <div class="chips" id="grpChips"></div>
       <input id="grpMemberSearch" placeholder="Найди по имени или @юзернейму…" autocomplete="off" />
       <div class="people-results" id="grpMemberResults"></div>
     </div>
     <div class="form-error" id="grpError" hidden></div>
     <button class="btn btn-primary btn-block" id="grpSubmit" type="button">${isChannel ? 'Создать канал' : 'Создать группу'}</button>`,
  );
  const selected = new Map();
  const chips = $('#grpChips', wrap);
  const results = $('#grpMemberResults', wrap);
  const errBox = $('#grpError', wrap);

  function renderChips() {
    chips.innerHTML = selected.size
      ? [...selected.values()]
          .map(
            (p) => `<span class="chip">${avatarHtml(p, 22)} ${esc(p.name || '@' + (p.handle || ''))}<button class="chip-x" data-remove="${esc(p.id)}" type="button" aria-label="Убрать">${ic('x', 11)}</button></span>`,
          )
          .join('')
      : `<span class="muted small">Пока никого не выбрал — группа будет только с тобой.</span>`;
    $$('[data-remove]', chips).forEach((b) =>
      b.addEventListener('click', () => {
        selected.delete(b.getAttribute('data-remove'));
        renderChips();
      }),
    );
  }
  renderChips();

  let timer = null;
  let seq = 0;
  const searchInput = $('#grpMemberSearch', wrap);
  searchInput.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = searchInput.value.trim();
      if (!q) {
        results.innerHTML = '';
        return;
      }
      const my = ++seq;
      results.innerHTML = `<div class="empty-hint">Ищем…</div>`;
      try {
        const list = await searchProfiles(q);
        if (my !== seq) return;
        const filtered = list.filter((p) => p.id !== state.session.user.id);
        if (!filtered.length) {
          results.innerHTML = `<div class="empty-hint">Никого не нашли.</div>`;
          return;
        }
        results.innerHTML = filtered
          .map((p) => {
            const added = selected.has(p.id);
            return `<div class="person-row">
              ${avatarHtml(p, 36)}
              <div class="person-meta">
                <div class="person-name">${esc(p.name || '@' + (p.handle || ''))}</div>
                <div class="person-handle">${p.handle ? '@' + esc(p.handle) : ''}</div>
              </div>
              <button class="btn ${added ? 'btn-ghost' : 'btn-secondary'} btn-sm" data-add="${esc(p.id)}" type="button" ${added ? 'disabled' : ''}>${added ? 'Добавлен' : 'Добавить'}</button>
            </div>`;
          })
          .join('');
        $$('[data-add]', results).forEach((btn) => {
          btn.addEventListener('click', () => {
            const p = filtered.find((x) => x.id === btn.getAttribute('data-add'));
            if (!p || selected.has(p.id)) return;
            selected.set(p.id, p);
            btn.textContent = 'Добавлен';
            btn.disabled = true;
            btn.classList.remove('btn-secondary');
            btn.classList.add('btn-ghost');
            renderChips();
          });
        });
      } catch (e) {
        if (my !== seq) return;
        results.innerHTML = `<div class="empty-hint">Ошибка поиска: ${esc(e?.message || 'сеть')}</div>`;
      }
    }, 280);
  });

  const submit = $('#grpSubmit', wrap);
  submit.addEventListener('click', async () => {
    errBox.hidden = true;
    const name = ($('#grpName', wrap).value || '').trim();
    if (name.length < 1) {
      errBox.textContent = 'Введи название.';
      errBox.hidden = false;
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Создаём…';
    try {
      const { data, error } = await sb.rpc('create_group_chat', {
        p_name: name,
        p_user_ids: [...selected.keys()],
        p_is_group: true,
        p_is_community: false,
        p_is_channel: !!isChannel,
        p_only_admins: !!$('#grpOnlyAdmins', wrap).checked,
      });
      if (error || !data || !data.id) throw error || new Error('Не удалось создать');
      closeModal();
      toast(isChannel ? `Канал «${data.name}» создан` : `Группа «${data.name}» создана`);
      await reloadChats();
      state.sidebarTab = 'chats';
      renderSidebar();
      await openChat(data.id, true);
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось создать';
      errBox.hidden = false;
      submit.disabled = false;
      submit.textContent = isChannel ? 'Создать канал' : 'Создать группу';
    }
  });
  setTimeout(() => $('#grpName', wrap)?.focus(), 30);
}

/* ---------- модалки: серверы ---------- */

function openCreateServerModal() {
  const wrap = openModal(
    'Создать сервер',
    `<p class="muted small">Создавать серверы могут пользователи с подпиской Unit Plus. После создания ты получишь юзернейм вида <code>@!имя</code> и 6-значный код приглашения.</p>
     <label class="field"><span>Название</span><input id="srvName" maxlength="40" placeholder="Например, Voxly Devs" /></label>
     <label class="field"><span>Юзернейм сервера</span><input id="srvUsername" maxlength="24" placeholder="voxly_devs" autocapitalize="off" spellcheck="false" /><small class="muted">Будет доступен как @!voxly_devs. Оставь пустым — сгенерируем автоматически.</small></label>
     <label class="field"><span>Категория</span><select id="srvCategory" class="input-select">${SERVER_CATEGORIES.map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
     <label class="field"><span>Описание</span><textarea id="srvDesc" class="input-area" rows="3" maxlength="300" placeholder="О чём сервер"></textarea></label>
     <label class="field"><span>Аватарка (необязательно)</span><input id="srvAvatar" type="file" accept="image/*" class="input-file" /></label>
     <div class="form-error" id="srvError" hidden></div>
     <button class="btn btn-primary btn-block" id="srvSubmit" type="button">Создать сервер</button>`,
  );
  const submit = $('#srvSubmit', wrap);
  const errBox = $('#srvError', wrap);
  submit.addEventListener('click', async () => {
    errBox.hidden = true;
    const name = ($('#srvName', wrap).value || '').trim();
    if (name.length < 2 || name.length > 40) {
      errBox.textContent = 'Название сервера: от 2 до 40 символов.';
      errBox.hidden = false;
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Создаём…';
    try {
      let avatarUrl = null;
      const fileInput = $('#srvAvatar', wrap);
      const file = fileInput?.files?.[0];
      if (file) {
        const url = await uploadToStorage('attachments', `servers/new-${Date.now()}`, file);
        avatarUrl = url;
      }
      const username = ($('#srvUsername', wrap).value || '').trim() || null;
      const { data, error } = await sb.rpc('create_server', {
        p_name: name,
        p_username: username,
        p_category: $('#srvCategory', wrap).value || 'other',
        p_description: ($('#srvDesc', wrap).value || '').trim() || null,
        p_avatar_url: avatarUrl,
      });
      if (error || !data || !data.id) throw error || new Error('Не удалось создать сервер');
      closeModal();
      toast(`Сервер создан: @!${data.username}, код ${data.invite_code}`, 'info');
      try {
        state.servers = await fetchServers();
      } catch {
        /* ignore */
      }
      state.sidebarTab = 'servers';
      await openServer(data.id);
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось создать сервер';
      errBox.hidden = false;
      submit.disabled = false;
      submit.textContent = 'Создать сервер';
    }
  });
  setTimeout(() => $('#srvName', wrap)?.focus(), 30);
}

function openSearchServersModal() {
  const wrap = openModal(
    'Найти сервер',
    `<div class="sidebar-search" style="padding:0 0 10px"><input id="srvSearchInput" type="search" placeholder="Название, юзернейм или категория" autocomplete="off" /></div>
     <div class="people-results" id="srvSearchResults"><div class="empty-hint">Загружаем публичные серверы…</div></div>`,
  );
  const input = $('#srvSearchInput', wrap);
  const results = $('#srvSearchResults', wrap);
  let seq = 0;
  async function run() {
    const my = ++seq;
    results.innerHTML = `<div class="empty-hint">Ищем…</div>`;
    try {
      const { data, error } = await sb.rpc('search_servers', { p_query: input.value.trim() || null });
      if (error) throw error;
      if (my !== seq) return;
      const list = Array.isArray(data) ? data : [];
      if (!list.length) {
        results.innerHTML = `<div class="empty-hint">Серверов не найдено. Попробуй другой запрос или присоединись по коду.</div>`;
        return;
      }
      results.innerHTML = list
        .map(
          (s) => `<div class="person-row">
            ${avatarHtml({ name: s.name, handle: s.username, initials: String(s.name || 'S').slice(0, 2).toUpperCase(), tone: 'indigo', avatar_url: s.avatar_url }, 40)}
            <div class="person-meta">
              <div class="person-name">${esc(s.name || 'Сервер')}</div>
              <div class="person-handle">@!${esc(s.username)} · ${esc(categoryLabel(s.category))} · ${Number(s.members_count || 0)} участн.</div>
            </div>
            <button class="btn ${s.is_member ? 'btn-ghost' : 'btn-secondary'} btn-sm" data-srvid="${esc(s.id)}" data-member="${s.is_member ? '1' : '0'}" type="button">${s.is_member ? 'Открыть' : 'Вступить'}</button>
          </div>`,
        )
        .join('');
      $$('[data-srvid]', results).forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-srvid');
          const isMember = btn.getAttribute('data-member') === '1';
          btn.disabled = true;
          btn.textContent = '…';
          try {
            if (!isMember) {
              const { error } = await sb.rpc('join_server', { p_username: null, p_code: null, p_server: id });
              if (error) throw error;
            }
            closeModal();
            try {
              state.servers = await fetchServers();
            } catch {
              /* ignore */
            }
            state.sidebarTab = 'servers';
            await openServer(id);
          } catch (e) {
            toast(e?.message || 'Не удалось вступить', 'error');
            btn.disabled = false;
            btn.textContent = isMember ? 'Открыть' : 'Вступить';
          }
        });
      });
    } catch (e) {
      if (my !== seq) return;
      results.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
    }
  }
  input.addEventListener('input', () => setTimeout(run, 250));
  void run();
  setTimeout(() => input.focus(), 30);
}

function openJoinServerModal() {
  const wrap = openModal(
    'Войти на сервер',
    `<p class="muted small">Введи 6-значный код приглашения или юзернейм сервера вида <code>@!server_name</code>.</p>
     <label class="field"><span>Код или юзернейм</span><input id="joinCodeInput" placeholder="AB12CD или @!voxly_devs" autocomplete="off" spellcheck="false" /></label>
     <div class="form-error" id="joinCodeError" hidden></div>
     <button class="btn btn-primary btn-block" id="joinCodeSubmit" type="button">Войти</button>`,
  );
  const input = $('#joinCodeInput', wrap);
  const errBox = $('#joinCodeError', wrap);
  const submit = $('#joinCodeSubmit', wrap);
  async function go() {
    errBox.hidden = true;
    const raw = (input.value || '').trim();
    if (!raw) {
      errBox.textContent = 'Введи код или юзернейм.';
      errBox.hidden = false;
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Входим…';
    try {
      const isCode = /^[A-Za-z0-9]{6}$/.test(raw) && !raw.startsWith('@');
      const params = isCode
        ? { p_username: null, p_code: raw.toUpperCase(), p_server: null }
        : { p_username: stripServerRef(raw), p_code: null, p_server: null };
      const { data, error } = await sb.rpc('join_server', params);
      if (error || !data) throw error || new Error('Не удалось войти на сервер');
      closeModal();
      toast(`Добро пожаловать на «${data.name}»`);
      try {
        state.servers = await fetchServers();
      } catch {
        /* ignore */
      }
      state.sidebarTab = 'servers';
      await openServer(data.server_id);
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось войти';
      errBox.hidden = false;
      submit.disabled = false;
      submit.textContent = 'Войти';
    }
  }
  submit.addEventListener('click', go);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') go();
  });
  setTimeout(() => input.focus(), 30);
}

async function openServerInfoModal() {
  const srv = state.server;
  if (!srv) return;
  const p = serverPermissions();
  const wrap = openModal(
    srv.name || 'Сервер',
    `<div class="srv-info">
      <div class="srv-info-head">
        ${avatarHtml({ name: srv.name, handle: srv.username, initials: serverInitials(srv), tone: 'indigo', avatar_url: srv.avatar_url }, 56)}
        <div>
          <div class="srv-info-name">${esc(srv.name)}</div>
          <div class="person-handle">@!${esc(srv.username)} · ${esc(categoryLabel(srv.category))}</div>
          <div class="person-handle">${Number(srv.members_count || 0)} участников · уровень ${Number(srv.level || 0)}</div>
        </div>
      </div>
      ${srv.description ? `<p class="channel-desc">${esc(srv.description)}</p>` : ''}
      ${srv.rules ? `<h4>Правила</h4><pre class="rules-pre">${esc(srv.rules)}</pre>` : ''}
      ${
        srv.invite_code
          ? `<div class="invite-row"><span>Код приглашения:</span> <code>${esc(srv.invite_code)}</code> <button class="btn btn-ghost btn-sm" id="copyCodeBtn" type="button">Скопировать</button></div>
             <div class="invite-row"><span>Ссылка:</span> <code>${esc(location.origin + url('/server/@!' + srv.username))}</code></div>`
          : ''
      }
      <div class="srv-info-actions">
        <button class="btn btn-secondary btn-sm" id="infoMembersBtn" type="button">Участники</button>
        ${p.canManageServer ? `<button class="btn btn-secondary btn-sm" id="infoSettingsBtn" type="button">Настройки</button>` : ''}
        ${p.isOwner ? `<button class="btn btn-ghost btn-sm danger" id="infoDeleteBtn" type="button">Удалить сервер</button>` : `<button class="btn btn-ghost btn-sm danger" id="infoLeaveBtn" type="button">Покинуть сервер</button>`}
      </div>
    </div>`,
  );
  $('#copyCodeBtn', wrap)?.addEventListener('click', () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(srv.invite_code).then(() => toast('Код скопирован'), () => {});
  });
  $('#infoMembersBtn', wrap)?.addEventListener('click', () => void openServerMembersModal());
  $('#infoSettingsBtn', wrap)?.addEventListener('click', () => void openServerSettingsModal());
  $('#infoLeaveBtn', wrap)?.addEventListener('click', async () => {
    try {
      const { error } = await sb.rpc('leave_server', { p_server: srv.id });
      if (error) throw error;
      closeModal();
      toast('Ты покинул сервер');
      state.servers = await fetchServers();
      closeServer();
    } catch (e) {
      toast(e?.message || 'Не удалось выйти', 'error');
    }
  });
  $('#infoDeleteBtn', wrap)?.addEventListener('click', () => void deleteCurrentServer());
}

async function deleteCurrentServer() {
  const srv = state.server;
  if (!srv) return;
  if (!confirm(`Удалить сервер «${srv.name}»? Это действие нельзя отменить.`)) return;
  try {
    const { error } = await sb.rpc('delete_server', { p_server: srv.id });
    if (error) throw error;
    closeModal();
    toast('Сервер удалён');
    state.servers = await fetchServers();
    closeServer();
  } catch (e) {
    toast(e?.message || 'Не удалось удалить сервер', 'error');
  }
}

async function openServerSettingsModal() {
  const srv = state.server;
  if (!srv) return;
  const p = serverPermissions();
  if (!p.canManageServer) {
    toast('Менять настройки могут только владелец и администраторы', 'error');
    return;
  }
  const wrap = openModal(
    'Настройки сервера',
    `<label class="field"><span>Название</span><input id="setName" maxlength="40" value="${esc(srv.name || '')}" /></label>
     <label class="field"><span>Категория</span><select id="setCategory" class="input-select">${SERVER_CATEGORIES.map(([k, v]) => `<option value="${k}" ${srv.category === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
     <label class="field"><span>Описание</span><textarea id="setDesc" class="input-area" rows="3" maxlength="300">${esc(srv.description || '')}</textarea></label>
     <label class="field"><span>Правила</span><textarea id="setRules" class="input-area" rows="6">${esc(srv.rules || '')}</textarea></label>
     <div class="form-error" id="setError" hidden></div>
     <div class="srv-info-actions">
       <button class="btn btn-primary btn-sm" id="setSaveBtn" type="button">Сохранить</button>
       ${p.isOwner ? `<button class="btn btn-ghost btn-sm danger" id="setDeleteBtn" type="button">Удалить сервер</button>` : `<button class="btn btn-ghost btn-sm danger" id="setLeaveBtn" type="button">Покинуть</button>`}
     </div>`,
  );
  const errBox = $('#setError', wrap);
  const saveBtn = $('#setSaveBtn', wrap);
  saveBtn.addEventListener('click', async () => {
    errBox.hidden = true;
    saveBtn.disabled = true;
    saveBtn.textContent = 'Сохраняем…';
    try {
      const { error } = await sb.rpc('update_server', {
        p_server: srv.id,
        p_name: ($('#setName', wrap).value || '').trim(),
        p_category: $('#setCategory', wrap).value,
        p_description: ($('#setDesc', wrap).value || '').trim(),
        p_avatar_url: null,
        p_rules: $('#setRules', wrap).value,
      });
      if (error) throw error;
      toast('Настройки сохранены');
      state.server = await fetchServerDetails(srv.id);
      closeModal();
      renderSidebar();
      renderServerPane();
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось сохранить';
      errBox.hidden = false;
      saveBtn.disabled = false;
      saveBtn.textContent = 'Сохранить';
    }
  });
  $('#setDeleteBtn', wrap)?.addEventListener('click', () => void deleteCurrentServer());
  $('#setLeaveBtn', wrap)?.addEventListener('click', async () => {
    try {
      const { error } = await sb.rpc('leave_server', { p_server: srv.id });
      if (error) throw error;
      closeModal();
      toast('Ты покинул сервер');
      state.servers = await fetchServers();
      closeServer();
    } catch (e) {
      toast(e?.message || 'Не удалось выйти', 'error');
    }
  });
}

async function openServerMembersModal() {
  const srv = state.server;
  if (!srv) return;
  const p = serverPermissions();
  const wrap = openModal(
    'Участники сервера',
    `<div class="people-results" id="membersList"><div class="empty-hint">Загружаем участников…</div></div>`,
    { wide: true },
  );
  const list = $('#membersList', wrap);
  let members = [];
  try {
    const { data, error } = await sb.rpc('list_server_members', { p_server: srv.id });
    if (error) throw error;
    members = data || [];
  } catch (e) {
    list.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
    return;
  }
  if (!members.length) {
    list.innerHTML = `<div class="empty-hint">Участников нет.</div>`;
    return;
  }
  list.innerHTML = members
    .map((m) => {
      const isOwner = m.role === 'owner';
      const canEdit = p.canManageMembers && !isOwner && m.profile_id !== state.session.user.id;
      const roleSelect = canEdit
        ? `<select class="input-select role-select" data-role-for="${esc(m.profile_id)}">
             <option value="member" ${m.role === 'member' ? 'selected' : ''}>Участник</option>
             <option value="moderator" ${m.role === 'moderator' ? 'selected' : ''}>Модератор</option>
             <option value="admin" ${m.role === 'admin' ? 'selected' : ''}>Админ</option>
           </select>`
        : `<span class="role-badge${isOwner ? ' owner' : ''}">${isOwner ? 'владелец' : m.role === 'admin' ? 'админ' : m.role === 'moderator' ? 'модер' : 'участник'}</span>`;
      const titleInput = canEdit
        ? `<input class="title-input" data-title-for="${esc(m.profile_id)}" maxlength="40" placeholder="Подпись (например, «Разработчик»)" value="${esc(m.title || '')}" />`
        : m.title
          ? `<div class="person-handle">${esc(m.title)}</div>`
          : '';
      return `<div class="member-row">
        <div class="person-row">
          ${avatarHtml(m, 40)}
          <div class="person-meta">
            <div class="person-name">${esc(m.name || 'Участник')}</div>
            <div class="person-handle">${m.handle ? '@' + esc(m.handle) : ''} · ${Number(m.messages || 0)} сообщ.</div>
          </div>
          ${roleSelect}
        </div>
        ${titleInput ? `<div class="member-title-row">${titleInput}</div>` : ''}
      </div>`;
    })
    .join('');
  $$('[data-role-for]', list).forEach((sel) => {
    sel.addEventListener('change', async () => {
      const pid = sel.getAttribute('data-role-for');
      sel.disabled = true;
      try {
        const { error } = await sb.rpc('set_server_member', { p_server: srv.id, p_profile: pid, p_role: sel.value, p_title: null });
        if (error) throw error;
        toast('Роль обновлена');
      } catch (e) {
        toast(e?.message || 'Не удалось изменить роль', 'error');
      } finally {
        sel.disabled = false;
      }
    });
  });
  $$('[data-title-for]', list).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const pid = inp.getAttribute('data-title-for');
      try {
        const { error } = await sb.rpc('set_server_member', { p_server: srv.id, p_profile: pid, p_role: null, p_title: inp.value.trim() || '' });
        if (error) throw error;
        toast('Подпись сохранена');
      } catch (e) {
        toast(e?.message || 'Не удалось сохранить подпись', 'error');
      }
    });
  });
}

function openCreateChannelModal() {
  const srv = state.server;
  if (!srv) return;
  const wrap = openModal(
    'Новая ветка',
    `<label class="field"><span>Название</span><input id="chName" maxlength="32" placeholder="Например, general или announces" /></label>
     <label class="field"><span>Тип</span><select id="chKind" class="input-select">
        <option value="text">Текстовая (#)</option>
        <option value="voice">Голосовая</option>
     </select></label>
     <label class="field" id="chMaxWrap" hidden><span>Лимит участников (1–50)</span><input id="chMaxUsers" type="number" min="1" max="50" value="7" /></label>
     <div class="form-error" id="chError" hidden></div>
     <button class="btn btn-primary btn-block" id="chSubmit" type="button">Создать ветку</button>`,
  );
  const kind = $('#chKind', wrap);
  const maxWrap = $('#chMaxWrap', wrap);
  kind.addEventListener('change', () => {
    maxWrap.hidden = kind.value !== 'voice';
  });
  const submit = $('#chSubmit', wrap);
  const errBox = $('#chError', wrap);
  submit.addEventListener('click', async () => {
    errBox.hidden = true;
    const name = ($('#chName', wrap).value || '').trim();
    if (!name) {
      errBox.textContent = 'Введи название ветки.';
      errBox.hidden = false;
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Создаём…';
    try {
      const isVoice = kind.value === 'voice';
      const { data, error } = await sb.rpc('create_server_channel', {
        p_server: srv.id,
        p_name: name,
        p_kind: isVoice ? 'voice' : 'text',
        p_max_users: isVoice ? Math.max(1, Math.min(50, parseInt($('#chMaxUsers', wrap).value, 10) || 7)) : 0,
      });
      if (error || !data) throw error || new Error('Не удалось создать ветку');
      closeModal();
      toast(`Ветка «${data.name}» создана`);
      state.serverChannels = await fetchServerChannels(srv.id);
      renderServerChannelsList();
      await openServerChannel(data.id);
    } catch (e) {
      errBox.textContent = e?.message || 'Не удалось создать ветку';
      errBox.hidden = false;
      submit.disabled = false;
      submit.textContent = 'Создать ветку';
    }
  });
  setTimeout(() => $('#chName', wrap)?.focus(), 30);
}

/* ------------------------------------------------------------------ */
/*  Старт                                                              */
/* ------------------------------------------------------------------ */

/* ================================================================== */
/*  ЛИЧНЫЙ КАБИНЕТ (настройки приложения)                             */
/* ================================================================== */

const WEB_ACCENTS = [
  { id: 'violet', name: 'Фиолетовый', c: '#8b5cf6', c2: '#a78bfa' },
  { id: 'blue', name: 'Синий', c: '#3b82f6', c2: '#60a5fa' },
  { id: 'cyan', name: 'Голубой', c: '#06b6d4', c2: '#22d3ee' },
  { id: 'green', name: 'Зелёный', c: '#22c55e', c2: '#4ade80' },
  { id: 'amber', name: 'Янтарь', c: '#f59e0b', c2: '#fbbf24' },
  { id: 'rose', name: 'Розовый', c: '#ec4899', c2: '#f472b6' },
  { id: 'red', name: 'Красный', c: '#ef4444', c2: '#f87171' },
  { id: 'gold', name: 'Золото', c: '#d4a017', c2: '#e7c75f' },
];

const WEB_PREFS_DEFAULT = {
  theme: 'dark',
  accent: 'violet',
  textSize: 'normal',
  uiScale: 'normal',
  hideTyping: false,
  bigDayDivider: false,
  compactBubbles: false,
  showSeconds: false,
  hideListPreview: false,
  hideUnreadBadges: false,
  compactChats: false,
  hideOthersGarlands: false,
  snowfall: false,
  avatarRing: false,
  autoHideBar: false,
  dnd: false,
  notifications: true,
  lite: false,
};

const WEB_BADGES = [
  { id: 'early', label: 'Early', color: '#E7C75F', hint: 'Ранний сторонник Voxly' },
  { id: 'verified', label: 'Verified', color: '#1E88E5', hint: 'Подтверждённый аккаунт' },
  { id: 'booster', label: 'Booster', color: '#A855F7', hint: 'Активный Unit Plus' },
  { id: 'legend', label: 'Legend', color: '#F97316', hint: 'Легенда проекта' },
];

/* Достижения профиля: выдаются автоматически по данным аккаунта */
const ACH_BADGE_BASE = SUPABASE_URL + '/storage/v1/object/public/voxly-media/badges/';
const ACH_AGE_BADGES = [
  { years: 1, key: 'age-1', label: 'Новенький', color: '#60A5FA', hint: '1 год с Voxly' },
  { years: 2, key: 'age-2', label: 'Свояк', color: '#34D399', hint: '2 года с Voxly' },
  { years: 3, key: 'age-3', label: 'Старожил', color: '#F59E0B', hint: '3 года с Voxly' },
  { years: 4, key: 'age-4', label: 'Ветеран', color: '#CBD5E1', hint: '4 года с Voxly' },
  { years: 5, key: 'age-5', label: 'Хранитель', color: '#FBBF24', hint: '5 лет с Voxly' },
  { years: 6, key: 'age-6', label: 'Легенда', color: '#C084FC', hint: '6 лет с Voxly' },
  { years: 7, key: 'age-7', label: 'Маэстро', color: '#FB7185', hint: '7 лет с Voxly' },
  { years: 8, key: 'age-8', label: 'Бессмертный', color: '#F97316', hint: '8 лет с Voxly' },
];
const ACH_ACTIV_MESSAGES = 100;
const ACH_TIME_LORD_SECONDS = 450 * 3600;

function achievementBadges(p) {
  const out = [];
  if (!p) return out;
  const created = p.created_at ? new Date(p.created_at).getTime() : 0;
  if (created) {
    const years = (Date.now() - created) / (365.25 * 24 * 3600 * 1000);
    let best = null;
    for (const a of ACH_AGE_BADGES) if (years >= a.years) best = a;
    if (best) out.push(best);
  }
  if (String(p.tier || '') === 'unit_plus') out.push({ key: 'voxly-plus', label: 'Voxly Plus', color: '#FACC15', hint: 'Активная подписка Voxly Plus' });
  if (Number(p.time_spent_seconds || 0) >= ACH_TIME_LORD_SECONDS) out.push({ key: 'time-lord', label: 'Повелитель времени', color: '#A78BFA', hint: '450 часов в мессенджере Voxly' });
  if (Number(p.msg_count || 0) >= ACH_ACTIV_MESSAGES) out.push({ key: 'aktiv', label: 'Актив', color: '#22D3EE', hint: '100+ сообщений в чатах Voxly' });
  return out.map((b) => ({ ...b, icon: ACH_BADGE_BASE + b.key + '.png' }));
}

function achievementBadgesHtml(p, size = 18) {
  const list = achievementBadges(p);
  if (!list.length) return '';
  return `<span class="ach-badges">${list.map((b) => `<img class="ach-badge" src="${esc(b.icon)}" width="${size}" height="${size}" alt="${esc(b.label)}" title="${esc(b.label)} — ${esc(b.hint)}" loading="lazy" draggable="false" style="--sc:${b.color}" />`).join('')}</span>`;
}

const SETTINGS_SECTIONS = [
  { id: 'profile', label: 'Профиль', icon: 'user' },
  { id: 'streammode', label: 'Стримовый режим', icon: 'video' },
  { id: 'gamemode', label: 'Игровой режим', icon: 'gamepad' },
  { id: 'appearance', label: 'Оформление', icon: 'palette' },
  { id: 'ux', label: 'Удобство', icon: 'settings' },
  { id: 'notifications', label: 'Уведомления', icon: 'bell' },
  { id: 'privacy', label: 'Конфиденциальность', icon: 'shield' },
  { id: 'promo', label: 'Промокоды', icon: 'gift' },
  { id: 'apps', label: 'Приложения', icon: 'grid' },
  { id: 'dev', label: 'Режим разработчика', icon: 'code' },
  { id: 'data', label: 'Данные и память', icon: 'scroll' },
  { id: 'about', label: 'О приложении', icon: 'info' },
];

const settingsState = { open: false, section: 'profile', privacy: null, privacyBusy: false };

function webPrefsKey() {
  const uid = state.session?.user?.id || state.profile?.id || 'anon';
  return 'voxly_web_prefs_' + uid;
}

function getWebPrefs() {
  if (state.webPrefs) return state.webPrefs;
  try {
    const raw = localStorage.getItem(webPrefsKey());
    const base = { ...WEB_PREFS_DEFAULT };
    if (!raw && typeof navigator !== 'undefined') {
      const mem = navigator.deviceMemory;
      const cores = navigator.hardwareConcurrency;
      if ((typeof mem === 'number' && mem <= 2) || (typeof cores === 'number' && cores <= 2)) base.lite = true;
    }
    state.webPrefs = raw ? { ...WEB_PREFS_DEFAULT, ...JSON.parse(raw) } : base;
  } catch {
    state.webPrefs = { ...WEB_PREFS_DEFAULT };
  }
  return state.webPrefs;
}

function setWebPrefs(patch) {
  const next = { ...getWebPrefs(), ...patch };
  state.webPrefs = next;
  try {
    localStorage.setItem(webPrefsKey(), JSON.stringify(next));
  } catch {
    /* ignore */
  }
  applyWebPrefs(next);
  return next;
}

let snowLayerEl = null;
function syncSnow(on) {
  if (!on) {
    if (snowLayerEl) snowLayerEl.remove();
    snowLayerEl = null;
    return;
  }
  if (snowLayerEl) return;
  snowLayerEl = document.createElement('div');
  snowLayerEl.className = 'snow-layer';
  snowLayerEl.id = 'snowLayer';
  let html = '';
  for (let i = 0; i < 46; i++) {
    const left = (Math.random() * 100).toFixed(1);
    const size = (3.5 + Math.random() * 7).toFixed(1);
    const dur = (7 + Math.random() * 10).toFixed(1);
    const delay = (-Math.random() * 18).toFixed(1);
    const drift = ((Math.random() - 0.5) * 140).toFixed(0);
    html += `<i style="left:${left}vw;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;--drift:${drift}px"></i>`;
  }
  snowLayerEl.innerHTML = html;
  document.body.appendChild(snowLayerEl);
}

function applyWebPrefs(p) {
  const prefs = p || getWebPrefs();
  state.webPrefs = prefs;
  const b = document.body;
  if (!b) return;
  b.dataset.theme = prefs.theme === 'light' ? 'light' : 'dark';
  const accent = WEB_ACCENTS.find((a) => a.id === prefs.accent) || WEB_ACCENTS[0];
  document.documentElement.style.setProperty('--violet', accent.c);
  document.documentElement.style.setProperty('--violet2', accent.c2);
  document.documentElement.style.setProperty('--msg-text-size', prefs.textSize === 'small' ? '13px' : prefs.textSize === 'large' ? '17px' : '14.5px');
  document.documentElement.style.setProperty('--ui-scale', prefs.uiScale === 'small' ? '0.9' : prefs.uiScale === 'large' ? '1.08' : '1');
  b.classList.toggle('big-day-divider', !!prefs.bigDayDivider);
  b.classList.toggle('compact-bubbles', !!prefs.compactBubbles);
  b.classList.toggle('compact-chats', !!prefs.compactChats);
  b.classList.toggle('hide-unread', !!prefs.hideUnreadBadges);
  b.classList.toggle('avatar-ring-on', !!prefs.avatarRing);
  b.classList.toggle('autohide-bar', !!prefs.autoHideBar);
  b.classList.toggle('lite-mode', !!prefs.lite);
  syncSnow(!!prefs.snowfall);
}

/* ---------- открытие / закрытие кабинета ---------- */

function closeSettings() {
  settingsState.open = false;
  document.getElementById('settingsPage')?.remove();
}

function openSettings(section) {
  if (!state.session || !state.profile) return;
  settingsState.open = true;
  if (section) settingsState.section = section;
  if (!document.getElementById('settingsPage')) {
    const el = document.createElement('div');
    el.className = 'settings-page';
    el.id = 'settingsPage';
    document.body.appendChild(el);
  }
  renderSettings();
  if (settingsState.section === 'privacy') void loadPrivacySettings();
}

async function loadPrivacySettings() {
  if (settingsState.privacyBusy) return;
  settingsState.privacyBusy = true;
  try {
    const { data, error } = await sb.rpc('get_privacy_settings');
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    settingsState.privacy = {
      lastSeen: row?.last_seen || 'everyone',
      onlineVisible: row?.online_visible !== false,
      profilePhoto: row?.profile_photo || 'everyone',
      whoCanMessage: row?.who_can_message || 'everyone',
      readReceipts: row?.read_receipts !== false,
      whoCanCall: row?.who_can_call || 'everyone',
      nftVisible: row?.nft_visible !== false,
    };
  } catch {
    settingsState.privacy = settingsState.privacy || {
      lastSeen: 'everyone', onlineVisible: true, profilePhoto: 'everyone',
      whoCanMessage: 'everyone', readReceipts: true, whoCanCall: 'everyone', nftVisible: true,
    };
  } finally {
    settingsState.privacyBusy = false;
  }
  if (settingsState.open && settingsState.section === 'privacy') renderSettings();
}

async function savePrivacyPatch(patch) {
  const merged = { ...(settingsState.privacy || {}), ...patch };
  settingsState.privacy = merged;
  try {
    const { error } = await sb.rpc('save_privacy_settings', {
      p_last_seen: merged.lastSeen || 'everyone',
      p_online_visible: merged.onlineVisible !== false,
      p_profile_photo: merged.profilePhoto || 'everyone',
      p_who_can_message: merged.whoCanMessage || 'everyone',
      p_read_receipts: merged.readReceipts !== false,
      p_who_can_call: merged.whoCanCall || 'everyone',
      p_nft_visible: merged.nftVisible !== false,
    });
    if (error) throw error;
    toast('Настройки приватности сохранены');
  } catch (e) {
    toast(e?.message || 'Не удалось сохранить приватность', 'error');
    settingsState.privacy = null;
    void loadPrivacySettings();
  }
  if (settingsState.open) renderSettings();
}

/* ---------- отрисовка ---------- */

function settingsBadgesAvailable(p) {
  const out = [];
  if (p?.created_at && new Date(p.created_at).getTime() <= new Date('2026-11-15T00:00:00.000Z').getTime()) out.push(WEB_BADGES[0]);
  if (p?.verified) out.push(WEB_BADGES[1]);
  if (String(p?.tier || '') === 'unit_plus') out.push(WEB_BADGES[2]);
  if (p?.is_dev) out.push(WEB_BADGES[3]);
  return out;
}
function settingsBadgesChosen(p, avail) {
  const ids = avail.map((b) => b.id);
  if (Array.isArray(p?.badges)) return p.badges.filter((b) => ids.includes(b));
  return ids;
}

function toggleRowHtml(key, title, hint, checked) {
  return `<label class="set-row">
    <span class="set-row-copy"><span class="set-row-title">${esc(title)}</span>${hint ? `<span class="set-row-sub">${esc(hint)}</span>` : ''}</span>
    <span class="switch"><input type="checkbox" data-pref="${esc(key)}"${checked ? ' checked' : ''} /><span class="switch-ui"></span></span>
  </label>`;
}

function settingsProfileHtml(p, isPlus) {
  const avail = settingsBadgesAvailable(p);
  const chosen = settingsBadgesChosen(p, avail);
  const wall = p.profile_wallpaper ? resolveMediaUrl(p.profile_wallpaper) || p.profile_wallpaper : '';
  const chosenMeta = WEB_BADGES.filter((b) => chosen.includes(b.id) && avail.some((a) => a.id === b.id));
  return `
  <section class="set-card">
    <div class="set-card-title">Как видят другие</div>
    <div class="set-preview${wall ? ' has-wall' : ''}"${wall ? ` style="background-image:linear-gradient(180deg, rgba(6,9,16,.35), rgba(6,9,16,.8)), url('${esc(wall).replace(/'/g, '%27')}')"` : ''}>
      ${avatarHtml(p, 76, true)}
      <div class="set-preview-name">${esc(p.name || '@' + (p.handle || ''))}${p.verified ? ` <span class="verified">${ic('check', 11)}</span>` : ''}${isPlus ? ' <span class="plus-pill">Unit Plus</span>' : ''}</div>
      <div class="set-preview-handle">@${esc(p.handle || '')}</div>
      ${p.bio ? `<div class="set-preview-bio">${esc(p.bio)}</div>` : ''}
      ${chosenMeta.length ? `<div class="set-preview-badges">${chosenMeta.map((b) => `<span class="set-preview-badge" style="--bc:${b.color}"><i></i>${esc(b.label)}</span>`).join('')}</div>` : ''}
    </div>
    <button class="btn btn-ghost btn-sm" id="setOpenMyProfile" type="button">${ic('user', 14)} Открыть полный профиль</button>
  </section>
  <section class="set-card">
    <div class="set-card-title">Данные профиля</div>
    <label class="field"><span>Имя</span><input id="setName" maxlength="40" value="${esc(p.name || '')}" placeholder="Как тебя зовут" /></label>
    <label class="field"><span>@юзернейм</span><input id="setHandle" maxlength="32" value="${esc(p.handle || '')}" placeholder="латиница, цифры и _" autocomplete="off" spellcheck="false" /><small>3–32 символа: латиница, цифры и _. По нему тебя находят другие.</small></label>
    <label class="field"><span>О себе</span><textarea id="setBio" class="set-textarea" rows="3" maxlength="300" placeholder="Пара слов о себе…">${esc(p.bio || '')}</textarea></label>
    <div class="set-avatar-row">
      <label class="btn btn-secondary btn-sm" for="setAvatarInput">${ic('image', 14)} Сменить аватар</label>
      <input type="file" id="setAvatarInput" accept="image/*" hidden />
      <span class="muted small">JPG / PNG / WEBP до 6 МБ. Новый аватар сразу увидят все.</span>
    </div>
    <div class="set-actions"><button class="btn btn-primary" id="setProfileSave" type="button">${ic('check', 15)} Сохранить изменения</button></div>
  </section>
  ${avail.length ? `<section class="set-card">
    <div class="set-card-title">Бейджи профиля</div>
    <div class="set-badges-list">${avail.map((b) => `<button class="set-badge${chosen.includes(b.id) ? ' active' : ''}" data-badge="${b.id}" type="button" title="${esc(b.hint)}" style="--badge-color:${b.color}"><span class="set-badge-dot"></span>${esc(b.label)}</button>`).join('')}</div>
    <p class="muted small">Нажми, чтобы показать или скрыть бейдж. Он виден в профиле у всех.</p>
  </section>` : ''}`;
}

function settingsAppearanceHtml(p, prefs, isPlus) {
  const wall = p.profile_wallpaper || '';
  return `
  <section class="set-card">
    <div class="set-card-title">Тема</div>
    <div class="set-choice-row">
      <button class="set-choice${prefs.theme !== 'light' ? ' active' : ''}" data-theme-choice="dark" type="button"><span class="set-choice-preview dark">${ic('starFill', 18)}</span><b>Тёмная</b><small>Ночная классика Voxly</small></button>
      <button class="set-choice${prefs.theme === 'light' ? ' active' : ''}" data-theme-choice="light" type="button"><span class="set-choice-preview light">${ic('sparkles', 18)}</span><b>Светлая</b><small>Дневной минимализм</small></button>
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Акцент приложения</div>
    <div class="accent-row">${WEB_ACCENTS.map((a) => `<button class="accent-dot${prefs.accent === a.id ? ' active' : ''}" data-accent="${a.id}" type="button" title="${esc(a.name)}" aria-label="${esc(a.name)}" style="--dot:${a.c};--dot2:${a.c2}"></button>`).join('')}</div>
    <p class="muted small">Цвет кнопок, активных элементов, ссылок и своих сообщений.</p>
  </section>
  <section class="set-card">
    <div class="set-card-title">Текст сообщений</div>
    <div class="segmented">${[['small', 'Мелкий'], ['normal', 'Обычный'], ['large', 'Крупный']].map(([id, label]) => `<button class="segmented-btn${prefs.textSize === id ? ' active' : ''}" data-text-size="${id}" type="button">${label}</button>`).join('')}</div>
    <div class="set-text-demo"><span>Привет! Так выглядит сообщение в чате 🎄</span></div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Гирлянды <span class="plus-hint">Unit Plus</span></div>
    ${isPlus
      ? `<div class="garland-grid">
          <button class="garland-tile${!p.garland ? ' active' : ''}" data-garland="" type="button"><span class="garland-preview">—</span><span class="gl-name">Без гирлянды</span></button>
          ${GARLANDS.map((g) => garlandTileHtml(g, p.garland)).join('')}
        </div>`
      : `<div class="lock-note">${ic('lock', 15)} Гирлянды вокруг аватарки доступны с подпиской Unit Plus.</div>`}
  </section>
  <section class="set-card">
    <div class="set-card-title">Обои профиля <span class="plus-hint">Unit Plus</span></div>
    ${isPlus
      ? `<div class="wallpaper-grid">
          <button class="wp-tile mini${!wall ? ' active' : ''}" data-set-wall="" type="button"><span style="display:grid;place-items:center;height:64px;font-size:11px;color:var(--muted)">—</span><span>Без обоев</span></button>
          ${PROFILE_WALLPAPERS.map((wp) => `<button class="wp-tile mini${wall === wp.url ? ' active' : ''}" data-set-wall="${esc(wp.url)}" type="button"><img src="${esc(wp.url)}" alt="" loading="lazy" onerror="this.remove()" /><span>${esc(wp.name)}</span></button>`).join('')}
        </div>`
      : `<div class="lock-note">${ic('lock', 15)} Обои профиля доступны с подпиской Unit Plus.</div>`}
    <p class="muted small">Гирлянда и обои применяются сразу и видны в профиле, шапке чата и списке чатов.</p>
  </section>`;
}

function settingsUxHtml(prefs) {
  return `
  <section class="set-card">
    <div class="set-card-title">Отображение</div>
    <div class="set-rows">
      ${toggleRowHtml('hideTyping', 'Скрыть «печатает…»', 'Не показывать, когда собеседник печатает', prefs.hideTyping)}
      ${toggleRowHtml('bigDayDivider', 'Крупные разделители дней', 'Заметные «Сегодня», «Вчера», даты', prefs.bigDayDivider)}
      ${toggleRowHtml('compactBubbles', 'Компактные пузыри', 'Меньше отступов внутри сообщений', prefs.compactBubbles)}
      ${toggleRowHtml('showSeconds', 'Время с секундами', 'Показывать секунды у сообщений', prefs.showSeconds)}
      ${toggleRowHtml('hideListPreview', 'Скрывать текст в списке чатов', 'Вместо сообщения в списке будет «•••»', prefs.hideListPreview)}
      ${toggleRowHtml('hideUnreadBadges', 'Скрывать счётчики непрочитанных', 'Не показывать красные бейджи справа', prefs.hideUnreadBadges)}
      ${toggleRowHtml('compactChats', 'Компактный список чатов', 'Плотнее строки в списке чатов', prefs.compactChats)}
      ${toggleRowHtml('garlandsShowOthers', 'Гирлянды собеседников', 'Показывать гирлянды других людей', !prefs.hideOthersGarlands)}
      ${toggleRowHtml('avatarRing', 'Обводка аватарок', 'Тонкое кольцо вокруг аватаров', prefs.avatarRing)}
      ${toggleRowHtml('lite', 'Лёгкий режим (слабые ПК)', 'Без размытий, теней и тяжёлых анимаций', prefs.lite)}
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Размер интерфейса</div>
    <div class="segmented">${[['small', 'Мелкий'], ['normal', 'Обычный'], ['large', 'Крупный']].map(([id, label]) => `<button class="segmented-btn${prefs.uiScale === id ? ' active' : ''}" data-ui-scale="${id}" type="button">${label}</button>`).join('')}</div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Новогоднее и режим</div>
    <div class="set-rows">
      ${toggleRowHtml('snowfall', 'Снегопад', 'Снежинки падают поверх интерфейса', prefs.snowfall)}
      ${toggleRowHtml('dnd', 'Не беспокоить', 'Не показывать уведомления', prefs.dnd)}
      ${toggleRowHtml('autoHideBar', 'Автоскрытие панели чатов', 'Компьютер: при открытом чате список чатов скрывается, вернуть — стрелка «назад» в чате', prefs.autoHideBar)}
    </div>
  </section>`;
}

function settingsNotificationsHtml(prefs) {
  const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  const permText = perm === 'granted' ? 'Разрешены' : perm === 'denied' ? 'Запрещены в системе' : perm === 'default' ? 'Ещё не запрошены' : 'Не поддерживается';
  return `
  <section class="set-card">
    <div class="set-card-title">Уведомления</div>
    <div class="set-rows">
      ${toggleRowHtml('notifications', 'Уведомления о новых сообщениях', 'Показывать пуш, когда вкладка Voxly не активна', prefs.notifications)}
    </div>
    <div class="set-inline-row">
      <span class="set-row-sub">Разрешение: <b>${esc(permText)}</b></span>
      ${perm === 'default' ? `<button class="btn btn-secondary btn-sm" id="setAskNotifyBtn" type="button">${ic('bell', 14)} Разрешить</button>` : ''}
      ${perm === 'denied' ? `<span class="muted small">Включи уведомления в системных настройках Windows.</span>` : ''}
    </div>
    <p class="muted small">Уведомления работают, пока вкладка с Voxly открыта (можно в фоне). Режим «Не беспокоить» в разделе «Удобство» их выключает.</p>
  </section>`;
}

function settingsPromoHtml() {
  return `
  <section class="set-card">
    <div class="set-card-title">Активировать промокод</div>
    <div class="set-rows">
      <div class="set-row" style="gap:8px">
        <input class="set-input" id="promoCodeInput" type="text" placeholder="ВВЕДИ ПРОМОКОД" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;text-transform:uppercase;letter-spacing:1.5px;font-weight:700" />
        <button class="btn btn-primary btn-sm" id="promoActivateBtn" type="button">Активировать</button>
      </div>
    </div>
    <div class="set-error" id="promoError" hidden></div>
    <div id="promoResult" hidden></div>
    <p class="muted small">Код даёт юниты, Unit Plus на срок и/или NFT. Один код — одна активация на аккаунт; количество активаций задаёт администратор.</p>
  </section>
  <section class="set-card">
    <div class="set-card-title">Мои активации</div>
    <div class="set-rows" id="promoHistory"><div class="empty-hint">Загружаем…</div></div>
  </section>`;
}

async function loadPromoHistory() {
  const host = document.getElementById('promoHistory');
  if (!host) return;
  try {
    const { data, error } = await sb.rpc('my_promo_activations');
    if (error) throw error;
    const rows = data || [];
    if (!rows.length) { host.innerHTML = '<div class="empty-hint">Ты пока не активировал(а) ни одного промокода.</div>'; return; }
    host.innerHTML = rows.map((r) => {
      const parts = [];
      if (Number(r.units) > 0) parts.push('+' + Number(r.units) + ' ⚡');
      if (Number(r.plus_days) > 0) parts.push('Plus на ' + Number(r.plus_days) + ' дн.');
      if (r.nft_serial != null) parts.push('NFT #' + r.nft_serial);
      const when = r.created_at ? new Date(r.created_at).toLocaleDateString('ru-RU') : '';
      return `<div class="set-row"><span class="set-row-copy"><span class="set-row-title" style="font-weight:800;letter-spacing:1px">${esc(r.code)}</span><span class="set-row-sub">${esc(parts.join(' · ') || '—')}</span></span><span class="muted small">${esc(when)}</span></div>`;
    }).join('');
  } catch (e) {
    host.innerHTML = '<div class="empty-hint">Не удалось загрузить историю.</div>';
  }
}

async function activatePromoWeb() {
  const input = document.getElementById('promoCodeInput');
  const errEl = document.getElementById('promoError');
  const resEl = document.getElementById('promoResult');
  const btn = document.getElementById('promoActivateBtn');
  if (!input || !btn) return;
  const code = String(input.value || '').trim();
  if (!code) { if (errEl) { errEl.textContent = 'Введи промокод'; errEl.hidden = false; } return; }
  if (errEl) errEl.hidden = true;
  if (resEl) resEl.hidden = true;
  btn.disabled = true;
  try {
    const { data, error } = await sb.rpc('activate_promo', { p_code: code });
    if (error) {
      const map = {
        promo_not_found: 'Такого промокода нет',
        promo_inactive: 'Промокод отключён',
        promo_exhausted: 'Промокод уже активирован максимальное число раз',
        promo_already_used: 'Ты уже активировал этот промокод',
        promo_empty: 'Введи промокод',
        promo_nft_missing: 'NFT из промокода недоступна',
        promo_nft_sold_out: 'NFT из промокода закончилась',
      };
      throw new Error(map[error.message] || error.message || 'Не удалось активировать');
    }
    const r = data || {};
    input.value = '';
    try { const { data: prof } = await sb.from('profiles').select('balance,tier,tier_until').eq('id', state.session.user.id).maybeSingle(); if (prof && state.profile) { state.profile.balance = prof.balance; state.profile.tier = prof.tier; state.profile.tier_until = prof.tier_until; } } catch (e) { /* ignore */ }
    const parts = [];
    if (Number(r.units) > 0) parts.push('+' + Number(r.units) + ' ⚡');
    if (Number(r.plus_days) > 0) parts.push('Unit Plus на ' + Number(r.plus_days) + ' дн.' + (r.plus_until ? ' (до ' + new Date(r.plus_until).toLocaleDateString('ru-RU') + ')' : ''));
    if (r.nft_token_id) parts.push('NFT «' + (r.nft_name || '') + '» #' + (r.nft_serial ?? ''));
    if (resEl) {
      resEl.hidden = false;
      resEl.innerHTML = `<div class="set-card" style="border-color:#22C55E66;margin-top:8px"><div class="set-card-title" style="color:#22C55E">Промокод ${esc(r.code || code.toUpperCase())} активирован</div><div class="set-rows">${parts.map((p) => `<div class="set-row"><span class="set-row-copy"><span class="set-row-title">${esc(p)}</span></span></div>`).join('')}</div><p class="muted small">Осталось активаций: ${Number(r.left || 0)}</p></div>`;
    }
    toast('Промокод активирован');
    void loadPromoHistory();
    const menuItem = document.querySelector('.settings-menu .settings-menu-item[data-settings-section="promo"]');
    if (menuItem) { const badge = document.createElement('span'); badge.className = 'muted small'; badge.textContent = '✓'; menuItem.appendChild(badge); }
  } catch (e) {
    if (errEl) { errEl.textContent = e?.message || 'Не удалось активировать'; errEl.hidden = false; }
    else toast(e?.message || 'Не удалось активировать');
  } finally {
    btn.disabled = false;
  }
}

function settingsPrivacyHtml() {
  const pv = settingsState.privacy;
  if (!pv) return `<section class="set-card"><div class="set-card-title">Конфиденциальность</div><div class="empty-hint">Загружаем настройки…</div></section>`;
  const sel = (key, label, hint, val) => `<label class="set-row set-row-select"><span class="set-row-copy"><span class="set-row-title">${esc(label)}</span><span class="set-row-sub">${esc(hint)}</span></span><select class="set-select" data-privacy="${esc(key)}">${[['everyone', 'Все'], ['contacts', 'Контакты'], ['nobody', 'Никто']].map(([v, t]) => `<option value="${v}"${val === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
  return `
  <section class="set-card">
    <div class="set-card-title">Кто видит и может писать</div>
    <div class="set-rows">
      ${sel('lastSeen', 'Кто видит «был(а) в сети»', 'Статус последнего визита', pv.lastSeen)}
      ${sel('profilePhoto', 'Кто видит аватар', 'Фото профиля', pv.profilePhoto)}
      ${sel('whoCanMessage', 'Кто может писать тебе', 'Личные сообщения', pv.whoCanMessage)}
      ${sel('whoCanCall', 'Кто может звонить', 'Аудио и видео звонки', pv.whoCanCall)}
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Приватность</div>
    <div class="set-rows">
      ${toggleRowHtml('pv_onlineVisible', 'Показывать, что ты в сети', 'Онлайн-статус для других людей', pv.onlineVisible)}
      ${toggleRowHtml('pv_readReceipts', 'Отчёты о прочтении', 'Собеседник видит, что ты прочитал сообщение', pv.readReceipts)}
      ${toggleRowHtml('pv_nftVisible', 'Показывать мои NFT', 'Коллекция в профиле', pv.nftVisible)}
    </div>
  </section>`;
}

function settingsDataHtml() {
  let bytes = 0;
  let keys = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      bytes += (localStorage.getItem(k) || '').length + k.length;
      keys++;
    }
  } catch {
    /* ignore */
  }
  let drafts = 0;
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    drafts = raw ? Object.keys(JSON.parse(raw)).length : 0;
  } catch {
    drafts = 0;
  }
  return `
  <section class="set-card">
    <div class="set-card-title">Локальные данные</div>
    <div class="set-stats">
      <div class="set-stat"><b>${(bytes / 1024).toFixed(1)} КБ</b><span>занято в localStorage</span></div>
      <div class="set-stat"><b>${keys}</b><span>ключей настроек и кэша</span></div>
      <div class="set-stat"><b>${drafts}</b><span>черновиков сообщений</span></div>
    </div>
    <div class="set-actions set-actions-wrap">
      <button class="btn btn-ghost btn-sm" id="setClearDrafts" type="button">${ic('trash', 14)} Очистить черновики</button>
      <button class="btn btn-ghost btn-sm" id="setResetPrefs" type="button">${ic('settings', 14)} Сбросить настройки вида</button>
    </div>
    <p class="muted small">Переписка хранится на сервере Voxly и подгружается при открытии чата. Локально — только черновики, настройки вида и лёгкий кэш.</p>
  </section>
  <section class="set-card">
    <div class="set-card-title">Хранилище</div>
    <div class="set-rows">
      <button class="set-row set-row-link" id="setOpenMyNfts" type="button"><span class="set-row-copy"><span class="set-row-title">Моя коллекция NFT</span><span class="set-row-sub">Подарки и сертификаты в профиле</span></span>${ic('gift', 16)}</button>
    </div>
  </section>`;
}

function settingsAboutHtml(isPlus) {
  const p = state.profile || {};
  return `
  <section class="set-card">
    <div class="set-card-title">О Voxly</div>
    <div class="about-brand"><img src="assets/icon.png" alt="" /><div><b>Voxly</b><div class="muted small">Настольное приложение Voxly</div></div></div>
    <div class="set-rows">
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Аккаунт</span><span class="set-row-sub">@${esc(p.handle || '')} · ${isPlus ? 'Unit Plus активен' : 'бесплатный тариф'}${p.balance !== undefined ? ' · ' + Number(p.balance || 0) + ' ⚡' : ''}</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Ссылка на профиль</span><span class="set-row-sub">localhost/user/@${esc(p.handle || '')}</span></span><button class="btn btn-ghost btn-sm" id="setCopyProfileLink" type="button">${ic('copy', 14)} Копировать</button></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Мобильное приложение</span><span class="set-row-sub">APK для Android</span></span><a class="btn btn-primary btn-sm" href="${esc(APP_DOWNLOAD_URL)}" target="_blank" rel="noopener">${ic('phone', 14)} Скачать</a></div>
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Поддержка</div>
    <p class="muted small">Напиши боту Voxly Messenger в приложении — ответим в чате. Ошибки и пожелания по приложению тоже можно отправить туда.</p>
  </section>`;
}

function wcStreamDefaults() {
  return { enabled: false, tomatoes: true, chatFilter: true, background: 'none', reminder: true, title: '', category: 'game', countdown: 3, showChat: true, showViewers: true, alerts: true, hidePersonal: false, muteSounds: false, watermark: true, tomatoLimit: 0 };
}
function wcGameDefaults() {
  return { enabled: false, autostatus: true, autoreply: false, autoreplyText: 'Сейчас в игре, отвечу позже 🙂', reminder: true, dnd: false, startMuted: false, hotkeys: true, overlay: true, compactScene: false, showTimer: true, showActivity: true, showWidgets: true, accent: 'indigo', favoriteGame: '' };
}
function wcStreamCfg() {
  const d = wcStreamDefaults();
  const out = Object.assign({}, d);
  try {
    for (const k of Object.keys(d)) {
      const raw = localStorage.getItem(k === 'background' ? 'voxly_stream_bg' : 'voxly_stream_' + k);
      if (raw == null) continue;
      if (typeof d[k] === 'boolean') out[k] = raw === '1' || raw === 'true';
      else if (typeof d[k] === 'number') { const n = Number(raw); if (!Number.isNaN(n)) out[k] = n; }
      else out[k] = raw;
    }
  } catch (e) { /* ignore */ }
  return out;
}
function wcGameCfg() {
  const d = wcGameDefaults();
  const out = Object.assign({}, d);
  try {
    for (const k of Object.keys(d)) {
      const raw = localStorage.getItem('voxly_game_' + k);
      if (raw == null) continue;
      if (typeof d[k] === 'boolean') out[k] = raw === '1' || raw === 'true';
      else out[k] = raw;
    }
  } catch (e) { /* ignore */ }
  return out;
}
function wcSaveCfg(prefix, key, value) {
  try {
    const storeKey = key === 'background' && prefix === 'voxly_stream_' ? 'voxly_stream_bg' : prefix + key;
    localStorage.setItem(storeKey, typeof value === 'boolean' ? (value ? '1' : '0') : String(value));
  } catch (e) { /* ignore */ }
}
const WC_STREAM_CATS = [['game', 'Игры'], ['chat', 'Общение'], ['creative', 'Творчество'], ['study', 'Учёба'], ['other', 'Другое']];
const WC_GAME_ACCENTS = [['indigo', 'Индиго'], ['cyan', 'Неон'], ['lime', 'Лайм'], ['pink', 'Розовый']];
const WC_BG_IDS = ['none', 'blur', 'gradient', 'stars'];

function wcToggleRow(label, sub, attr, key, val, disabled) {
  const inp = disabled || !attr
    ? '<input type="checkbox" checked disabled />'
    : '<input type="checkbox" ' + attr + '="' + key + '"' + (val ? ' checked' : '') + ' />';
  return '<div class="set-row"><span class="set-row-copy"><span class="set-row-title">' + label + '</span><span class="set-row-sub">' + sub + '</span></span><span class="switch">' + inp + '<span class="switch-ui"></span></span></div>';
}
function wcSelectRow(label, sub, attr, key, val, options) {
  const opts = options.map(([v, txt]) => '<option value="' + esc(String(v)) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(txt) + '</option>').join('');
  return '<div class="set-row"><span class="set-row-copy"><span class="set-row-title">' + label + '</span><span class="set-row-sub">' + sub + '</span></span><select ' + attr + '="' + key + '" style="padding:4px 8px;border-radius:8px;background:var(--surface2,#1a1a2a);color:inherit">' + opts + '</select></div>';
}
function wcTextRow(label, sub, attr, key, val, ph) {
  return '<div class="set-row"><span class="set-row-copy"><span class="set-row-title">' + label + '</span><span class="set-row-sub">' + sub + '</span></span><input type="text" ' + attr + '="' + key + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '" maxlength="120" style="padding:5px 8px;border-radius:8px;background:var(--surface2,#1a1a2a);color:inherit;border:1px solid var(--border,#333);width:190px" /></div>';
}

function settingsStreamModeHtml(p, isPlus) {
  if (!isPlus) return '<section class="set-card"><div class="set-card-title">Стримовый режим</div><p class="muted small">Доступно только с подпиской Voxly Plus.</p></section>';
  const st = (window.__streamSettings = wcStreamCfg());
  const isCustomBg = WC_BG_IDS.indexOf(String(st.background || 'none')) < 0;
  const bgSelect = '<select id="setStreamBg" style="padding:4px 8px;border-radius:8px;background:var(--surface2,#1a1a2a);color:inherit">' +
    '<option value="none"' + (!isCustomBg && st.background === 'none' ? ' selected' : '') + '>Нет</option>' +
    '<option value="blur"' + (!isCustomBg && st.background === 'blur' ? ' selected' : '') + '>Размытие</option>' +
    '<option value="gradient"' + (!isCustomBg && st.background === 'gradient' ? ' selected' : '') + '>Градиент</option>' +
    '<option value="stars"' + (!isCustomBg && st.background === 'stars' ? ' selected' : '') + '>Звёзды</option>' +
    '<option value="__custom"' + (isCustomBg ? ' selected' : '') + '>Своя картинка</option></select>';
  return '<section class="set-card">' +
    '<div class="set-card-title">Стримовый режим <span class="plus-pill">Plus</span></div>' +
    '<div class="set-rows">' +
    wcToggleRow('Стримовый режим', 'Включить стрим на сервере', 'data-stream', 'enabled', st.enabled) +
    wcTextRow('Название эфира', 'Показывается на сцене стрима', 'data-stream-text', 'title', st.title, 'Например: Вечерний стрим') +
    wcSelectRow('Категория', 'Тема эфира', 'data-stream-select', 'category', st.category, WC_STREAM_CATS) +
    wcSelectRow('Отсчёт перед эфиром', 'Обратный отсчёт перед демкой экрана', 'data-stream-select', 'countdown', st.countdown, [[0, 'Выкл'], [3, '3 сек'], [5, '5 сек'], [10, '10 сек']]) +
    wcToggleRow('Помидоры', 'Зрители могут закидать стрим помидорами', 'data-stream', 'tomatoes', st.tomatoes) +
    wcSelectRow('Лимит помидоров', 'Сколько помидоров обрабатывать в минуту', 'data-stream-select', 'tomatoLimit', st.tomatoLimit, [[0, 'Без лимита'], [5, '5/мин'], [10, '10/мин'], [20, '20/мин']]) +
    wcToggleRow('ИИ-фильтр чата', 'Следит за матами в чате стрима', 'data-stream', 'chatFilter', st.chatFilter) +
    wcToggleRow('Оповещения о зрителях', 'Всплывает, когда кто-то зашёл на стрим', 'data-stream', 'alerts', st.alerts) +
    wcToggleRow('Счётчик зрителей', 'Показывать количество людей на сцене', 'data-stream', 'showViewers', st.showViewers) +
    wcToggleRow('Чат на сцене', 'Строка последнего сообщения на сцене', 'data-stream', 'showChat', st.showChat) +
    wcToggleRow('Тихий стрим', 'Анти-крик: громкие вопли приглушаются (всегда включён)', '', '', true, true) +
    wcToggleRow('Скрывать личные данные', 'Как Streamer Mode в Discord: прячет e-mail и личные поля', 'data-stream', 'hidePersonal', st.hidePersonal) +
    wcToggleRow('Тихие уведомления', 'Без звука и вибрации, пока идёт стрим', 'data-stream', 'muteSounds', st.muteSounds) +
    wcToggleRow('Водяной знак Voxly', 'Логотип на сцене стрима', 'data-stream', 'watermark', st.watermark) +
    wcToggleRow('Напоминание об отдыхе', 'Каждые 40 минут — пора отдохнуть', 'data-stream', 'reminder', st.reminder) +
    '<div class="set-row"><span class="set-row-copy"><span class="set-row-title">Задний фон веб-камеры</span><span class="set-row-sub">Заменяет фон, когда демка выключена</span></span>' + bgSelect + '</div>' +
    '<div class="set-row"><span class="set-row-copy"><span class="set-row-title">Своя картинка фона</span><span class="set-row-sub">URL изображения для фона веб-камеры</span></span><input type="text" id="setStreamBgUrl" value="' + esc(isCustomBg ? String(st.background) : '') + '" placeholder="https://…/bg.jpg" style="padding:5px 8px;border-radius:8px;background:var(--surface2,#1a1a2a);color:inherit;border:1px solid var(--border,#333);width:190px" /></div>' +
    '</div>' +
    '<p class="muted small">Работает только в голосовых комнатах серверов. Задний фон веб-камеры заменяет фон, когда демка выключена.</p>' +
    '</section>';
}
function settingsGameModeHtml(p) {
  const g = (window.__gameSettings = wcGameCfg());
  return '<section class="set-card">' +
    '<div class="set-card-title">Игровой режим</div>' +
    '<div class="set-rows">' +
    wcToggleRow('Игровой режим', 'Сцена сервера и виджеты', 'data-game', 'enabled', g.enabled) +
    wcToggleRow('Игровой оверлей', 'Панель сцены и говорящих поверх комнаты', 'data-game', 'overlay', g.overlay) +
    wcToggleRow('Компактная сцена', 'Только маленькие аватарки участников', 'data-game', 'compactScene', g.compactScene) +
    wcToggleRow('Таймер игры', 'Показывать «играю уже …» в комнате', 'data-game', 'showTimer', g.showTimer) +
    wcToggleRow('Название игры на сцене', 'Показывать, во что играешь, в комнате', 'data-game', 'showActivity', g.showActivity) +
    wcToggleRow('Мини-виджеты', 'Говорящие, чат, блокнот, таймер, переводчик', 'data-game', 'showWidgets', g.showWidgets) +
    wcSelectRow('Подсветка сцены', 'Цвет игровой сцены', 'data-game-select', 'accent', g.accent, WC_GAME_ACCENTS) +
    wcToggleRow('Входить с выключенным микрофоном', 'Автоматически мьютиться при входе в комнату', 'data-game', 'startMuted', g.startMuted) +
    wcToggleRow('Игровые хоткеи', 'Shift+2/A/1/0+T/3 — виджеты, Ctrl+0+Z+O — отдых', 'data-game', 'hotkeys', g.hotkeys) +
    wcToggleRow('Статус «играет в …»', 'Показывать в профиле, во что играешь (определяется автоматически в приложении)', 'data-game', 'autostatus', g.autostatus) +
    wcTextRow('Любимая игра', 'Для быстрого статуса «играет в …»', 'data-game-text', 'favoriteGame', g.favoriteGame, 'Например: Dota 2') +
    wcToggleRow('Не беспокоить в игре', 'Без звука и вибрации от сообщений и звонков', 'data-game', 'dnd', g.dnd) +
    wcToggleRow('Автоответчик', 'Отвечать за тебя, пока играешь', 'data-game', 'autoreply', g.autoreply) +
    wcTextRow('Текст автоответчика', 'Что отвечать, пока играешь', 'data-game-text', 'autoreplyText', g.autoreplyText, 'Сейчас в игре…') +
    wcToggleRow('Напоминание об отдыхе', 'Каждые 40 минут — пора отдохнуть', 'data-game', 'reminder', g.reminder) +
    '</div>' +
    '<p class="muted small">Доступно всем. Работает в голосовых комнатах серверов.</p>' +
    '</section>';
}

function renderSettings() {
  const host = document.getElementById('settingsPage');
  if (!host) return;
  const p = state.profile || {};
  const isPlus = String(p.tier || '') === 'unit_plus';
  const prefs = getWebPrefs();
  const sec = settingsState.section;
  const activeMeta = SETTINGS_SECTIONS.find((s) => s.id === sec) || SETTINGS_SECTIONS[0];
  let content = '';
  if (sec === 'profile') content = settingsProfileHtml(p, isPlus);
  else if (sec === 'streammode') content = settingsStreamModeHtml(p, isPlus);
  else if (sec === 'gamemode') content = settingsGameModeHtml(p);
  else if (sec === 'appearance') content = settingsAppearanceHtml(p, prefs, isPlus);
  else if (sec === 'ux') content = settingsUxHtml(prefs);
  else if (sec === 'notifications') content = settingsNotificationsHtml(prefs);
  else if (sec === 'privacy') content = settingsPrivacyHtml();
  else if (sec === 'promo') content = settingsPromoHtml();
  else if (sec === 'apps') content = window.__vxApps?.settingsHtml('apps') || '';
  else if (sec === 'dev') content = window.__vxApps?.settingsHtml('dev') || '';
  else if (sec === 'data') content = settingsDataHtml();
  else content = settingsAboutHtml(isPlus);
  host.innerHTML = `<div class="settings-shell">
    <header class="settings-top">
      <button class="icon-btn" id="settingsBackBtn" type="button" aria-label="Назад в чаты" title="Назад в чаты">${ic('arrowLeft', 18)}</button>
      <div class="settings-top-title"><span class="settings-logo">${ic('settings', 15)}</span> Личный кабинет</div>
      <button class="icon-btn" id="settingsCloseBtn" type="button" aria-label="Закрыть" title="Закрыть">${ic('x', 18)}</button>
    </header>
    <div class="settings-layout">
      <aside class="settings-nav">
        <button class="settings-user" data-settings-myprofile type="button" title="Открыть мой профиль">
          ${avatarHtml(p, 52)}
          <span class="settings-user-meta">
            <span class="settings-user-name">${esc(p.name || p.handle || 'Профиль')}</span>
            <span class="settings-user-handle">@${esc(p.handle || '')}</span>
            <span class="settings-user-badges">${isPlus ? '<span class="plus-pill">Unit Plus</span>' : ''}<span class="balance-mini">${ic('bolt', 11)} ${Number(p.balance || 0)}</span></span>
          </span>
        </button>
        <nav class="settings-menu">
          ${SETTINGS_SECTIONS.map((s) => `<button class="settings-menu-item${s.id === sec ? ' active' : ''}" data-settings-section="${s.id}" type="button"><span class="settings-menu-ico">${ic(s.icon, 17)}</span><span>${s.label}</span></button>`).join('')}
        </nav>
        <button class="settings-menu-item danger settings-logout" id="settingsLogoutBtn" type="button"><span class="settings-menu-ico">${ic('leave', 17)}</span><span>Выйти из аккаунта</span></button>
        <div class="settings-nav-foot">Voxly · 2026</div>
      </aside>
      <main class="settings-content" id="settingsContent">
        <div class="settings-content-head"><h2>${esc(activeMeta.label)}</h2></div>
        ${content}
      </main>
    </div>
  </div>`;
  bindSettings();
  window.__vxApps?.afterRender(host, sec);
}

function bindSettings() {
  const host = document.getElementById('settingsPage');
  if (!host) return;
  $('#settingsBackBtn', host)?.addEventListener('click', () => closeSettings());
  $('#settingsCloseBtn', host)?.addEventListener('click', () => closeSettings());
  host.querySelectorAll('[data-settings-section]').forEach((b) =>
    b.addEventListener('click', () => {
      settingsState.section = b.getAttribute('data-settings-section');
      renderSettings();
      if (settingsState.section === 'privacy') void loadPrivacySettings();
      window.__vxApps?.onSection(settingsState.section);
    }),
  );
  $('#settingsLogoutBtn', host)?.addEventListener('click', () => {
    closeSettings();
    void doLogout();
  });
  host.querySelector('[data-settings-myprofile]')?.addEventListener('click', () => {
    closeSettings();
    void openProfileModal(state.session.user.id);
  });
  $('#setOpenMyProfile', host)?.addEventListener('click', () => {
    closeSettings();
    void openProfileModal(state.session.user.id);
  });
  if (settingsState.section === 'promo') {
    loadPromoHistory();
    $('#promoActivateBtn', host)?.addEventListener('click', () => void activatePromoWeb());
    $('#promoCodeInput', host)?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void activatePromoWeb(); } });
  }
  $('#setOpenMyNfts', host)?.addEventListener('click', () => {
    closeSettings();
    void openProfileModal(state.session.user.id);
  });
  $('#setProfileSave', host)?.addEventListener('click', () => void saveProfileFromSettings());
  $('#setAvatarInput', host)?.addEventListener('change', (e) => void uploadAvatarFromSettings(e.target.files?.[0]));
  host.querySelectorAll('[data-badge]').forEach((b) => b.addEventListener('click', () => void toggleBadgeFromSettings(b.getAttribute('data-badge'))));
  const bgSel = host.querySelector('#setStreamBg'); if (bgSel) {
    const curBg = String(wcStreamCfg().background || 'none');
    bgSel.value = WC_BG_IDS.indexOf(curBg) < 0 ? '__custom' : curBg;
    bgSel.addEventListener('change', () => {
      if (bgSel.value === '__custom') {
        const u = host.querySelector('#setStreamBgUrl');
        const url = u && u.value.trim() ? u.value.trim() : 'none';
        wcSaveCfg('voxly_stream_', 'background', url);
      } else wcSaveCfg('voxly_stream_', 'background', bgSel.value);
      window.__streamSettings = wcStreamCfg();
    });
  }
  const bgUrl = host.querySelector('#setStreamBgUrl'); if (bgUrl) bgUrl.addEventListener('change', () => { const v = bgUrl.value.trim(); if (v) wcSaveCfg('voxly_stream_', 'background', v); window.__streamSettings = wcStreamCfg(); });
  host.querySelectorAll('[data-stream]').forEach((c) => c.addEventListener('change', () => { const k = c.getAttribute('data-stream'); wcSaveCfg('voxly_stream_', k, c.checked); window.__streamSettings = wcStreamCfg(); }));
  host.querySelectorAll('[data-game]').forEach((c) => c.addEventListener('change', () => { const k = c.getAttribute('data-game'); wcSaveCfg('voxly_game_', k, c.checked); window.__gameSettings = wcGameCfg(); }));
  host.querySelectorAll('[data-stream-select]').forEach((s) => s.addEventListener('change', () => { const k = s.getAttribute('data-stream-select'); const v = /^\d+$/.test(s.value) ? Number(s.value) : s.value; wcSaveCfg('voxly_stream_', k, v); window.__streamSettings = wcStreamCfg(); }));
  host.querySelectorAll('[data-game-select]').forEach((s) => s.addEventListener('change', () => { const k = s.getAttribute('data-game-select'); wcSaveCfg('voxly_game_', k, s.value); window.__gameSettings = wcGameCfg(); }));
  host.querySelectorAll('[data-stream-text]').forEach((i) => i.addEventListener('change', () => { const k = i.getAttribute('data-stream-text'); wcSaveCfg('voxly_stream_', k, i.value.trim().slice(0, 60)); window.__streamSettings = wcStreamCfg(); }));
  host.querySelectorAll('[data-game-text]').forEach((i) => i.addEventListener('change', () => { const k = i.getAttribute('data-game-text'); wcSaveCfg('voxly_game_', k, i.value.trim().slice(0, 120)); window.__gameSettings = wcGameCfg(); }));
  host.querySelectorAll('[data-theme-choice]').forEach((b) =>
    b.addEventListener('click', () => {
      setWebPrefs({ theme: b.getAttribute('data-theme-choice') });
      renderSettings();
    }),
  );
  host.querySelectorAll('[data-accent]').forEach((b) =>
    b.addEventListener('click', () => {
      setWebPrefs({ accent: b.getAttribute('data-accent') });
      renderSettings();
    }),
  );
  host.querySelectorAll('[data-text-size]').forEach((b) =>
    b.addEventListener('click', () => {
      setWebPrefs({ textSize: b.getAttribute('data-text-size') });
      renderSettings();
    }),
  );
  host.querySelectorAll('[data-ui-scale]').forEach((b) =>
    b.addEventListener('click', () => {
      setWebPrefs({ uiScale: b.getAttribute('data-ui-scale') });
      renderSettings();
    }),
  );
  host.querySelectorAll('[data-garland]').forEach((b) => b.addEventListener('click', () => void settingsApplyGarland(b.getAttribute('data-garland') || '')));
  host.querySelectorAll('[data-set-wall]').forEach((b) => b.addEventListener('click', () => void settingsApplyWall(b.getAttribute('data-set-wall') || '')));
  host.querySelectorAll('[data-pref]').forEach((cb) => cb.addEventListener('change', () => onSettingsPrefToggle(cb.getAttribute('data-pref'), cb.checked)));
  host.querySelectorAll('[data-privacy]').forEach((selEl) => selEl.addEventListener('change', () => void savePrivacyPatch({ [selEl.getAttribute('data-privacy')]: selEl.value })));
  $('#setAskNotifyBtn', host)?.addEventListener('click', async () => {
    try {
      await Notification.requestPermission();
    } catch {
      /* ignore */
    }
    renderSettings();
  });
  $('#setClearDrafts', host)?.addEventListener('click', () => {
    try {
      localStorage.removeItem(DRAFTS_KEY);
    } catch {
      /* ignore */
    }
    renderSettings();
    toast('Черновики очищены');
  });
  $('#setResetPrefs', host)?.addEventListener('click', () => {
    setWebPrefs({ ...WEB_PREFS_DEFAULT });
    renderSettings();
    toast('Настройки вида сброшены');
  });
  $('#setCopyProfileLink', host)?.addEventListener('click', async () => {
    const link = 'https://localhost/user/@' + (state.profile?.handle || '');
    try {
      await navigator.clipboard.writeText(link);
      toast('Ссылка скопирована');
    } catch {
      toast(link);
    }
  });
}

function syncActiveChatGarland(gid) {
  const act = state.activeChat;
  if (!act || !state.profile) return;
  if (act.isGroup || act.isCommunity || act.isChannel) return;
  act.garland = gid || null;
  const uid = state.session && state.session.user ? state.session.user.id : null;
  const selfMember = uid ? state.chatMembers.get(uid) : null;
  if (selfMember) selfMember.garland = gid || null;
  renderChatPaneHeaderOnly();
}

async function settingsApplyGarland(gid) {
  try {
    const { error } = await sb.rpc('set_my_garland', { p_garland: gid || '' });
    if (error) throw error;
    state.profile.garland = gid || null;
    syncActiveChatGarland(gid || null);
    toast(gid ? `Гирлянда: ${garlandById(gid)?.name || gid}` : 'Гирлянда убрана');
    renderTopbar();
    renderChatsList();
    renderSettings();
  } catch (e) {
    toast(e?.message || 'Не удалось сохранить гирлянду', 'error');
  }
}

async function settingsApplyWall(url) {
  try {
    const { error } = await sb.rpc('set_profile_wallpaper', { p_url: url || '' });
    if (error) throw error;
    const prevUrl = state.profile.profile_wallpaper || null;
    state.profile.profile_wallpaper = url || null;
    toast(url ? 'Обои профиля обновлены' : 'Обои профиля убраны');
    renderTopbar();
    renderChatsList();
    renderSettings();
    if (prevUrl && prevUrl !== (url || null)) void sb.rpc('set_profile_wallpaper', { p_url: prevUrl });
  } catch (e) {
    toast(e?.message || 'Не удалось сохранить обои', 'error');
  }
}

async function saveProfileFromSettings() {
  const uid = state.session.user.id;
  const name = ($('#setName')?.value || '').trim();
  const handle = stripAt($('#setHandle')?.value || '').trim().toLowerCase();
  const bio = ($('#setBio')?.value || '').trim();
  if (!name) return toast('Введи имя', 'error');
  if (!/^[a-z0-9_]{3,32}$/.test(handle)) return toast('Юзернейм: 3–32 символа, латиница, цифры и _', 'error');
  const btn = $('#setProfileSave');
  if (btn) btn.disabled = true;
  try {
    const { error } = await sb.from('profiles').update({ name, handle, bio }).eq('id', uid);
    if (error) throw error;
    state.profile = await fetchMyProfile(uid);
    toast('Профиль сохранён');
    renderTopbar();
    renderChatsList();
    renderSettings();
  } catch (e) {
    toast(e?.message || 'Не удалось сохранить профиль', 'error');
  } finally {
    const b = $('#setProfileSave');
    if (b) b.disabled = false;
  }
}

async function uploadAvatarFromSettings(file) {
  if (!file) return;
  const uid = state.session.user.id;
  try {
    if (file.size > 6 * 1024 * 1024) return toast('Файл слишком большой (до 6 МБ)', 'error');
    const extMatch = /\.(png|webp|gif|jpe?g)$/i.exec(file.name || '');
    const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
    const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    const named = new File([file], `avatar-${Date.now()}.${ext}`, { type: mime });
    toast('Загружаем аватар…');
    const avatarUrl = await uploadToStorage('avatars', uid, named);
    const { error } = await sb.from('profiles').update({ avatar_url: avatarUrl }).eq('id', uid);
    if (error) throw error;
    state.profile = await fetchMyProfile(uid);
    toast('Аватар обновлён');
    renderTopbar();
    renderChatsList();
    renderSettings();
  } catch (e) {
    toast(e?.message || 'Не удалось загрузить аватар', 'error');
  }
}

async function toggleBadgeFromSettings(id) {
  const p = state.profile || {};
  const avail = settingsBadgesAvailable(p);
  const ids = avail.map((b) => b.id);
  let chosen = settingsBadgesChosen(p, avail);
  chosen = chosen.includes(id) ? chosen.filter((b) => b !== id) : [...chosen, id];
  try {
    const { error } = await sb.rpc('set_my_badges', { p_badges: chosen });
    if (error) throw error;
    p.badges = chosen;
    toast('Бейджи обновлены');
    renderTopbar();
    renderSettings();
  } catch (e) {
    toast(e?.message || 'Не удалось сохранить бейджи', 'error');
  }
}

function onSettingsPrefToggle(key, checked) {
  if (key === 'garlandsShowOthers') {
    setWebPrefs({ hideOthersGarlands: !checked });
    renderChatsList();
    if (state.activeChat) renderChatPaneHeaderOnly();
    return;
  }
  if (key === 'notifications') {
    setWebPrefs({ notifications: checked });
    if (checked) {
      try {
        if (typeof Notification !== 'undefined' && Notification.permission === 'default') void Notification.requestPermission();
      } catch {
        /* ignore */
      }
    }
    try {
      void sb.rpc('set_notifications_enabled', { p_enabled: checked }).catch(() => {});
    } catch {
      /* ignore */
    }
    renderSettings();
    return;
  }
  if (key === 'dnd') {
    setWebPrefs({ dnd: checked });
    try {
      void sb.rpc('set_dnd', { p_on: checked }).catch(() => {});
    } catch {
      /* ignore */
    }
    return;
  }
  if (key.startsWith('pv_')) {
    const map = { pv_onlineVisible: 'onlineVisible', pv_readReceipts: 'readReceipts', pv_nftVisible: 'nftVisible' };
    if (map[key]) void savePrivacyPatch({ [map[key]]: checked });
    return;
  }
  setWebPrefs({ [key]: checked });
  if (['hideListPreview', 'hideUnreadBadges', 'compactChats', 'hideOthersGarlands'].includes(key)) renderChatsList();
  if (['bigDayDivider', 'compactBubbles', 'showSeconds'].includes(key)) renderMessages();
}

function renderChatPaneHeaderOnly() {
  // Перерисовать шапку активного чата, не сбрасывая ввод сообщения
  const chat = state.activeChat;
  const pane = $('#chatPane');
  if (!chat || !pane) return;
  const header = pane.querySelector('.chat-header');
  if (!header) return;
  const input = $('#messageInput');
  const draft = input ? input.value : null;
  renderChatPane();
  if (draft !== null) {
    const inp = $('#messageInput');
    if (inp) inp.value = draft;
  }
}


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
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.session) {
      if (state.activeChat) void refreshActiveChat();
      void reloadChats().then(() => { if (state.sidebarTab !== 'servers' || !state.server) renderChatsList(); updateTitle(); }).catch(() => {});
    }
  });
  await route();
}

/* ================= WebRTC звонки и демка (веб + десктоп) ================= */
const wc = { call: null, pc: null, local: null, remote: null, screen: null, outgoingVideo: null, screenCanvas: null, room: null, to: null, isCaller: false, muted: false, camOn: true, sharing: false, seq: 0, poll: null, ringPoll: null, channel: null, iceQ: [], remoteSet: false, bgCleanup: null };

function wcEl() { return document.getElementById('wcOverlay'); }
function wcGetBg() { return String(wcStreamCfg().background || 'none'); }

function wcRender(stateText) {
  let el = wcEl();
  if (!el) {
    el = document.createElement('div');
    el.id = 'wcOverlay';
    el.className = 'wc-overlay';
    el.innerHTML = '<div class="wc-box">' +
      '<div class="wc-title" id="wcTitle">Звонок</div>' +
      '<div class="wc-videos"><video id="wcRemote" autoplay playsinline></video><video id="wcLocal" autoplay playsinline muted></video><div id="wcWatermark" style="display:none;position:absolute;right:12px;bottom:12px;font-size:11px;font-weight:800;letter-spacing:1px;color:rgba(255,255,255,.55);pointer-events:none">VOXLY</div></div>' +
      '<div class="wc-status" id="wcStatus"></div>' +
      '<div class="wc-controls" id="wcControls"></div>' +
      '</div>';
    document.body.appendChild(el);
  }
  const st = document.getElementById('wcStatus');
  if (st && stateText) st.textContent = stateText;
  const wcfg = wcStreamCfg();
  const wt = document.getElementById('wcWatermark');
  if (wt) wt.style.display = (wcfg.enabled && wcfg.watermark) ? '' : 'none';
  if (wcfg.enabled && wcfg.title) { const ttl = document.getElementById('wcTitle'); if (ttl && stateText && stateText.indexOf('Соединение') === 0) ttl.textContent = 'Звонок · ' + wcfg.title; }
  const ctr = document.getElementById('wcControls');
  if (!ctr) return;
  const b = (id, txt, cls) => '<button type="button" class="wc-btn ' + (cls || '') + '" data-wc="' + id + '">' + txt + '</button>';
  if (wc.call && wc.call.status === 'ringing' && !wc.isCaller) {
    ctr.innerHTML = b('accept', 'Ответить', 'ok') + b('decline', 'Отклонить', 'bad');
  } else if (wc.call && wc.call.status === 'ringing' && wc.isCaller) {
    ctr.innerHTML = b('end', 'Отмена', 'bad');
  } else if (wc.room) {
    ctr.innerHTML = b('mute', wc.muted ? 'Вкл. микрофон' : 'Выкл. микрофон') + b('cam', wc.camOn ? 'Выкл. камеру' : 'Вкл. камеру') + b('screen', wc.sharing ? 'Стоп демку' : 'Демка') + b('end', 'Завершить', 'bad');
  } else {
    ctr.innerHTML = '';
  }
  ctr.querySelectorAll('[data-wc]').forEach((btn) => btn.addEventListener('click', () => {
    const a = btn.getAttribute('data-wc');
    if (a === 'accept') void wcAccept();
    else if (a === 'decline') void wcDecline();
    else if (a === 'end') void wcEnd();
    else if (a === 'mute') wcToggleMute();
    else if (a === 'cam') wcToggleCam();
    else if (a === 'screen') void wcToggleScreen();
  }));
}

async function wcSend(to, kind, payload) {
  if (!wc.room) return;
  try { await sb.rpc('call_signal_send', { p_room: wc.room, p_to: to ?? null, p_kind: kind, p_payload: payload || {} }); } catch (e) { /* ignore */ }
}

function wcAttachVideo() {
  const rem = document.getElementById('wcRemote');
  const loc = document.getElementById('wcLocal');
  if (rem && wc.remote) { rem.srcObject = wc.remote; void rem.play().catch(() => {}); }
  if (loc && wc.local) loc.srcObject = wc.local;
}

async function wcStartMedia(callId, video) {
  wc.room = callId;
  wc.remoteSet = false;
  wc.iceQ = [];
  try { await sb.rpc('call_join', { p_room: callId, p_kind: 'dm', p_chat: null, p_channel: null, p_host: !!wc.isCaller }); } catch (e) { /* ignore */ }
  try {
    wc.local = await navigator.mediaDevices.getUserMedia({ audio: true, video: video ? { facingMode: 'user' } : false });
  } catch (e) {
    if (video) {
      try { wc.local = await navigator.mediaDevices.getUserMedia({ audio: true, video: false }); } catch (e2) { toast('Нет доступа к микрофону', 'error'); await wcEnd(); return; }
    } else { toast('Нет доступа к микрофону', 'error'); await wcEnd(); return; }
  }
  wc.pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  wc.pc.onicecandidate = (ev) => { if (ev.candidate) void wcSend(wc.to, 'ice', { candidate: ev.candidate.candidate, sdpMid: ev.candidate.sdpMid, sdpMLineIndex: ev.candidate.sdpMLineIndex }); };
  wc.pc.ontrack = (ev) => {
    if (ev.streams && ev.streams[0]) wc.remote = ev.streams[0];
    else { if (!wc.remote) wc.remote = new MediaStream(); wc.remote.addTrack(ev.track); }
    wcAttachVideo();
  };
  wc.pc.onconnectionstatechange = () => {
    const st = wc.pc && wc.pc.connectionState;
    if (st === 'connected') wcRender('Соединение установлено');
    if (st === 'disconnected' || st === 'failed' || st === 'closed') { if (wc.room) void wcEnd(true); }
  };
  wc.local.getTracks().forEach((t) => wc.pc.addTrack(t, wc.local));
  wc.muted = false; wc.camOn = true; wc.sharing = false;
  wcRender('Подключение…');
  wcAttachVideo();
  // подаём свой cameras-поток: если выбран фон веб-камеры — обрабатываем через canvas
  const camTrack = wc.local.getVideoTracks()[0];
  if (camTrack) { try { wcApplyBg(camTrack); } catch (e) { /* ignore */ } }
  if (!wc.poll) wc.poll = setInterval(() => { void wcPollSignals(); }, 450);
  if (wc.isCaller) {
    setTimeout(() => { void wcMakeOffer(); }, 400);
  }
}

async function wcMakeOffer() {
  if (!wc.pc) return;
  try {
    const offer = await wc.pc.createOffer();
    await wc.pc.setLocalDescription(offer);
    await wcSend(wc.to, 'offer', { sdp: offer.sdp });
    wcRender('Ожидание ответа…');
  } catch (e) { /* ignore */ }
}

async function wcPollSignals() {
  if (!wc.room) return;
  let rows = [];
  try { const { data } = await sb.rpc('call_signals_since', { p_room: wc.room, p_after: wc.seq }); rows = Array.isArray(data) ? data : []; } catch (e) { return; }
  const me = state.session && state.session.user && state.session.user.id;
  for (const r of rows) {
    const id = Number(r.id);
    if (id > wc.seq) wc.seq = id;
    if (!r || r.from === me) continue;
    const p = r.payload || {};
    if (r.kind === 'offer' && wc.pc) {
      try {
        await wc.pc.setRemoteDescription({ type: 'offer', sdp: p.sdp });
        wc.remoteSet = true;
        const ans = await wc.pc.createAnswer();
        await wc.pc.setLocalDescription(ans);
        await wcSend(wc.to, 'answer', { sdp: ans.sdp });
        await wcFlushIce();
      } catch (e) { /* ignore */ }
    } else if (r.kind === 'answer' && wc.pc) {
      try { await wc.pc.setRemoteDescription({ type: 'answer', sdp: p.sdp }); wc.remoteSet = true; await wcFlushIce(); } catch (e) { /* ignore */ }
    } else if (r.kind === 'ice' && wc.pc) {
      const cand = { candidate: p.candidate, sdpMid: p.sdpMid ?? null, sdpMLineIndex: p.sdpMLineIndex ?? null };
      if (wc.remoteSet) { try { await wc.pc.addIceCandidate(cand); } catch (e) { /* ignore */ } }
      else wc.iceQ.push(cand);
    } else if (r.kind === 'end' || r.kind === 'decline') {
      await wcEnd(true);
    }
  }
}

async function wcFlushIce() {
  if (!wc.pc) return;
  const q = wc.iceQ.splice(0);
  for (const c of q) { try { await wc.pc.addIceCandidate(c); } catch (e) { /* ignore */ } }
}

function wcSubscribeIncoming() {
  const uid = state.session && state.session.user && state.session.user.id;
  if (!uid || wc.channel) return;
  wc.channel = sb.channel('wc-calls-' + uid)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'calls', filter: 'callee_id=eq.' + uid }, (payload) => {
      const c = payload && payload.new;
      if (c && c.status === 'ringing') wcIncoming(c);
    })
    .subscribe();
}

const wcPeerNames = {};
async function wcLoadPeerName(uid) {
  if (!uid || wcPeerNames[uid]) return wcPeerNames[uid];
  try { const { data } = await sb.from('profiles').select('name,handle').eq('id', uid).maybeSingle(); if (data) wcPeerNames[uid] = data.name || ('@' + (data.handle || '')); } catch (e) { /* ignore */ }
  return wcPeerNames[uid] || 'Собеседник';
}

async function wcIncoming(call) {
  if (wc.call || wc.room) return;
  wc.call = call; wc.isCaller = false; wc.to = call.caller_id; wc.room = null; wc.seq = 0;
  const nm = await wcLoadPeerName(call.caller_id);
  wcRender((call.type === 'video' ? 'Видеозвонок' : 'Звонок') + ' от ' + nm);
  const t = document.getElementById('wcTitle'); if (t) t.textContent = (call.type === 'video' ? 'Видеозвонок' : 'Звонок') + ' от ' + nm;
}

async function wcStartCall(peerId, video) {
  if (!state.session || wc.call || wc.room) return;
  try {
    const uid = state.session.user.id;
    const { data: created, error } = await sb.from('calls').insert({ caller_id: uid, callee_id: peerId, type: video ? 'video' : 'audio' }).select('*').single();
    if (error || !created) throw error || new Error('Не удалось создать звонок');
    wc.call = created; wc.isCaller = true; wc.to = peerId; wc.room = null; wc.seq = 0;
    const nm = await wcLoadPeerName(peerId);
    const t = document.getElementById('wcTitle'); wcRender('Вызов: ' + nm); if (t) t.textContent = 'Звонок: ' + nm;
    if (wc.ringPoll) clearInterval(wc.ringPoll);
    wc.ringPoll = setInterval(async () => {
      try {
        const { data: row } = await sb.from('calls').select('*').eq('id', created.id).maybeSingle();
        if (!row) return;
        if (row.status === 'active') {
          clearInterval(wc.ringPoll); wc.ringPoll = null; wc.call = row;
          await wcStartMedia(created.id, created.type === 'video');
        } else if (row.status === 'rejected' || row.status === 'ended') {
          clearInterval(wc.ringPoll); wc.ringPoll = null;
          await wcEnd(true);
        }
      } catch (e) { /* ignore */ }
    }, 700);
  } catch (e) { toast(e && e.message ? e.message : 'Не удалось позвонить', 'error'); }
}

async function wcAccept() {
  if (!wc.call) return;
  try {
    await sb.from('calls').update({ status: 'active', updated_at: new Date().toISOString() }).eq('id', wc.call.id);
    const video = wc.call.type === 'video';
    wc.call = { ...wc.call, status: 'active' };
    wc.seq = 0;
    await wcStartMedia(wc.call.id, video);
  } catch (e) { /* ignore */ }
}

async function wcDecline() {
  if (!wc.call) return;
  try { await sb.from('calls').update({ status: 'rejected', updated_at: new Date().toISOString() }).eq('id', wc.call.id); } catch (e) { /* ignore */ }
  await wcEnd(true);
}

function wcToggleMute() {
  wc.muted = !wc.muted;
  if (wc.local) wc.local.getAudioTracks().forEach((t) => { t.enabled = !wc.muted; });
  if (wc.room) void wcSend(wc.to, 'mute', { muted: wc.muted });
  wcRender();
}

function wcToggleCam() {
  wc.camOn = !wc.camOn;
  if (wc.local) wc.local.getVideoTracks().forEach((t) => { t.enabled = wc.camOn; });
  wcRender();
}

/* Виртуальный фон веб-камеры (когда демка выключена): canvas-обработка локального кадра */
function wcApplyBg(camTrack) {
  if (wc.bgCleanup) { try { wc.bgCleanup(); } catch (e) { /* ignore */ } wc.bgCleanup = null; }
  const bg = wcGetBg();
  if (!bg || bg === 'none') return;
  const input = document.createElement('video');
  input.muted = true; input.playsInline = true; input.autoplay = true;
  input.srcObject = new MediaStream([camTrack]);
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let stopped = false;
  const draw = () => {
    if (stopped) return;
    try {
      if (bg === 'blur') {
        ctx.filter = 'blur(12px)';
        if (input.videoWidth) { ctx.drawImage(input, -20, -12, 680, 384); ctx.drawImage(input, -20, -12, 680, 384); }
        ctx.filter = 'none';
        ctx.drawImage(input, 0, 0, 640, 360);
      } else {
        const g = ctx.createLinearGradient(0, 0, 640, 360);
        g.addColorStop(0, '#2b1a5e'); g.addColorStop(1, '#0e4f7a');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 360);
        if (bg === 'gradient' || bg === 'none') {
          ctx.drawImage(input, 0, 0, 640, 360);
        } else {
          // пользовательская картинка-фон
          const img = new Image(); img.crossOrigin = 'anonymous';
          img.onload = () => { if (!stopped) { ctx.drawImage(img, 0, 0, 640, 360); ctx.drawImage(input, 0, 0, 640, 360); } };
          img.src = bg;
        }
      }
    } catch (e) { /* ignore */ }
    requestAnimationFrame(draw);
  };
  void input.play().catch(() => {});
  const loop = setInterval(() => { try { if (input.readyState >= 2) draw(); } catch (e) { /* ignore */ } }, 40);
  let out;
  try { out = canvas.captureStream(25); } catch (e) { clearInterval(loop); return; }
  const outTrack = out.getVideoTracks()[0];
  if (!outTrack) { clearInterval(loop); return; }
  const sender = wc.pc && wc.pc.getSenders ? wc.pc.getSenders().find((s) => s.track && s.track.kind === 'video') : null;
  if (sender) { void sender.replaceTrack(outTrack).catch(() => {}); }
  wc.bgCleanup = () => { stopped = true; clearInterval(loop); try { outTrack.stop(); } catch (e) { /* ignore */ } try { if (sender && camTrack) void sender.replaceTrack(camTrack); } catch (e) { /* ignore */ } };
}

async function wcToggleScreen() {
  if (!wc.pc) return;
  if (wc.sharing) {
    try {
      if (wc.screen) wc.screen.getTracks().forEach((t) => t.stop());
      const senders = wc.pc.getSenders().filter((s) => s.track && s.track.kind === 'video');
      for (const s of senders) { try { wc.pc.removeTrack(s); } catch (e) { /* ignore */ } }
    } catch (e) { /* ignore */ }
    wc.screen = null; wc.sharing = false;
    if (wc.camOn && wc.local) { const camTrack = wc.local.getVideoTracks()[0]; if (camTrack) { try { wc.pc.addTrack(camTrack, wc.local); } catch (e) { /* ignore */ } } }
    wcRender('Демка остановлена');
    await wcMakeOffer();
    return;
  }
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { toast('Демонстрация экрана не поддерживается', 'error'); return; }
    const scfg = wcStreamCfg();
    const cd = scfg.enabled ? Number(scfg.countdown) || 0 : 0;
    if (cd > 0) {
      for (let i = cd; i > 0; i--) { wcRender('Эфир начнётся через ' + i + '…'); await new Promise((r) => setTimeout(r, 1000)); }
      wcRender('Запуск демки…');
    }
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
    wc.screen = stream; wc.sharing = true;
    const track = stream.getVideoTracks()[0];
    if (wc.bgCleanup) { try { wc.bgCleanup(); } catch (e) { /* ignore */ } wc.bgCleanup = null; }
    if (track) { wc.pc.addTrack(track, stream); track.onended = () => { if (wc.sharing) void wcToggleScreen(); }; }
    wcRender('Демонстрация экрана включена');
    await wcMakeOffer();
  } catch (e) { toast('Демка не запущена', 'error'); }
}

async function wcEnd(silent) {
  if (wc.ringPoll) { clearInterval(wc.ringPoll); wc.ringPoll = null; }
  if (wc.call && !silent) { try { await sb.from('calls').update({ status: 'ended', updated_at: new Date().toISOString() }).eq('id', wc.call.id); } catch (e) { /* ignore */ } if (wc.room) await wcSend(wc.to, 'end', {}); }
  else if (wc.room) { await wcSend(wc.to, 'end', {}); }
  if (wc.poll) { clearInterval(wc.poll); wc.poll = null; }
  if (wc.bgCleanup) { try { wc.bgCleanup(); } catch (e) { /* ignore */ } wc.bgCleanup = null; }
  try { if (wc.screen) wc.screen.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
  try { if (wc.local) wc.local.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
  try { if (wc.pc) wc.pc.close(); } catch (e) { /* ignore */ }
  if (wc.room) { try { await sb.rpc('call_leave', { p_room: wc.room }); } catch (e) { /* ignore */ } }
  const room = wc.room;
  wc.call = null; wc.pc = null; wc.local = null; wc.remote = null; wc.screen = null; wc.room = null; wc.to = null; wc.isCaller = false; wc.muted = false; wc.camOn = true; wc.sharing = false; wc.seq = 0;
  const el = wcEl(); if (el) el.remove();
}

window.__vxCall = {
  start: (peerId, video) => void wcStartCall(peerId, video),
  subscribeIncoming: wcSubscribeIncoming,
  end: () => void wcEnd(),
};


window.__vx = {
  sb,
  state,
  settingsState,
  esc,
  ic,
  toast,
  openModal,
  closeModal,
  url,
  renderSettings,
  renderTopbar,
  openSettings,
};

void boot();
