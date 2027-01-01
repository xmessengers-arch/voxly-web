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
function vxProxyUrl(u) {
  if (!u || typeof u !== 'string') return u;
  if (!__PROXY_MODE) return u;
  if (u.indexOf(DIRECT_SUPABASE) === 0) return PROXY_URL + u.slice(DIRECT_SUPABASE.length);
  if (u.indexOf('https://bqantrmbiidxtkygoxbx.functions.supabase.co') === 0) return PROXY_URL + u.slice('https://bqantrmbiidxtkygoxbx.functions.supabase.co'.length);
  return u;
}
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
  snowflake: '<line x1="12" y1="2" x2="12" y2="22"/><line x1="4.2" y1="6.5" x2="19.8" y2="17.5"/><line x1="19.8" y1="6.5" x2="4.2" y2="17.5"/><path d="m12 5-2.4-2M12 5l2.4-2M12 19l-2.4 2M12 19l2.4 2"/>',
  tree: '<path d="M12 2 18 10h-3.5L19 16H5l4.5-6H6z"/><path d="M11 16h2v5h-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
  ticket: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  minus: '<path d="M5 12h14"/>',
  wallet: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/><circle cx="17" cy="15" r="1.2" fill="currentColor" stroke="none"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
  skipBack: '<polygon points="19 20 9 12 19 4 19 20" fill="currentColor" stroke="none"/><line x1="5" y1="19" x2="5" y2="5" stroke-width="2.4"/>',
  skipForward: '<polygon points="5 4 15 12 5 20 5 4" fill="currentColor" stroke="none"/><line x1="19" y1="5" x2="19" y2="19" stroke-width="2.4"/>',
  puzzle: '<path d="M19.44 13.85a2.1 2.1 0 0 1 2.06-1.85 2.1 2.1 0 0 1 0 4.2 2.1 2.1 0 0 1-2.06-1.85H16v3.15a2.1 2.1 0 0 1 1.85 2.06 2.1 2.1 0 0 1-4.2 0A2.1 2.1 0 0 1 15.5 18.5H12.35V15.3h-3a2.1 2.1 0 0 0-2.06 1.85 2.1 2.1 0 0 1-4.2 0 2.1 2.1 0 0 1 1.85-2.06V12h5.41V8.85a2.1 2.1 0 1 1 4.2 0V12h3.15v1.85z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5"/>',
  skipForward: '<polygon points="5 4 15 12 5 20 5 4" fill="currentColor" stroke="none"/><line x1="19" y1="5" x2="19" y2="19" stroke-width="2.4"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 3v4M21 5h-4M5 17v4M7 19H3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
  gamepad: '<path d="M6 11h4M8 9v4"/><path d="M15 12h.01M18 10h.01"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59c-.06.62-.24 1.82-.44 2.75a18 18 0 0 0-.26 2.92 2 2 0 0 0 2 2c1.5 0 2.5-1 3-2h5.5c.5 1 1.5 2 3 2a2 2 0 0 0 2-2 18 18 0 0 0-.26-2.92c-.2-.93-.38-2.13-.44-2.75A4 4 0 0 0 17.32 5z"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  micOff: '<path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2M19 10v2a7 7 0 0 1-.11 1.24"/><path d="M12 19v3M2 2l20 20"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bot: '<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCheck: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="7.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r="1.2" fill="currentColor" stroke="none"/><path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 22 10.9C22 6 17.5 2 12 2z"/>',
  diamond: '<path d="M6 3h12l4 6-10 13L2 9l4-6z"/><path d="M2 9h20M9 3l3 18M15 3l-3 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  record: '<circle cx="12" cy="12" r="7" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" stroke="none"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
  folderPlus: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M12 10v6M9 13h6"/>',
  folderMinus: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M9 13h6"/>',
  chats: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
};

function ic(name, size = 18, cls = '') {
  const body = ICON_PATHS[name] || '';
  return `<svg class="ico${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

const ROUTE_MARKERS = new Set(['user', 'u', 'group', 'g', 'grup', 'channel', 'k', 'chat', 'bot', 'b', 'server', 's', 'app', 'login', 'signup', 'register', 'referalprogramm', 'dl']);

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
    const u = vxProxyUrl(rawUrl.trim());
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
  chatFolderTab: '',
  vxTkTag: null,
  chatFoldersStore: null,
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
  if (/^https?:\/\//i.test(p)) return vxProxyUrl(p);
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
      avatarUrl: vxProxyUrl(row.avatar_url || ''),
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
    if (!confirm(`Купить «${asset.name}» за ${asset.price} юнитов?`)) return;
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
    if (!confirm(`Выставить «${name} #${serial}» на рынок за ${price} юнитов?\nЭкземпляр снимется с тебя. При продаже ты получишь 50% − 2% комиссия.`)) return;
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
    if (!confirm(`Купить «${item.name} #${item.serial}» с рынка за ${item.price} юнитов?\nПродавец получит 50% − 2% комиссия.`)) return;
    try {
      const { data, error } = await sb.rpc('buy_listed_nft', { p_token: item.id });
      if (error) throw error;
      await refreshProfile();
      await load();
      toast(`Куплено: ${item.name} #${item.serial} за ${data?.paid ?? item.price} юнитов`);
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
          body.innerHTML = `<div class="muted small" style="margin-bottom:10px">Баланс: ${ic('bolt', 12)} ${myBal()}</div><div class="gift-collections">${groups.map(collectionCardHtml).join('')}</div>`;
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
              <div class="muted small">${esc(n.bonus || n.collection || '')} · цена ${ic('bolt', 11)} ${n.assetPrice || 0}</div></div>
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
  let r = await sb.rpc('list_server_messages_new', { p_channel: channelId, p_limit: 150 });
  if (r && r.error) r = await sb.rpc('list_server_messages', { p_channel: channelId, p_limit: 150 });
  const { data, error } = r || {};
  if (error) throw error;
  return data || [];
}

async function sendServerReply(channelId, text, replyTo) {
  const { error } = await sb.rpc('send_server_reply', { p_channel: channelId, p_text: text, p_reply_to: replyTo || null });
  if (error) throw error;
}

async function sendServerMessage(channelId, text) {
  const { error } = await sb.rpc('send_server_message', { p_channel: channelId, p_text: text });
  if (error) throw error;
}


const SERVER_LEVELS = [
  { level: 1, messages: 50, reactions: 10, rewardDays: 3 },
  { level: 2, messages: 120, reactions: 40, rewardDays: 7 },
  { level: 3, messages: 200, reactions: 80, rewardDays: 20 },
  { level: 4, messages: 500, reactions: 200, rewardDays: 30 },
  { level: 5, messages: 1000, reactions: 500, rewardDays: 60 },
];

function serverLevelInfo(srv) {
  const level = Math.max(0, Number(srv?.level || 0));
  const messages = Math.max(0, Number(srv?.messages_count || 0));
  const reactions = Math.max(0, Number(srv?.reactions_count || 0));
  const donations = Math.max(0, Number(srv?.donations || 0));
  const claimed = Array.isArray(srv?.claimed_levels) ? srv.claimed_levels.map(Number) : [];
  const next = SERVER_LEVELS.find((l) => l.level > level) || null;
  const pct = (v, t) => (t > 0 ? Math.min(100, Math.round((v / t) * 100)) : 100);
  return {
    level,
    messages,
    reactions,
    donations,
    claimed,
    next,
    msgPct: next ? pct(messages, next.messages) : 100,
    rctPct: next ? pct(reactions, next.reactions) : 100,
    canClaim: level >= 1 && !claimed.includes(level),
  };
}

/* ------------------------------------------------------------------ */
/*  Роутер                                                             */
/* ------------------------------------------------------------------ */

async function route() {
  stopTimers();
  state.activeChat = null;
  state.messages = [];
  state.chatMembers = new Map();
  state.chatBots = new Map();
  state.chatRole = '';
  state.server = null;
  state.serverChannels = [];
  state.serverChannel = null;
  state.serverMessages = [];
  document.body.classList.remove('in-app');

  if (state.session && state.securityOk !== true) {
    if (secIsRemembered(state.session?.user?.id)) {
      state.securityOk = true;
    } else {
      if (!state.securityNeed) state.securityNeed = await secLoginStatus();
      if (state.securityNeed.needPass || state.securityNeed.needTotp) return renderSecurityGate();
      state.securityOk = true;
    }
  }

  const segs = currentRoute();
  const first = (segs[0] || '').toLowerCase();
  if (!first) return renderLanding();
  if (first === 'login') return renderAuth('login');
  if (first === 'signup' || first === 'register') return renderAuth('signup');
  if (first === 'app') return renderApp();
  if (first === 'user' || first === 'u') return renderUserCard(stripAt(segs[1] || ''));
  if (['group', 'g', 'grup', 'channel', 'k', 'chat'].includes(first)) return renderGroupCard(stripAt(segs[1] || ''));
  if (first === 'bot' || first === 'b') return renderBotCard(stripAt(segs[1] || ''));
  if (first === 'referalprogramm') return renderReferralProgram(segs[1] || '', segs[2] || '');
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
    <a class="brand" href="${url('/')}"><img src="assets/icon.png" alt="" /> Voxly <span class="brand-sfx">Web</span></a>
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
          <a class="btn btn-ghost btn-lg" href="${url('/verify.html')}">${ic('shield', 16)} Проверить архив .VMA</a>
        </div>
      </section>
      <section class="feature-grid">
        <div class="card">
          <div class="feat-ico">${ic('message', 20)}</div>
          <h3>Веб-версия мессенджера</h3>
          <p>Твои чаты из Voxly прямо в браузере: читай сообщения, пиши, отвечай — без установки приложения.</p>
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
          <p>Создавай группы и каналы прямо в браузере, публикуй посты и делись ссылками-визитками.</p>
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
          <p>Зашифрованные сообщения из приложения читаются в веб-версии — расшифровка идёт через ECSR с теми же ключами, что и в мобильном Voxly.</p>
        </div>
      </section>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
}

/* ---------- Voxly: проверка входа (облачный пароль + 2FA) и вход по QR-коду ---------- */

function secOkKey(uid) { return 'vx_sec_ok_' + (uid || ''); }
function secIsRemembered(uid) { try { return !!uid && localStorage.getItem(secOkKey(uid)) === '1'; } catch { return false; } }
function secRemember(uid) { try { if (uid) localStorage.setItem(secOkKey(uid), '1'); } catch { /* ignore */ } }
function secForget(uid) { try { if (uid) localStorage.removeItem(secOkKey(uid)); } catch { /* ignore */ } }

async function secLoginStatus() {
  try {
    const { data, error } = await sb.rpc('security_login_check');
    if (error) return { needPass: false, needTotp: false };
    return { needPass: !!data?.need_pass, needTotp: !!data?.need_totp };
  } catch {
    return { needPass: false, needTotp: false };
  }
}

async function secLoginVerify(pass, code) {
  const c = String(code || '').trim();
  const isTotp = /^\d{6}$/.test(c);
  const { data, error } = await sb.rpc('security_login_check', {
    p_pass: pass || null,
    p_totp: isTotp ? c : null,
    p_recovery: !isTotp && c ? c : null,
  });
  if (error) return { ok: false, error: error.message };
  return data || {};
}

function secQrSvg(text, size = 220) {
  try {
    const qr = window.qrcode(0, 'M');
    qr.addData(text, 'Byte');
    qr.make();
    const n = qr.getModuleCount();
    const quiet = 4;
    const total = n + quiet * 2;
    const cell = size / total;
    let rects = '';
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (qr.isDark(r, c)) rects += `<rect x="${((c + quiet) * cell).toFixed(2)}" y="${((r + quiet) * cell).toFixed(2)}" width="${(cell + 0.3).toFixed(2)}" height="${(cell + 0.3).toFixed(2)}" fill="#111"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#fff"/>${rects}</svg>`;
  } catch {
    return '';
  }
}

function renderSecurityGate() {
  const need = state.securityNeed || { needPass: true, needTotp: false };
  document.title = 'Подтверждение входа — Voxly';
  setHtml(`
    ${topbarHtml('')}
    <main class="auth-wrap">
      <form class="card auth-card" id="secGateForm" novalidate>
        <h1>Подтверждение входа</h1>
        <p class="muted">Аккаунт под защитой. Введи ${need.needPass && need.needTotp ? 'облачный пароль и код из приложения-аутентификатора' : need.needPass ? 'облачный пароль' : 'код из приложения-аутентификатора'}${need.needTotp ? ' (или один из кодов восстановления)' : ''}.</p>
        ${need.needPass ? '<label class="field"><span>Облачный пароль</span><input name="pass" type="password" autocomplete="off" placeholder="••••••••" /></label>' : ''}
        ${need.needTotp ? '<label class="field"><span>Код из аутентификатора или код восстановления</span><input name="code" autocomplete="one-time-code" placeholder="123456" maxlength="24" spellcheck="false" /></label>' : ''}
        <div class="form-error" id="secGateError" hidden></div>
        <button class="btn btn-primary btn-block" type="submit">Подтвердить</button>
        <button class="btn btn-ghost btn-block" type="button" id="secGateLogout" style="margin-top:10px">Выйти из аккаунта</button>
      </form>
    </main>
    <footer class="footer">© 2026 Voxly Team</footer>
  `);
  const form = $('#secGateForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const btn = form.querySelector('button[type="submit"]');
    const errBox = $('#secGateError');
    errBox.hidden = true;
    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = 'Проверяем…';
    try {
      const res = await secLoginVerify(String(fd.get('pass') || ''), String(fd.get('code') || ''));
      if (!res.ok) {
        errBox.textContent = res.error === 'bad_cloud_pass'
          ? 'Неверный облачный пароль.'
          : res.error === 'bad_totp'
            ? 'Неверный код. Проверь время на телефоне и введи новый.'
            : 'Не удалось подтвердить вход.';
        errBox.hidden = false;
        return;
      }
      state.securityOk = true;
      secRemember(state.session?.user?.id);
      await route();
    } catch (err) {
      errBox.textContent = err?.message || 'Что-то пошло не так';
      errBox.hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
  const out = $('#secGateLogout');
  if (out) {
    out.addEventListener('click', async () => {
      secForget(state.session?.user?.id);
      try { await sb.auth.signOut(); } catch { /* ignore */ }
      state.session = null;
      state.securityOk = false;
      state.securityNeed = null;
      location.href = url('/login');
    });
  }
}

async function qrLoginFlow(next) {
  let stopped = false;
  let timer = null;
  let deadline = 0;
  let code = '';
  const stop = () => {
    stopped = true;
    if (timer) { clearInterval(timer); timer = null; }
  };
  closeModal();
  openModal('Вход по QR-коду', `
    <div id="vxQrBody" style="text-align:center">
      <div class="muted" style="margin-bottom:10px">Открой Voxly на телефоне: «Ещё → Устройства → Войти по QR-коду» — и отсканируй код.</div>
      <div id="vxQrBox" style="display:inline-block;background:#fff;padding:6px;border-radius:16px;line-height:0"></div>
      <div id="vxQrStatus" class="muted" style="margin-top:10px">Готовим код…</div>
      <div id="vxQrCodeText" style="margin-top:6px;font-weight:700;letter-spacing:2px"></div>
      <button class="btn btn-ghost btn-block" type="button" id="vxQrRefresh" style="margin-top:12px" hidden>Обновить QR</button>
    </div>
  `);
  const body = document.getElementById('vxQrBody');
  if (!body) return;
  const onKey = (e) => { if (e.key === 'Escape') { stop(); document.removeEventListener('keydown', onKey); } };
  document.addEventListener('keydown', onKey);
  const cleanup = () => { stop(); document.removeEventListener('keydown', onKey); };

  const renderQr = (c) => {
    const box = document.getElementById('vxQrBox');
    if (box) box.innerHTML = secQrSvg(`voxly://qr-login?code=${c}`, 220) || '';
    const txt = document.getElementById('vxQrCodeText');
    if (txt) txt.textContent = c;
  };

  const refresh = async () => {
    const refreshBtn = document.getElementById('vxQrRefresh');
    if (refreshBtn) refreshBtn.hidden = true;
    const status = document.getElementById('vxQrStatus');
    if (status) status.textContent = 'Готовим код…';
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/voxly-qr-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({ action: 'create' }),
      });
      const data = await res.json();
      if (!data?.ok || !data.code) throw new Error('create_failed');
      code = String(data.code);
      deadline = Date.now() + (Number(data.expires_in) || 120) * 1000;
      renderQr(code);
      if (status) status.textContent = 'Ожидаем подтверждение на телефоне…';
    } catch {
      if (status) status.textContent = 'Не удалось создать код. Проверь соединение и попробуй снова.';
      if (refreshBtn) refreshBtn.hidden = false;
    }
  };

  const refreshBtn = document.getElementById('vxQrRefresh');
  if (refreshBtn) refreshBtn.addEventListener('click', () => void refresh());
  await refresh();

  timer = setInterval(async () => {
    if (stopped || !code) return;
    const statusEl = document.getElementById('vxQrStatus');
    if (Date.now() > deadline) {
      if (statusEl) statusEl.textContent = 'Код устарел.';
      const rb = document.getElementById('vxQrRefresh');
      if (rb) rb.hidden = false;
      clearInterval(timer);
      timer = null;
      return;
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/voxly-qr-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({ action: 'poll', code }),
      });
      const data = await res.json();
      if (data?.status === 'approved' && data.token_hash) {
        cleanup();
        const { data: v, error } = await sb.auth.verifyOtp({ type: 'magiclink', token_hash: String(data.token_hash) });
        if (error || !v?.session) {
          if (statusEl) statusEl.textContent = 'Не удалось войти. Попробуй новый QR-код.';
          const rb = document.getElementById('vxQrRefresh');
          if (rb) rb.hidden = false;
          return;
        }
        state.session = v.session;
        state.securityOk = false;
        state.securityNeed = null;
        secForget(v.session?.user?.id);
        closeModal();
        location.href = safeNext(next);
      } else if (data?.status === 'expired' || data?.status === 'unknown') {
        if (statusEl) statusEl.textContent = 'Код устарел.';
        const rb = document.getElementById('vxQrRefresh');
        if (rb) rb.hidden = false;
        clearInterval(timer);
        timer = null;
      }
    } catch { /* сеть моргнула — пробуем на следующем тике */ }
  }, 2000);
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
        ${isLogin ? '<button class="btn btn-ghost btn-block" type="button" id="qrLoginBtn" style="margin-top:10px">Войти по QR-коду</button>' : ''}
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
      state.securityOk = false;
      state.securityNeed = null;
      secForget(session?.user?.id);
      location.href = safeNext(next);
    } catch (err) {
      errBox.textContent = err?.message || 'Что-то пошло не так';
      errBox.hidden = false;
      btn.disabled = false;
      btn.textContent = label;
    }
  });
  const qrBtn = $('#qrLoginBtn');
  if (qrBtn) qrBtn.addEventListener('click', () => void qrLoginFlow(next));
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
        <button class="btn btn-secondary btn-block" id="webChatBtn" type="button">Написать в веб-версии</button>
        <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
      </div>
      <p class="hint">На телефоне ссылка сама попытается открыть приложение Voxly. Если оно не установлено — нажми «Написать в веб-версии» и общайся прямо в браузере.</p>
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
  let refProg = null;
  if (botInfo) {
    try {
      const { data: rp } = await sb.rpc('bot_referral_program_by_handle', { p_handle: botInfo.handle || handle });
      if (rp && typeof rp === 'object') refProg = rp;
    } catch { refProg = null; }
    document.title = `${botInfo.name || handle} — бот Voxly`;
    setHtml(
      cardShell(`
        ${avatarHtml(botInfo, 96, true)}
        <h1>${esc(botInfo.name || '@' + handle)}</h1>
        <div class="handle">@${esc(botInfo.handle || handle)} · бот</div>
        ${refProg ? `<div class="vx-ref-card" style="text-align:left;border:1px solid var(--line,rgba(255,255,255,.12));border-radius:14px;padding:12px;margin:10px 0"><div style="font-weight:700;display:flex;align-items:center;gap:6px">${ic('gift', 15)} Реферальная программа</div><div class="muted small">${esc(refProg.title || 'Реферальная программа')} · награда пригласившему ${Number(refProg.reward) || 0} Units</div><p class="bio" style="white-space:pre-wrap">${esc(refProg.terms || 'Условия не указаны.')}</p><div class="card-actions"><button class="btn btn-primary btn-block" id="botRefJoinBtn" type="button">Участвовать</button></div><div id="botRefLink" class="hint" style="display:none"></div></div>` : ''}
        ${botInfo.description ? `<p class="bio">${esc(botInfo.description)}</p>` : ''}
        <div class="card-actions">
          <a class="btn btn-primary btn-block" href="${esc(deep)}">Открыть в Voxly</a>
          <button class="btn btn-ghost btn-block" id="copyLinkBtn" type="button">Скопировать ссылку</button>
        </div>
        <p class="hint">Бот откроется в приложении Voxly.</p>
      `),
    );
    bindBotRefJoin(refProg);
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
/*  Веб-версия мессенджера                                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Страница сервера (ссылка-визитка)                                  */
/* ------------------------------------------------------------------ */


/* ================= Реферальные программы ботов ================= */

async function renderReferralProgram(noRaw, refRaw) {
  const no = parseInt(String(noRaw || '').replace(/\D/g, ''), 10);
  const ref = String(refRaw || '').trim();
  document.title = 'Реферальная программа — Voxly';
  setHtml(cardShell(`<div class="muted">Загружаем программу…</div>`));
  let prog = null;
  if (no > 0) {
    try { const { data } = await sb.rpc('bot_referral_program', { p_program_no: no }); prog = data || null; } catch { prog = null; }
  }
  const refOk = /^[0-9a-f-]{36}$/i.test(ref);
  if (!prog || !refOk) {
    setHtml(cardShell(`
      <div class="placeholder">${ic('gift', 40)}</div>
      <h1>Реферальная программа</h1>
      <p class="muted">Программа не найдена или выключена, либо ссылка неполная.</p>
      <div class="card-actions"><a class="btn btn-primary btn-block" href="${url('/')}">На главную</a></div>
    `));
    return;
  }
  setHtml(cardShell(`
    <div class="placeholder" style="padding:0;background:none">${avatarHtml({ name: prog.bot_name, handle: prog.bot_handle, initials: prog.bot_initials, tone: prog.bot_tone, avatar_url: prog.bot_avatar_url }, 88, true)}</div>
    <h1>${esc(prog.title || 'Реферальная программа')}</h1>
    <div class="handle">@${esc(prog.bot_handle || '')} · бот Voxly${prog.owner_handle ? ' · от @' + esc(prog.owner_handle) : ''}</div>
    ${prog.terms ? `<p class="bio" style="white-space:pre-wrap">${esc(prog.terms)}</p>` : ''}
    <div class="channel-meta">Награда пригласившему: <b>${Number(prog.reward) || 0} Units</b> · участников: ${Number(prog.participants) || 0}</div>
    <div id="refStatus" style="margin:8px 0"></div>
    <div class="card-actions">
      <button class="btn btn-primary btn-block" id="refAcceptBtn" type="button">Согласиться и участвовать</button>
      <a class="btn btn-ghost btn-block" href="${esc(deepBot(prog.bot_handle || ''))}">Открыть в приложении Voxly</a>
      <a class="btn btn-ghost btn-block" href="${url('/bot/@' + encodeURIComponent(prog.bot_handle || ''))}">Страница бота</a>
    </div>
    <p class="hint">После согласия награда уйдёт пригласившему. В приложении Voxly открой чат с ботом и отправь /start — бот получит твой юзернейм.</p>
  `));
  const btn = $('#refAcceptBtn');
  if (btn) btn.addEventListener('click', async () => {
    if (!state.session) {
      location.href = url('/login') + '?next=' + encodeURIComponent(location.pathname);
      return;
    }
    btn.disabled = true;
    const box = $('#refStatus');
    try {
      const { data, error } = await sb.rpc('bot_referral_accept', { p_program_no: no, p_referrer: ref });
      if (error) throw error;
      if (!data || data.ok !== true) {
        if (box) box.innerHTML = `<div class="muted">${esc((data && data.description) || 'Не удалось принять приглашение')}</div>`;
        btn.disabled = false;
        return;
      }
      if (box) box.innerHTML = `<div class="muted">Готово! Награда ${Number(data.reward) || 0} Units начислена пригласившему. Открой приложение Voxly — бот получит /start.</div>`;
      btn.hidden = true;
      toast('Приглашение принято');
      maybeAutoOpenApp(deepBot(prog.bot_handle || ''));
    } catch (e) {
      if (box) box.innerHTML = `<div class="muted">${esc(String((e && e.message) || e))}</div>`;
      btn.disabled = false;
    }
  });
}

function bindBotRefJoin(prog) {
  const btn = $('#botRefJoinBtn');
  if (!btn || !prog) return;
  btn.addEventListener('click', async () => {
    if (!state.session) {
      location.href = url('/login') + '?next=' + encodeURIComponent(location.pathname);
      return;
    }
    btn.disabled = true;
    try {
      const { data, error } = await sb.rpc('bot_referral_join', { p_program_no: Number(prog.program_no) });
      if (error) throw error;
      if (!data || data.ok !== true) { toast((data && data.description) || 'Не удалось получить ссылку', 'error'); btn.disabled = false; return; }
      const box = $('#botRefLink');
      if (box) { box.style.display = 'block'; box.innerHTML = `Твоя ссылка: <code style="word-break:break-all">${esc(data.link)}</code>`; }
      try { await navigator.clipboard.writeText(data.link); toast('Ссылка скопирована'); } catch { toast('Ссылка готова'); }
    } catch (e) { toast(String((e && e.message) || e), 'error'); btn.disabled = false; }
  });
}

function openBotReferralEditor(bot) {
  const wrap = openModal('Реферальная программа — @' + (bot.handle || ''), '<div class="muted small">Загружаем…</div>', { wide: true });
  const body = wrap.querySelector('.modal-body');
  let prog = null;
  let stats = { referrals: 0, earned: 0 };
  const render = () => {
    body.innerHTML = `
      <p class="muted small">Участники получают ссылку <code>https://voxly.qurty.ru/referalprogramm/&lt;номер&gt;/&lt;их uuid&gt;</code>. Когда друг согласится, пригласивший получает награду в Units — списывается с баланса владельца программы (владелец бота @${esc(bot.handle || '')}).</p>
      ${prog ? `<div class="muted small">Номер программы: <b>#${esc(String(prog.program_no))}</b> · рефералов: <b>${Number(stats.referrals) || 0}</b> · выплачено: <b>${Number(stats.earned) || 0}</b> Units · ${prog.enabled ? 'включена' : 'выключена'}</div>` : '<div class="muted small">Программа ещё не создана.</div>'}
      <div class="set-rows" style="margin-top:10px">
        <input class="set-input" id="botRefTitle" type="text" placeholder="Название программы" maxlength="60" value="${esc(prog ? prog.title : 'Реферальная программа')}" />
        <textarea class="set-input" id="botRefTerms" placeholder="Условия программы" maxlength="1000" rows="4">${esc(prog ? prog.terms : '')}</textarea>
        <input class="set-input" id="botRefReward" type="number" min="1" max="100000" placeholder="Награда, Units" value="${Number(prog ? prog.reward : 10) || 10}" />
        <label class="set-row" style="gap:8px"><input id="botRefEnabled" type="checkbox" ${!prog || prog.enabled ? 'checked' : ''} /> <span>Программа включена</span></label>
      </div>
      <div class="set-error" id="botRefErr" hidden></div>
      <div class="set-row" style="margin-top:10px"><button class="btn btn-primary btn-sm" id="botRefSave" type="button">${ic('check', 14)} Сохранить</button></div>`;
    const save = document.getElementById('botRefSave');
    if (save) save.addEventListener('click', async () => {
      const err = document.getElementById('botRefErr');
      const title = String(document.getElementById('botRefTitle').value || '').trim();
      const terms = String(document.getElementById('botRefTerms').value || '').trim();
      const reward = parseInt(String(document.getElementById('botRefReward').value || '0'), 10) || 0;
      const enabled = !!document.getElementById('botRefEnabled').checked;
      if (reward < 1 || reward > 100000) { if (err) { err.hidden = false; err.textContent = 'Награда: от 1 до 100000 Units'; } return; }
      save.disabled = true;
      try {
        const { data, error } = await sb.rpc('my_bot_referral_save', { p_bot: bot.id, p_title: title, p_terms: terms, p_reward: reward, p_enabled: enabled });
        if (error) throw error;
        if (!data || data.ok !== true) throw new Error((data && data.description) || 'Не удалось сохранить');
        prog = data.program;
        toast(enabled ? 'Реферальная программа включена' : 'Реферальная программа выключена');
        render();
      } catch (e) { if (err) { err.hidden = false; err.textContent = String((e && e.message) || e); } save.disabled = false; }
    });
  };
  render();
  (async () => {
    try {
      const { data, error } = await sb.rpc('my_bot_referral', { p_bot: bot.id });
      if (error) throw error;
      if (data && data.ok) { prog = data.program || null; stats = data.stats || stats; }
    } catch { /* ignore */ }
    render();
  })();
}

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
              ? `<button class="btn btn-primary btn-block" id="openServerBtn" type="button">Открыть в веб-версии</button>`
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
        <a class="btn btn-primary btn-block" href="${state.session ? url('/app') : url('/login')}">${state.session ? 'Открыть веб-версию' : 'Войти'}</a>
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
/*  Веб-версия мессенджера                                             */
/* ------------------------------------------------------------------ */

function appTopbarHtml() {
  const p = state.profile || { name: state.session.user.email || 'Профиль', initials: 'V', tone: 'violet' };
  return `<header class="topbar topbar-app">
    <a class="brand" href="${url('/app')}"><img src="assets/icon.png" alt="" /> Voxly <span class="brand-sfx">Web</span></a>
    <nav class="topbar-right">
      <button class="me-chip me-chip-btn" data-open-settings type="button" title="Личный кабинет">${avatarHtml(p, 28)}<span class="me-name">${esc(p.name || p.handle || 'Профиль')}</span></button>
      <span class="balance-chip" title="Баланс Unit">${ic('bolt', 13)} ${Number(p.balance || 0)}</span>
      <span class="ny-countdown" id="nyCountdown" title="До Нового года">${ic('clock', 12)} <b>--:--:--</b></span>
      ${window.__vxExtras && typeof window.__vxExtras.topbarHtml === 'function' ? window.__vxExtras.topbarHtml() : ''}
      <button class="icon-btn" id="marketBtn" type="button" title="Unix Market — NFT" aria-label="Unix Market">${ic('diamond', 17)}</button>
      <button class="icon-btn" id="wrappedBtn" type="button" title="Итоги года — Voxly Wrapped 2026" aria-label="Voxly Wrapped 2026">${ic('sparkles', 17)}</button>
      <button class="icon-btn" data-open-settings type="button" title="Личный кабинет" aria-label="Личный кабинет">${ic('settings', 17)}</button>
      <button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">Выйти</button>
    </nav>
  </header>`;
}

async function doLogout() {
  stopTimers();
  secForget(state.session?.user?.id);
  state.securityOk = false;
  state.securityNeed = null;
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
  $('#marketBtn')?.addEventListener('click', () => void openMarket());
  $('#wrappedBtn')?.addEventListener('click', () => void openWrappedModal());
  vxStartNyCountdown();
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
    await loadChatFolders(uid);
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
      const members = Array.isArray(state.serverMembers) ? state.serverMembers : [];
      const faces = members
        .slice(0, 4)
        .map(
          (m) =>
            `<span class="srv-face">${avatarHtml({ name: m.name, handle: m.handle, initials: m.initials, tone: m.tone, avatar_url: m.avatar_url }, 22)}</span>`,
        )
        .join('');
      const more = members.length > 4 ? `<span class="srv-face srv-face-more">+${members.length - 4}</span>` : '';
      const total = Math.max(Number(s.members_count || 0), members.length);
      const totalLbl = `${total} ${gwPlural(total, 'участник', 'участника', 'участников')}`;
      head = `<div class="server-head">
        <div class="server-head-top">
          <button class="srv-back" id="serverBackBtn" type="button" title="К списку серверов" aria-label="К списку серверов">${ic('arrowLeft', 15)}</button>
          <span class="srv-head-ava">${avatarHtml({ name: s.name, handle: s.username, initials: serverInitials(s), tone: 'indigo', avatar_url: s.avatar_url }, 42)}</span>
          <div class="server-head-meta">
            <div class="server-head-name">${esc(s.name || 'Сервер')}</div>
            <div class="server-head-user">@!${esc(s.username || '')}</div>
          </div>
          <button class="srv-head-btn" id="serverSettingsBtn" type="button" title="Настройки сервера" aria-label="Настройки сервера">${ic('settings', 15)}</button>
        </div>
        <button class="srv-head-members" id="serverMembersBtn" type="button" title="Участники сервера">
          <span class="srv-facepile">${faces || `<span class="srv-face srv-face-ico">${ic('users', 12)}</span>`}${more}</span>
          <span class="srv-members-count">${totalLbl}</span>
          <span class="srv-members-go">${ic('chevronDown', 14)}</span>
        </button>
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
    ${tab === 'chats' ? '<div class="folder-chips" id="folderChips" role="tablist" aria-label="Папки чатов"></div>' : ''}
    <div class="chats" id="chatsList"></div>
  `;
  state._chatsSig = null;
  bindSidebarEvents();
  buildPlusMenu();
  if (tab === 'servers' && state.server) renderServerChannelsList();
  else if (tab === 'servers') renderServersList();
  else renderChatsList();
  if (tab === 'chats') { renderFolderChips(); renderStoriesRail(); }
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
        state.serverMembers = [];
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
  const fst = typeof vxFoldersStore === 'function' ? vxFoldersStore() : null;
  const folderTab = state.chatFolderTab || '';
  let chats = state.chats;
  if (typeof vxTkInTab === 'function') chats = chats.filter((c) => vxTkInTab(c, folderTab, fst));
  chats = chats.filter((c) => !q || (c.name || '').toLowerCase().includes(q) || (c.handle || '').toLowerCase().includes(q));
  if (!chats.length) {
    state._chatsSig = null;
    list.innerHTML = `<div class="empty-hint">${
      state.chats.length ? 'Ничего не найдено' : 'Чатов пока нет. Найди людей, создай группу или напиши из приложения Voxly.'
    }</div>`;
    return;
  }
  const _sig =
    [state.searchQuery || '', state.activeChat ? state.activeChat.id : '', getWebPrefs().hideListPreview ? 'h' : '', folderTab, state.vxTkTag || ''] .join('|') + '//' +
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

function srvCollapsedCats() {
  try {
    const arr = JSON.parse(localStorage.getItem('voxly_srv_collapsed') || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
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
  const collapsed = srvCollapsedCats();
  let html = '';
  for (const cat of order) {
    const items = groups.get(cat) || [];
    if (!items.length) continue;
    const key = cat.toLowerCase();
    const closed = !q && collapsed.has(key);
    const catIco = cat === 'Голосовые' ? ic('volume', 12) : cat === 'Правила' ? ic('scroll', 12) : ic('hash', 12);
    html += `<div class="srv-group${closed ? ' collapsed' : ''}">
      <button class="srv-cat" type="button" data-srv-cat="${esc(key)}" aria-expanded="${closed ? 'false' : 'true'}">
        <span class="srv-cat-chev">${ic('chevronDown', 13)}</span>
        <span class="srv-cat-ico">${catIco}</span>
        <span class="srv-cat-name">${esc(cat)}</span>
        <span class="srv-cat-count">${items.length}</span>
      </button>
      <div class="srv-items">${items
        .map((c) => {
          const active = state.serverChannel && state.serverChannel.id === c.id;
          const ico = c.kind === 'voice' ? ic('volume', 15) : c.special === 'rules' ? ic('scroll', 15) : c.restricted ? ic('lock', 15) : ic('hash', 15);
          const extra = c.kind === 'voice' ? `<span class="chan-voice">${Number(c.voice_count || 0)}/${Number(c.max_users || 0)}</span>` : '';
          return `<button class="chat-item channel-item${c.kind === 'voice' ? ' is-voice' : ''}${active ? ' active' : ''}" data-channel-id="${esc(c.id)}" type="button">
            <span class="chan-ico">${ico}</span>
            <span class="chat-meta">
              <span class="chat-row">
                <span class="chat-name">${esc(c.name)}</span>
                ${extra}
              </span>
            </span>
          </button>`;
        })
        .join('')}</div>
    </div>`;
  }
  if (!channels.length) html += `<div class="empty-hint">${q ? 'Ничего не найдено' : 'Веток пока нет'}</div>`;
  list.innerHTML = html;
  $$('[data-srv-cat]', list).forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-srv-cat');
      const group = el.closest('.srv-group');
      if (!group) return;
      const willCollapse = !group.classList.contains('collapsed');
      group.classList.toggle('collapsed', willCollapse);
      el.setAttribute('aria-expanded', String(!willCollapse));
      const set = srvCollapsedCats();
      if (willCollapse) set.add(key);
      else set.delete(key);
      try {
        localStorage.setItem('voxly_srv_collapsed', JSON.stringify([...set]));
      } catch {}
    });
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
    pane.classList.remove('srv-pane');
    pane.innerHTML = `<div class="chat-empty">
      <div class="chat-empty-ico">${ic('message', 40)}</div>
      <h3>Выбери чат</h3>
      <p class="muted">Слева — твои чаты из Voxly. Открывай и общайся прямо из браузера.</p>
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
    const u = String(vxProxyUrl(chat.bgWallpaper)).replace(/'/g, '%27');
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
      c.bgWallpaper = vxProxyUrl(data.bg_wallpaper || null);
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

/* ---------- звуки: тихое уведомление и мягкий рингтон звонка ---------- */
const vxSnd = { ctx: null, ringTimer: null };
function vxSndCtx() {
  try {
    if (!vxSnd.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      vxSnd.ctx = new C();
    }
    if (vxSnd.ctx.state === 'suspended') void vxSnd.ctx.resume().catch(() => {});
    return vxSnd.ctx;
  } catch { return null; }
}
function vxSndTone(ctx, freq, start, dur, vol, type) {
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.06);
  } catch { /* ignore */ }
}
function vxPlayNotifySound() {
  const ctx = vxSndCtx(); if (!ctx) return;
  // Soft «динь-дон»: A5 → E5 с тихим обертоном
  vxSndTone(ctx, 880, 0, 0.26, 0.055, 'sine');
  vxSndTone(ctx, 1318.5, 0, 0.18, 0.02, 'sine');
  vxSndTone(ctx, 659.25, 0.13, 0.42, 0.05, 'sine');
}
function vxRingOnce() {
  const ctx = vxSndCtx(); if (!ctx) return;
  // Добрый перелив: E5 → G5 → C6 → G5 (мягкие синус + тихая октава снизу)
  const notes = [[659.25, 0, 0.3], [783.99, 0.17, 0.3], [1046.5, 0.34, 0.46], [783.99, 0.58, 0.4]];
  for (const [f, st, d] of notes) { vxSndTone(ctx, f, st, d, 0.05, 'sine'); vxSndTone(ctx, f / 2, st, d, 0.018, 'triangle'); }
}
function vxRingStart() {
  if (vxSnd.ringTimer) return;
  vxRingOnce();
  vxSnd.ringTimer = setInterval(() => vxRingOnce(), 2700);
}
function vxRingStop() {
  if (vxSnd.ringTimer) { clearInterval(vxSnd.ringTimer); vxSnd.ringTimer = null; }
}
function vxAppHidden() {
  const hidden = document.visibilityState !== 'visible' || document.hidden === true;
  let focused = false;
  try { focused = document.hasFocus(); } catch { focused = false; }
  return hidden || !focused;
}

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
  // Уведомления и звук — только когда окно свёрнуто/скрыто или приложение не в фокусе.
  if (!vxAppHidden()) return;
  try { vxPlayNotifySound(); } catch { /* ignore */ }
  if (!('Notification' in window) || Notification.permission !== 'granted') return;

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
  state.chatBots = new Map();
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
    chat.bgWallpaper = vxProxyUrl(chatRow.bg_wallpaper || null);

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
    try {
      const { data: cbots } = await sb.rpc('list_chat_bots', { p_chat: chatId });
      for (const b of cbots || []) if (b && b.id) state.chatBots.set(b.id, b);
    } catch { /* боты не критичны */ }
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
    ? `<span class="avatar-nft-row">${['snowflake', 'star', 'tree'].map((e) => `<span class="avatar-nft-badge santa-emoji" title="Санта" aria-hidden="true">${ic(e, 12)}</span>`).join('')}</span>`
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
  pane.classList.remove('srv-pane');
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
               <button class="composer-attach" id="stickerBtn" type="button" title="Стикеры">${ic('sparkles', 18)}</button>
               ${isChannel ? '' : `<button class="composer-attach" id="schedBtn" type="button" title="Отложенная отправка">${ic('clock', 18)}</button>`}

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
    const bot = m.bot_id ? (state.chatBots && state.chatBots.get(m.bot_id)) : null;
    const mine = m.sender_id === uid && !bot;
    const author = state.chatMembers.get(m.sender_id);
    const authorName = bot ? (bot.name || '@' + (bot.handle || '')) : (author ? author.name || '@' + (author.handle || '') : m.sender_name || m.sender_handle || 'Участник');
    const showAuthor = bot ? !!authorName : (!mine && (chat.isGroup || chat.isCommunity || chat.isChannel) && authorName);
    const authorHtml = bot
      ? `<span class="msg-author msg-author-bot">${esc(authorName)}<span class="msg-bot-badge">БОТ</span></span>`
      : (showAuthor
        ? `<button class="msg-author" data-profile-id="${esc(m.sender_id)}" type="button">${esc(authorName)}</button>`
        : '');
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
    if (m.attachment_type === 'giveaway') {
      const gid = String(m.attachment_name || '');
      const g = gwCache.get(gid);
      html += `<div class="msg msg-giveaway${mine ? ' mine' : ''}" id="msg-${esc(m.id)}" data-msg-id="${esc(m.id)}">
        ${authorHtml}
        <div class="gw-card" data-gw-card="${esc(gid)}"${g ? ` data-gw-status="${esc(g.status)}"` : ''}>${g ? gwCardInner(g) : gwLoadingHtml()}</div>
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
        ${messageBodyHtml(m, box)}${botMarkupHtml(m)}
        <div class="bubble-foot">${meta}</div>
      </div>
      ${reactionsHtml(m)}
      ${commentsBtn}
    </div>`;
  }
  box.innerHTML = html;
  bindMessageEvents(box);
  gwInit(box);
  if (state.highlightId) {
    const hel = document.getElementById('msg-' + state.highlightId);
    if (hel) hel.classList.add('highlight');
  }
  if (nearBottom) scrollMessagesBottom();
  else box.scrollTop = prevScrollTop + (box.scrollHeight - prevScrollHeight);
}


function botMarkupHtml(m) {
  const rows = Array.isArray(m && m.bot_markup) ? m.bot_markup : null;
  if (!rows || !rows.length || !m.bot_id) return '';
  let flat = 0;
  const out = rows.map((row) => {
    if (!Array.isArray(row) || !row.length) return '';
    const btns = row.map((b) => {
      const idx = flat++;
      if (!b || typeof b !== 'object' || !b.text) return '';
      let action = '';
      let target = '';
      if (b.callback_data != null && b.callback_data !== '') { action = 'callback'; target = String(b.callback_data); }
      else if (b.web_app) { action = 'webapp'; target = String(b.web_app); }
      else if (b.url) { action = 'url'; target = String(b.url); }
      else return '';
      return `<button class="bot-kb-btn" type="button" data-bot-btn="1" data-bot-msg="${esc(m.id)}" data-bot-idx="${idx}" data-bot-action="${action}" data-bot-target="${esc(target)}">${esc(b.text)}</button>`;
    }).join('');
    return btns ? `<div class="bot-kb-row">${btns}</div>` : '';
  }).join('');
  return out ? `<div class="bot-kb">${out}</div>` : '';
}

function openMiniApp(url, title) {
  if (!url || !/^https?:\/\//i.test(String(url))) { toast('Мини-приложение недоступно: некорректная ссылка'); return; }
  let host = document.getElementById('vxMiniApp');
  if (host) host.remove();
  host = document.createElement('div');
  host.id = 'vxMiniApp';
  host.className = 'vx-miniapp';
  host.innerHTML = `<div class="vx-miniapp-bar"><span class="vx-miniapp-title">${esc(title || 'Мини-приложение')}</span><a class="btn btn-ghost btn-sm" href="${esc(url)}" target="_blank" rel="noopener">${ic('link', 14)} В браузере</a><button class="btn btn-ghost btn-sm" type="button" data-miniapp-close="1">${ic('x', 14)} Закрыть</button></div><iframe class="vx-miniapp-frame" src="${esc(url)}" allow="clipboard-write; fullscreen" referrerpolicy="no-referrer"></iframe>`;
  document.body.appendChild(host);
  host.querySelector('[data-miniapp-close]')?.addEventListener('click', () => host.remove());
  const onEsc = (ev) => { if (ev.key === 'Escape') { host.remove(); document.removeEventListener('keydown', onEsc); } };
  document.addEventListener('keydown', onEsc);
}

async function onBotButtonClick(btn) {
  if (!btn || btn.disabled) return;
  const action = btn.getAttribute('data-bot-action') || 'url';
  const target = btn.getAttribute('data-bot-target') || '';
  if (action === 'url' || action === 'webapp') {
    const safe = /^https?:\/\//i.test(target) ? target : '';
    if (!safe) { toast('Некорректная ссылка кнопки'); return; }
    if (action === 'webapp') { openMiniApp(safe, btn.textContent || 'Мини-приложение'); return; }
    try { window.open(safe, '_blank', 'noopener'); } catch { toast('Не удалось открыть ссылку'); }
    return;
  }
  const msgId = btn.getAttribute('data-bot-msg') || '';
  const idx = Number(btn.getAttribute('data-bot-idx'));
  if (!msgId || !Number.isFinite(idx)) return;
  btn.disabled = true;
  try {
    const { data, error } = await sb.rpc('bot_button_click', { p_message_id: msgId, p_index: idx });
    if (error) throw error;
    if (!data || data.ok === false) { toast((data && data.description) || 'Кнопка недоступна'); return; }
    const cbId = data.callback_id;
    if (cbId) {
      setTimeout(async () => {
        try {
          const { data: ans } = await sb.rpc('voxly_callback_answer', { p_callback_id: cbId });
          if (ans && ans.text) toast(ans.text);
        } catch { /* ответ необязателен */ }
      }, 1200);
    }
  } catch (err) {
    toast('Не удалось отправить нажатие: ' + String((err && err.message) || err));
  } finally {
    setTimeout(() => { btn.disabled = false; }, 700);
  }
}

const BOT_CATEGORIES = [
  ['all', 'Все'],
  ['games', 'Игры'],
  ['tools', 'Инструменты'],
  ['fun', 'Развлечения'],
  ['productivity', 'Продуктивность'],
  ['other', 'Другое'],
];

const botsHubState = { list: null, query: '', category: 'all', reqId: 0, timer: null };

function renderBotsHub() {
  const host = document.getElementById('botsHubList');
  if (!host) return;
  const list = botsHubState.list;
  if (list == null) return;
  if (!list.length) {
    host.innerHTML = '<div class="empty-hint">Ничего не найдено. Каталог наполняют разработчики — включи бота в «Мои боты», и он появится здесь.</div>';
    return;
  }
  const chats = (state.chats || []).filter((c) => c && c.id);
  host.innerHTML = list.map((b) => {
    const cmds = Array.isArray(b.commands) ? b.commands : [];
    return `
    <div class="vx-bot-item vx-hub-item" data-hub-id="${esc(b.id)}">
      <div class="vx-bot-head">
        <span class="vx-bot-ava">${esc(b.initials || 'B')}</span>
        <span class="set-row-copy">
          <span class="set-row-title">${esc(b.name || 'Бот')} <span class="muted small">@${esc(b.handle || '')}</span>${b.is_mini_app ? '<span class="vx-hub-tag">Мини-приложение</span>' : ''}${b.is_mine ? '<span class="vx-hub-tag">мой</span>' : ''}</span>
          <span class="set-row-sub">${esc(b.description || 'Без описания')}</span>
        </span>
      </div>
      ${cmds.length ? `<div class="vx-hub-cmds">${cmds.map((c) => `<span class="vx-hub-cmd"><code>/${esc(c.command || '')}</code> ${esc(c.description || '')}</span>`).join('')}</div>` : ''}
      <div class="vx-hub-actions">
        ${chats.length ? `<select class="set-input vx-hub-chat" data-hub-chat title="Чат, куда добавить бота">${chats.map((c) => `<option value="${esc(c.id)}">${esc(c.name || 'Чат')}</option>`).join('')}</select>` : ''}
        <button class="btn btn-primary btn-sm" data-hub-add type="button"${chats.length ? '' : ' disabled'}>${ic('plus', 13)} В чат</button>
        ${b.is_mini_app && b.page_url ? `<button class="btn btn-ghost btn-sm" data-hub-open type="button">${ic('link', 13)} Открыть</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

async function loadBotsHub() {
  const host = document.getElementById('botsHubList');
  if (!host) return;
  const reqId = ++botsHubState.reqId;
  try {
    const { data, error } = await sb.rpc('bots_directory', { p_query: botsHubState.query || null, p_category: botsHubState.category || 'all' });
    if (error) throw error;
    if (reqId !== botsHubState.reqId) return;
    botsHubState.list = Array.isArray(data) ? data : [];
  } catch (e) {
    if (reqId !== botsHubState.reqId) return;
    botsHubState.list = null;
    host.innerHTML = '<div class="empty-hint">Не удалось загрузить каталог: ' + esc(String((e && e.message) || e)) + '</div>';
    return;
  }
  renderBotsHub();
}

const LONG_PRESS_MS = 480;
let longPressTimer = null;
let longPressFired = false;

function bindMessageEvents(box) {
  $$('[data-bot-btn]', box).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      void onBotButtonClick(el);
    }),
  );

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

/* ============================ РОЗЫГРЫШИ (каналы) ============================ */

const GW_STYLES = [
  { id: 1, name: 'Классика', accent: '#8B5CF6', soft: 'rgba(139,92,246,.16)', icon: 'sparkles' },
  { id: 2, name: 'Золото', accent: '#F59E0B', soft: 'rgba(245,158,11,.16)', icon: 'bolt' },
  { id: 3, name: 'Небо', accent: '#0EA5E9', soft: 'rgba(14,165,233,.16)', icon: 'star' },
  { id: 4, name: 'Роза', accent: '#EC4899', soft: 'rgba(236,72,153,.16)', icon: 'gift' },
  { id: 5, name: 'Кубок', accent: '#8B5CF6', soft: 'rgba(139,92,246,.16)', icon: 'trophy' },
];
const GW_DURATIONS = [
  { min: 60, label: '1 час' },
  { min: 360, label: '6 часов' },
  { min: 1440, label: '1 день' },
  { min: 4320, label: '3 дня' },
  { min: 10080, label: '7 дней' },
];
const GW_PLUS_DAYS = [7, 30, 90, 365];
const GW_UNIT_PRESETS = [100, 500, 1000, 5000];
const GW_MAX_WINNERS = 50;
const GW_MAX_PRIZES = 3;
const gwCache = new Map();
const gwExpanded = new Set();
const gwBusy = new Set();
const gwFinishing = new Set();
let gwDraft = null;
function gwBal() { return Number((state.profile && state.profile.balance) || 0); }
async function gwRefreshBalance() { try { const { data } = await sb.from('profiles').select('balance').eq('id', state.session.user.id).maybeSingle(); if (data && state.profile) state.profile.balance = data.balance; } catch (e) { /* ignore */ } }

function gwSpec(style) {
  return GW_STYLES.find((s) => s.id === Number(style)) || GW_STYLES[0];
}
function gwPlural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
function gwPlusCost(days) {
  days = Number(days) || 0;
  return days >= 365 ? 2490 : Math.ceil((days * 299) / 30);
}
function gwPrizePrice(p) {
  if (!p) return 0;
  if (p.kind === 'plus') return Number(p.price != null ? p.price : gwPlusCost(p.days));
  if (p.kind === 'units') return Number(p.amount || 0);
  return Number(p.price || 0);
}
function gwPrizeColor(kind) {
  return kind === 'nft' ? '#A855F7' : kind === 'plus' ? '#F59E0B' : '#0EA5E9';
}
function gwPrizeIcon(kind) {
  return kind === 'nft' ? 'diamond' : kind === 'plus' ? 'star' : 'bolt';
}
function gwPrizeTitle(p) {
  if (!p) return 'Приз';
  if (p.kind === 'nft') return `NFT «${p.name || 'Карточка'}»`;
  if (p.kind === 'plus') return `Voxly Plus на ${Number(p.days) || 0} дн.`;
  return `${Number(p.amount || 0).toLocaleString('ru-RU')} юнитов`;
}
function gwRarityLabel(r) {
  return r === 'legendary' ? 'легендарный' : r === 'epic' ? 'эпический' : r === 'rare' ? 'редкий' : 'обычный';
}
function gwPrizeSub(p) {
  if (!p) return '';
  if (p.kind === 'nft') return p.rarity ? `Редкость: ${gwRarityLabel(p.rarity)}` : 'Карточка из коллекции';
  if (p.kind === 'plus') return `Оплата ${gwPlusCost(p.days).toLocaleString('ru-RU')} юнитов`;
  return 'На баланс победителя';
}
function gwToneColor(tone) {
  const map = { teal: '#14B8A6', violet: '#8B5CF6', purple: '#A855F7', pink: '#EC4899', rose: '#F43F5E', amber: '#F59E0B', orange: '#F97316', green: '#22C55E', emerald: '#10B981', sky: '#0EA5E9', blue: '#3B82F6', indigo: '#6366F1', red: '#EF4444', crimson: '#DC2626', slate: '#64748B', gray: '#6B7280', gold: '#E7C75F', cyan: '#22D3EE' };
  return map[String(tone || 'violet').toLowerCase()] || '#8B5CF6';
}
function gwFmtLeft(ms) {
  if (ms <= 0) return '0:00';
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (d > 0) return `${d} д ${h} ч`;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${m}:${String(sec).padStart(2, '0')}`;
}
function gwErrorText(msg) {
  const map = {
    insufficient_units: 'Недостаточно юнитов на балансе для призового фонда.',
    only_channel_owner: 'Розыгрыши в канале может создавать только его владелец.',
    not_a_channel: 'Розыгрыши доступны только в каналах.',
    giveaway_ended: 'Розыгрыш уже завершён.',
    creator_cannot_join: 'Организатор не может участвовать в своём розыгрыше.',
    not_subscribed: 'Сначала подпишись на канал.',
    account_restricted: 'Аккаунт ограничен — участие недоступно.',
    nft_sold_out: 'Этот NFT закончился — выбери другой приз.',
    nft_not_found: 'NFT не найден в каталоге.',
    duplicate_nft: 'Нельзя добавить один NFT дважды.',
    prizes_required: 'Добавь хотя бы один приз.',
    too_many_prizes: 'В «боксе» может быть не больше трёх призов.',
    winners_required: 'Выбери хотя бы одного победителя.',
    giveaway_not_ended: 'Время розыгрыша ещё не вышло.',
    not_active: 'Розыгрыш уже не активен.',
  };
  return map[msg] || msg || 'Попробуй ещё раз.';
}
function gwPerson(r) {
  return {
    userId: String(r && r.user_id != null ? r.user_id : ''),
    name: (r && r.name) || '',
    handle: (r && r.handle) || '',
    initials: (r && r.initials) || 'V',
    tone: (r && r.tone) || null,
    avatarUrl: (r && r.avatar_url) || null,
    place: r && typeof r.place === 'number' ? r.place : undefined,
  };
}
function gwNormalize(raw) {
  const r = Array.isArray(raw) ? raw[0] : raw;
  if (!r) return null;
  const st = {
    id: String(r.id),
    chatId: String(r.chat_id),
    creatorId: String(r.creator_id),
    style: Number(r.style != null ? r.style : 1),
    title: String(r.title != null ? r.title : ''),
    description: String(r.description != null ? r.description : ''),
    prizes: Array.isArray(r.prizes) ? r.prizes.map((p) => Object.assign({}, p, { kind: (p && p.kind) || 'units' })) : [],
    winnersCount: Number(r.winners_count != null ? r.winners_count : 1),
    totalCost: Number(r.total_cost || 0),
    status: r.status === 'finished' ? 'finished' : r.status === 'canceled' ? 'canceled' : 'active',
    endsAt: String(r.ends_at || ''),
    createdAt: String(r.created_at || ''),
    finishedAt: r.finished_at ? String(r.finished_at) : null,
    participantsCount: Number(r.participants_count || 0),
    joined: !!r.joined,
    iAmCreator: !!r.i_am_creator,
    winners: Array.isArray(r.winners) ? r.winners.map(gwPerson) : [],
    participants: Array.isArray(r.participants) ? r.participants.map(gwPerson) : [],
    creatorBalance: typeof r.creator_balance === 'number' ? r.creator_balance : undefined,
    _at: Date.now(),
  };
  return st;
}
async function gwRpc(name, params) {
  const { data, error } = await sb.rpc(name, params);
  if (error) throw new Error(gwErrorText(error.message));
  const st = gwNormalize(data);
  if (st) gwCache.set(st.id, st);
  return st;
}
function gwAvHtml(p, cls, extraStyle) {
  const url = p.avatarUrl ? resolveMediaUrl(p.avatarUrl) : '';
  return `<span class="gw-av${cls ? ' ' + cls : ''}" style="background:${gwToneColor(p.tone)};${extraStyle || ''}">${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.style.display='none'">` : esc(String(p.initials || 'V').slice(0, 1).toUpperCase())}</span>`;
}
function gwLoadingHtml() {
  return `<div class="gw-loading">${ic('gift', 22)}<span>Загружаем розыгрыш…</span></div>`;
}
function gwCardInner(g) {
  const spec = gwSpec(g.style);
  const now = Date.now();
  const endsMs = g.endsAt ? Date.parse(g.endsAt) : 0;
  const leftMs = Math.max(0, endsMs - now);
  const expired = endsMs > 0 && now >= endsMs;
  const active = g.status === 'active';
  const first = g.prizes[0] || { kind: 'units', amount: 0 };
  const box = g.prizes.length > 1;
  const boxCost = g.prizes.reduce((sum, p) => sum + gwPrizePrice(p), 0);
  const totalCost = boxCost * g.winnersCount;
  const progress = endsMs > 0 && g.createdAt ? Math.max(0, Math.min(1, 1 - leftMs / Math.max(1, endsMs - Date.parse(g.createdAt)))) : 1;
  const expanded = gwExpanded.has(g.id);
  const coverImg = first.kind === 'nft' && first.image ? resolveMediaUrl(first.image) : '';
  let h = '';
  h += `<div class="gw-cover" style="background:${spec.soft}">`;
  h += `<span class="gw-glow" style="background:${spec.accent}"></span>`;
  if (coverImg) h += `<div class="gw-cover-ico has-img" style="border-color:${spec.accent}88"><img src="${esc(coverImg)}" alt="" loading="lazy" onerror="this.style.display='none'"></div>`;
  else h += `<div class="gw-cover-ico" style="border-color:${spec.accent}88;background:${spec.accent}26;color:#fff">${ic(box ? 'gift' : spec.icon, 30)}</div>`;
  if (!active) h += `<div class="gw-cover-shade"></div><div class="gw-cover-badge" style="color:${g.status === 'finished' ? '#F7D774' : '#FCA5A5'}">${ic(g.status === 'finished' ? 'trophy' : 'x', 15)} ${g.status === 'finished' ? 'ЗАВЕРШЁН' : 'ОТМЕНЁН'}</div>`;
  h += `</div>`;

  h += `<div class="gw-body">`;
  h += `<div class="gw-top"><span class="gw-pill" style="color:${spec.accent};background:${spec.soft};border-color:${spec.accent}55">${ic('gift', 11)} РОЗЫГРЫШ</span>`;
  if (active) h += `<span class="gw-live${expired ? ' off' : ''}"><i class="gw-dot"></i>${expired ? 'подводим итоги…' : 'идёт'}</span>`;
  if (active && !expired) h += `<span class="gw-timer">${ic('clock', 13)}<span data-gw-timer>${esc(gwFmtLeft(leftMs))}</span></span>`;
  h += `</div>`;

  const pc = gwPrizeColor(first.kind);
  h += `<div class="gw-head"><div class="gw-prize-ico" style="color:${pc};background:${pc}22;border-color:${pc}55">${ic(gwPrizeIcon(first.kind), 22)}</div>`;
  h += `<div class="gw-head-txt"><div class="gw-title">${esc(g.title || 'Розыгрыш')}</div><div class="gw-sub">${esc((box ? `Бокс из ${g.prizes.length} призов` : gwPrizeTitle(first)) + ' · ' + g.winnersCount + ' ' + gwPlural(g.winnersCount, 'победитель', 'победителя', 'победителей'))}</div></div></div>`;
  if (g.description) h += `<div class="gw-desc">${esc(g.description)}</div>`;

  if (box) {
    h += `<div class="gw-prizes">`;
    for (const p of g.prizes) {
      const c = gwPrizeColor(p.kind);
      h += `<div class="gw-prize-row" style="border-color:${c}44;background:${c}12"><span class="gw-prize-row-ico" style="background:${c}22;color:${c}">${ic(gwPrizeIcon(p.kind), 16)}</span><span class="gw-prize-row-txt"><b>${esc(gwPrizeTitle(p))}</b><small>${esc(gwPrizeSub(p))}</small></span><span class="gw-prize-row-price" style="color:${c}">${gwPrizePrice(p).toLocaleString('ru-RU')}</span></div>`;
    }
    h += `</div>`;
  }

  if (active) {
    h += `<div class="gw-stats"><div class="gw-stat"><span>Участников</span><b>${g.participantsCount}</b></div><div class="gw-stat"><span>Призов</span><b>${g.winnersCount * g.prizes.length}</b></div><div class="gw-stat"><span>Фонд</span><b>${totalCost.toLocaleString('ru-RU')}</b></div></div>`;
    h += `<div class="gw-progress"><i style="width:${Math.round(progress * 100)}%;background:${spec.accent}"></i></div>`;
  }

  if (g.participants.length > 0 || active) {
    h += `<div class="gw-parts">`;
    if (g.participants.length > 0) {
      h += `<span class="gw-avs">${g.participants.slice(0, 5).map((p) => gwAvHtml(p)).join('')}${g.participantsCount > 5 ? `<span class="gw-av gw-av-more">+${g.participantsCount - 5}</span>` : ''}</span>`;
    }
    h += `<span class="gw-parts-txt">${g.participantsCount > 0 ? `<b>${g.participantsCount}</b> ${gwPlural(g.participantsCount, 'участник', 'участника', 'участников')}` : active ? 'Пока никто не участвует — будь первым!' : 'Участников не было'}</span></div>`;
  }

  if (g.winners.length > 0) {
    h += `<div class="gw-winners"><div class="gw-mini">${ic('trophy', 12)} ПОБЕДИТЕЛИ</div>`;
    for (const w of g.winners) {
      h += `<div class="gw-winner">${gwAvHtml(w, 'lg', 'border-color:#F59E0B')}<span class="gw-winner-txt"><b>${esc(w.name || '@' + w.handle)}</b><small>@${esc(w.handle)} · место #${esc(w.place != null ? w.place : '')}</small></span><span class="gw-winner-trophy">${ic('trophy', 16)}</span></div>`;
    }
    h += `</div>`;
  }

  if (g.status === 'canceled') h += `<div class="gw-cancel-note">Розыгрыш отменён организатором. Если ты участвовал(а), ждать призов не нужно.</div>`;

  h += `<button class="gw-cond-head" data-gw-act="cond" data-gw-id="${esc(g.id)}" type="button"><span>${ic('scroll', 15)} Условия розыгрыша</span><span class="gw-cond-chev">${ic(expanded ? 'chevronUp' : 'chevronDown', 16)}</span></button>`;
  if (expanded) {
    const conds = [
      'Итоги подводятся случайно среди всех участников. Один аккаунт — один билет.',
      `Призы: ${g.prizes.map(gwPrizeTitle).join(' + ')}. Победителей: ${g.winnersCount}.`,
      `Призовой фонд оплачен организатором: ${totalCost.toLocaleString('ru-RU')} юнитов. Призы выдаются автоматически после окончания.`,
    ];
    h += `<div class="gw-conds">${conds.map((t, i) => `<div class="gw-cond-row"><span class="gw-cond-num" style="color:${spec.accent};background:${spec.accent}22">${i + 1}</span><span>${esc(t)}</span></div>`).join('')}</div>`;
  }

  if (active && !expired) {
    if (g.joined) {
      h += `<div class="gw-actions"><span class="gw-joined">${ic('check', 16)} Ты участвуешь</span><button class="gw-icon-btn" data-gw-act="leave" data-gw-id="${esc(g.id)}" type="button" title="Выйти из розыгрыша" aria-label="Выйти из розыгрыша">${ic('leave', 17)}</button></div>`;
    } else if (g.iAmCreator) {
      h += `<div class="gw-owner-note" style="color:${spec.accent};border-color:${spec.accent}44;background:${spec.soft}">${ic('shield', 15)} Это твой розыгрыш · фонд ${totalCost.toLocaleString('ru-RU')} юнитов уже списан</div><div class="gw-actions"><button class="gw-btn gw-btn-ghost" data-gw-act="finish" data-gw-id="${esc(g.id)}" type="button">${ic('trophy', 16)} Итоги</button><button class="gw-icon-btn danger" data-gw-act="cancel" data-gw-id="${esc(g.id)}" type="button" title="Отменить розыгрыш" aria-label="Отменить розыгрыш">${ic('x', 17)}</button></div>`;
    } else {
      h += `<button class="gw-btn gw-btn-main" style="background:${spec.accent}" data-gw-act="join" data-gw-id="${esc(g.id)}" type="button">${ic('ticket', 17)} Участвовать</button>`;
    }
  } else if (active) {
    h += `<div class="gw-owner-note muted-note">${ic('clock', 15)} Выбираем победителей…</div>`;
  }
  h += `</div>`;
  return h;
}
function gwPaint(el) {
  if (!el) return;
  const id = el.getAttribute('data-gw-card');
  const g = gwCache.get(id);
  if (!g) return;
  el.innerHTML = gwCardInner(g);
  el.setAttribute('data-gw-status', g.status);
  el.style.setProperty('--gwa', gwSpec(g.style).accent);
}
function gwPaintAll(id) {
  $$('[data-gw-card]').forEach((el) => {
    if (el.getAttribute('data-gw-card') === id) gwPaint(el);
  });
}
async function gwLoad(id) {
  try {
    const { data, error } = await sb.rpc('giveaway_state', { p_giveaway_id: id });
    if (error) return;
    const g = gwNormalize(data);
    if (g) {
      gwCache.set(id, g);
      gwPaintAll(id);
    }
  } catch (e) {
    /* карточка останется в прежнем состоянии */
  }
}
function gwInit(box) {
  $$('[data-gw-card]', box || document).forEach((el) => {
    const id = el.getAttribute('data-gw-card');
    if (!id) return;
    const g = gwCache.get(id);
    if (g) gwPaint(el);
    if (!g || Date.now() - (g._at || 0) > 5000) void gwLoad(id);
  });
}
async function gwAction(act, id) {
  if (!id) return;
  if (act === 'cond') {
    if (gwExpanded.has(id)) gwExpanded.delete(id);
    else gwExpanded.add(id);
    gwPaintAll(id);
    return;
  }
  const rpcMap = { join: 'join_giveaway', leave: 'leave_giveaway', finish: 'finish_channel_giveaway', cancel: 'cancel_channel_giveaway' };
  const name = rpcMap[act];
  if (!name || gwBusy.has(id)) return;
  if (act === 'finish' && !confirm('Подвести итоги сейчас?\nРозыгрыш завершится досрочно, победители будут выбраны среди текущих участников.')) return;
  if (act === 'cancel' && !confirm('Отменить розыгрыш?\nУчастники не получат призы, а стоимость призов вернётся на твой баланс.')) return;
  gwBusy.add(id);
  try {
    const st = await gwRpc(name, { p_giveaway_id: id });
    if (st) gwPaintAll(id);
    if (act === 'join') toast('Ты участвуешь в розыгрыше');
    if (act === 'leave') toast('Ты вышел из розыгрыша');
    if (act === 'finish') toast('Итоги подведены');
    if (act === 'cancel') {
      toast('Розыгрыш отменён');
      await gwRefreshBalance();
    }
  } catch (e) {
    toast(e && e.message ? e.message : 'Не удалось выполнить', 'error');
    void gwLoad(id);
  } finally {
    gwBusy.delete(id);
  }
}
function gwTick() {
  const now = Date.now();
  const seen = new Set();
  $$('[data-gw-card]').forEach((el) => {
    const id = el.getAttribute('data-gw-card');
    if (!id || seen.has(id)) return;
    seen.add(id);
    const g = gwCache.get(id);
    if (!g || g.status !== 'active') return;
    const endsMs = g.endsAt ? Date.parse(g.endsAt) : 0;
    const left = Math.max(0, endsMs - now);
    const expired = endsMs > 0 && now >= endsMs;
    el.querySelectorAll('[data-gw-timer]').forEach((t) => {
      t.textContent = gwFmtLeft(left);
    });
    if (expired) {
      if (el.getAttribute('data-gw-expired') !== '1') {
        el.setAttribute('data-gw-expired', '1');
        gwPaintAll(id);
      }
      if (!gwFinishing.has(id)) {
        gwFinishing.add(id);
        void (async () => {
          try {
            await gwRpc('finish_channel_giveaway', { p_giveaway_id: id });
            gwPaintAll(id);
          } catch (e) {
            /* попробуем позже */
          } finally {
            setTimeout(() => gwFinishing.delete(id), 5000);
          }
        })();
      }
    } else if (Date.now() - (g._at || 0) > 20000) {
      g._at = Date.now();
      void gwLoad(id);
    }
  });
}
setInterval(gwTick, 1000);

/* ---------- Конструктор розыгрыша ---------- */

function gwApiPrize(p) {
  if (p.kind === 'nft') return { kind: 'nft', asset_id: p.assetId };
  if (p.kind === 'plus') return { kind: 'plus', days: p.days };
  return { kind: 'units', amount: p.amount };
}
function gwKindOptsHtml() {
  const d = gwDraft;
  if (!d) return '';
  if (d.kind === 'units') {
    return `<div class="gw-chips">${GW_UNIT_PRESETS.map((a) => `<button class="gw-chip${d.unitAmount === a ? ' active' : ''}" data-gwc-upreset="${a}" type="button">${a.toLocaleString('ru-RU')}</button>`).join('')}<input class="set-input gw-num" id="gwcUnits" type="number" min="1" max="1000000" value="${esc(d.unitAmount)}" inputmode="numeric" aria-label="Сумма юнитов"></div>`;
  }
  if (d.kind === 'plus') {
    return `<div class="gw-chips">${GW_PLUS_DAYS.map((x) => `<button class="gw-chip${d.plusDays === x ? ' active' : ''}" data-gwc-pdays="${x}" type="button">${x === 365 ? '1 год' : x + ' дн'} · ${gwPlusCost(x).toLocaleString('ru-RU')}</button>`).join('')}</div>`;
  }
  if (d.nftLoading || d.nftCatalog === null) return `<div class="gw-hint">${ic('diamond', 14)} Загружаем NFT…</div>`;
  if (!d.nftCatalog.length) return `<div class="gw-hint">Нет доступных NFT для розыгрыша.</div>`;
  return `<div class="gw-nft-grid">${d.nftCatalog.map((a) => {
    const rc = RARITY_COLOR[a.rarity] || '#94A3B8';
    const added = d.prizes.some((p) => p.kind === 'nft' && p.assetId === a.id);
    return `<button class="gw-nft-card${added ? ' added' : ''}" data-gwc-nft="${esc(a.id)}" type="button" style="border-color:${rc}"${added ? ' disabled' : ''} title="${esc(a.name)}">
      <span class="gw-nft-art">${a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ic('diamond', 26)}</span>
      <span class="gw-nft-name">${esc(a.name || '')}</span>
      <span class="gw-nft-meta" style="color:${rc}">${esc(gwRarityLabel(a.rarity))}</span>
      <span class="gw-nft-foot"><b>${esc(a.price)}</b> юнитов${added ? ' · добавлен' : ''}</span>
    </button>`;
  }).join('')}</div>`;
}
function gwPrizeEditRow(p, i) {
  const c = gwPrizeColor(p.kind);
  let extra = '';
  if (p.kind === 'plus') {
    extra = `<div class="gw-chips gw-chips-sm">${GW_PLUS_DAYS.map((x) => `<button class="gw-chip gw-chip-sm${p.days === x ? ' active' : ''}" data-gwc-ppdays="${i}:${x}" type="button">${x === 365 ? '1 год' : x + ' дн'}</button>`).join('')}</div>`;
  } else if (p.kind === 'units') {
    extra = `<div class="gw-chips gw-chips-sm">${GW_UNIT_PRESETS.map((a) => `<button class="gw-chip gw-chip-sm${p.amount === a ? ' active' : ''}" data-gwc-ppamt="${i}:${a}" type="button">${a.toLocaleString('ru-RU')}</button>`).join('')}</div>`;
  }
  return `<div class="gw-edit-row" style="border-color:${c}55;background:${c}0f"><span class="gw-edit-ico" style="background:${c}22;color:${c}">${ic(gwPrizeIcon(p.kind), 17)}</span><span class="gw-edit-txt"><b>${esc(gwPrizeTitle(p))}</b><small>Стоимость: ${gwPrizePrice(p).toLocaleString('ru-RU')} юнитов за победителя</small>${extra}</span><button class="gw-icon-btn gw-icon-btn-sm" data-gwc-pdel="${i}" type="button" title="Убрать приз" aria-label="Убрать приз">${ic('x', 15)}</button></div>`;
}
function gwComposerHtml() {
  const d = gwDraft;
  return `<div class="gw-form">
    <div class="gw-form-sub">${ic('gift', 15)} Розыгрыш в канале «${esc(state.activeChat && state.activeChat.name ? state.activeChat.name : '')}» · баланс <b>${gwBal().toLocaleString('ru-RU')}</b> юнитов</div>
    <div class="gw-field"><div class="gw-label">Оформление карточки</div><div class="gw-styles">${GW_STYLES.map((s) => `<button class="gw-style-btn${d.style === s.id ? ' active' : ''}" data-gwc-style="${s.id}" type="button" title="${esc(s.name)}" aria-label="${esc(s.name)}" style="--gwa:${s.accent};--gws:${s.soft}">${ic(s.icon, 18)}</button>`).join('')}</div></div>
    <div class="gw-field"><div class="gw-label">Название</div><input class="set-input gw-inp" id="gwcTitle" type="text" maxlength="120" placeholder="Например, Джекпот" autocomplete="off"></div>
    <div class="gw-field"><div class="gw-label">Описание (необязательно)</div><textarea class="set-input gw-inp gw-ta" id="gwcDesc" maxlength="600" rows="2" placeholder="Коротко о розыгрыше"></textarea></div>
    <div class="gw-field"><div class="gw-label">Призовой бокс · <span id="gwcCount">${d.prizes.length}</span>/${GW_MAX_PRIZES}</div><div id="gwcPrizes" class="gw-edit-list"></div>
      <div class="gw-add-box"><div class="segmented gw-kind-tabs">${[['units', 'Юниты'], ['plus', 'Voxly Plus'], ['nft', 'NFT']].map(([k, label]) => `<button class="segmented-btn${d.kind === k ? ' active' : ''}" data-gwc-kind="${k}" type="button">${label}</button>`).join('')}</div><div id="gwcKindOpts" class="gw-kind-opts"></div><button class="btn btn-ghost btn-sm gw-add-prize" id="gwcAddPrize" type="button">${ic('plus', 14)} Добавить приз</button></div></div>
    <div class="gw-field gw-row-between"><div><div class="gw-label">Победителей</div><div class="gw-hint">Каждому — весь бокс</div></div><div class="gw-stepper"><button class="gw-step-btn" id="gwcWMinus" type="button" aria-label="Меньше">${ic('minus', 16)}</button><span id="gwcWVal">${d.winners}</span><button class="gw-step-btn" id="gwcWPlus" type="button" aria-label="Больше">${ic('plus', 16)}</button></div></div>
    <div class="gw-field"><div class="gw-label">Длительность</div><div class="gw-durs">${GW_DURATIONS.map((x) => `<button class="gw-chip${d.minutes === x.min ? ' active' : ''}" data-gwc-dur="${x.min}" type="button">${x.label}</button>`).join('')}</div></div>
    <div class="gw-total" id="gwcTotal"></div>
    <div class="set-error" id="gwcErr" hidden></div>
    <button class="btn btn-primary gw-create-btn" id="gwcCreate" type="button">${ic('gift', 16)} Создать розыгрыш</button>
    <div class="gw-footnote">Стоимость призов списывается сразу. Если розыгрыш отменить или участников не будет — юниты вернутся.</div>
  </div>`;
}
function gwRefreshComposer(wrap) {
  const d = gwDraft;
  if (!d) return;
  $$('[data-gwc-style]', wrap).forEach((b) => b.classList.toggle('active', Number(b.getAttribute('data-gwc-style')) === d.style));
  $$('[data-gwc-kind]', wrap).forEach((b) => b.classList.toggle('active', b.getAttribute('data-gwc-kind') === d.kind));
  const opts = $('#gwcKindOpts', wrap);
  if (opts) opts.innerHTML = gwKindOptsHtml();
  const addBtn = $('#gwcAddPrize', wrap);
  if (addBtn) addBtn.style.display = d.kind === 'nft' ? 'none' : '';
  const list = $('#gwcPrizes', wrap);
  if (list) list.innerHTML = d.prizes.length ? d.prizes.map((p, i) => gwPrizeEditRow(p, i)).join('') : `<div class="gw-empty-prizes">${ic('gift', 20)}<span>Пока пусто. Добавь NFT, Voxly Plus или юниты.</span></div>`;
  const wv = $('#gwcWVal', wrap);
  if (wv) wv.textContent = String(d.winners);
  $$('[data-gwc-dur]', wrap).forEach((b) => b.classList.toggle('active', Number(b.getAttribute('data-gwc-dur')) === d.minutes));
  const cnt = $('#gwcCount', wrap);
  if (cnt) cnt.textContent = String(d.prizes.length);
  gwUpdateTotal(wrap);
}
function gwUpdateTotal(wrap) {
  const d = gwDraft;
  if (!d) return;
  const boxCost = d.prizes.reduce((s, p) => s + gwPrizePrice(p), 0);
  const total = boxCost * d.winners;
  const bal = gwBal();
  const over = total > bal;
  const can = total <= bal && d.prizes.length > 0;
  const el = $('#gwcTotal', wrap);
  if (el) el.innerHTML = `<div class="gw-total-txt"><span class="gw-total-k">Спишется с баланса</span><b class="gw-total-v${over ? ' bad' : ''}">${total.toLocaleString('ru-RU')} юнитов</b><span class="gw-total-sub">${d.prizes.length ? `${boxCost.toLocaleString('ru-RU')} × ${d.winners} ${gwPlural(d.winners, 'победитель', 'победителя', 'победителей')} · останется ${Math.max(0, bal - total).toLocaleString('ru-RU')} юнитов` : 'Добавь приз'}</span></div><span class="gw-total-ico${over ? ' bad' : ''}">${ic('wallet', 22)}</span>`;
  const btn = $('#gwcCreate', wrap);
  if (btn) {
    btn.disabled = d.busy || !can;
    btn.style.opacity = d.busy || !can ? '.45' : '1';
    btn.innerHTML = d.busy ? 'Создаю…' : total > 0 ? `${ic('gift', 16)} Создать за ${total.toLocaleString('ru-RU')} юнитов` : `${ic('gift', 16)} Создать розыгрыш`;
  }
  const err = $('#gwcErr', wrap);
  if (err && !d.error) err.hidden = true;
}
function gwComposerError(wrap, msg) {
  if (!gwDraft) return;
  gwDraft.error = msg || 'Ошибка';
  const err = $('#gwcErr', wrap);
  if (err) { err.textContent = gwDraft.error; err.hidden = false; }
}
function gwDraftAddPrize(wrap, prize) {
  const d = gwDraft;
  if (!d) return;
  if (d.prizes.length >= GW_MAX_PRIZES) { gwComposerError(wrap, `В «боксе» может быть не больше ${GW_MAX_PRIZES} призов.`); return; }
  if (prize.kind === 'nft' && d.prizes.some((x) => x.kind === 'nft' && x.assetId === prize.assetId)) { gwComposerError(wrap, 'Этот NFT уже добавлен.'); return; }
  if (prize.kind === 'units' && !(prize.amount >= 1)) { gwComposerError(wrap, 'Сумма должна быть больше нуля.'); return; }
  d.error = '';
  d.prizes.push(prize);
  gwRefreshComposer(wrap);
}
async function gwLoadCatalogForComposer(wrap) {
  const d = gwDraft;
  if (!d || d.nftCatalog !== null || d.nftLoading) return;
  d.nftLoading = true;
  if (d.kind === 'nft') gwRefreshComposer(wrap);
  try {
    const list = await fetchMarketCatalog();
    if (!gwDraft) return;
    gwDraft.nftCatalog = (list || []).filter((a) => !a.soldOut && (a.unlimited || (a.available || 0) >= 1));
  } catch (e) {
    if (!gwDraft) return;
    gwDraft.nftCatalog = [];
  }
  if (!gwDraft) return;
  gwDraft.nftLoading = false;
  if (gwDraft.kind === 'nft') gwRefreshComposer(wrap);
}
function gwOpenComposer() {
  const chat = state.activeChat;
  if (!chat || !chat.isChannel) return;
  gwDraft = { chatId: chat.id, style: 1, kind: 'units', prizes: [], winners: 1, minutes: 1440, plusDays: 30, unitAmount: 500, nftCatalog: null, nftLoading: false, busy: false, error: '' };
  const wrap = openModal('Новый розыгрыш', gwComposerHtml());
  wrap.classList.add('gw-modal');
  gwRefreshComposer(wrap);
  wrap.addEventListener('click', (e) => {
    const d = gwDraft;
    if (!d) return;
    const t = e.target && e.target.closest ? e.target.closest('[data-gwc-style],[data-gwc-kind],[data-gwc-upreset],[data-gwc-pdays],[data-gwc-dur],[data-gwc-pdel],[data-gwc-ppdays],[data-gwc-ppamt],[data-gwc-nft],#gwcAddPrize,#gwcWMinus,#gwcWPlus,#gwcCreate,#gwcNftRefresh') : null;
    if (!t) return;
    e.preventDefault();
    if (t.id === 'gwcCreate') { void gwCreate(wrap); return; }
    if (t.id === 'gwcWMinus') { d.winners = Math.max(1, d.winners - 1); gwRefreshComposer(wrap); return; }
    if (t.id === 'gwcWPlus') { d.winners = Math.min(GW_MAX_WINNERS, d.winners + 1); gwRefreshComposer(wrap); return; }
    if (t.id === 'gwcAddPrize') {
      if (d.kind === 'units') gwDraftAddPrize(wrap, { kind: 'units', amount: Math.max(1, Math.min(1000000, parseInt(d.unitAmount, 10) || 500)) });
      else if (d.kind === 'plus') gwDraftAddPrize(wrap, { kind: 'plus', days: d.plusDays });
      return;
    }
    if (t.hasAttribute('data-gwc-style')) { d.style = Number(t.getAttribute('data-gwc-style')); gwRefreshComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-kind')) { d.kind = t.getAttribute('data-gwc-kind'); gwRefreshComposer(wrap); if (d.kind === 'nft') void gwLoadCatalogForComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-upreset')) { d.unitAmount = Number(t.getAttribute('data-gwc-upreset')); gwRefreshComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-pdays')) { d.plusDays = Number(t.getAttribute('data-gwc-pdays')); gwRefreshComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-dur')) { d.minutes = Number(t.getAttribute('data-gwc-dur')); gwRefreshComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-pdel')) { d.prizes.splice(Number(t.getAttribute('data-gwc-pdel')), 1); d.error = ''; gwRefreshComposer(wrap); return; }
    if (t.hasAttribute('data-gwc-ppdays')) { const [i, days] = t.getAttribute('data-gwc-ppdays').split(':').map(Number); if (d.prizes[i] && d.prizes[i].kind === 'plus') { d.prizes[i].days = days; d.error = ''; gwRefreshComposer(wrap); } return; }
    if (t.hasAttribute('data-gwc-ppamt')) { const [i, amount] = t.getAttribute('data-gwc-ppamt').split(':').map(Number); if (d.prizes[i] && d.prizes[i].kind === 'units') { d.prizes[i].amount = amount; d.error = ''; gwRefreshComposer(wrap); } return; }
    if (t.hasAttribute('data-gwc-nft')) {
      const id = t.getAttribute('data-gwc-nft');
      const a = (d.nftCatalog || []).find((x) => x.id === id);
      if (a) gwDraftAddPrize(wrap, { kind: 'nft', assetId: a.id, asset: a });
      return;
    }
  });
  wrap.addEventListener('input', (e) => {
    const d = gwDraft;
    if (!d) return;
    const t = e.target;
    if (!t) return;
    if (t.id === 'gwcUnits') { const n = parseInt(String(t.value).replace(/\D/g, ''), 10); d.unitAmount = Number.isFinite(n) ? Math.min(1000000, n) : 0; }
  });
}
async function gwCreate(wrap) {
  const d = gwDraft;
  if (!d || d.busy) return;
  d.error = '';
  if (!d.prizes.length) { gwComposerError(wrap, 'Добавь хотя бы один приз.'); return; }
  const total = d.prizes.reduce((s, p) => s + gwPrizePrice(p), 0) * d.winners;
  if (total > gwBal()) { gwComposerError(wrap, `Не хватает юнитов: нужно ${total.toLocaleString('ru-RU')}, на балансе ${gwBal().toLocaleString('ru-RU')}.`); return; }
  const titleEl = $('#gwcTitle', wrap);
  const descEl = $('#gwcDesc', wrap);
  d.busy = true;
  gwUpdateTotal(wrap);
  try {
    const { data, error } = await sb.rpc('create_channel_giveaway', {
      p_chat_id: d.chatId,
      p_style: d.style,
      p_title: ((titleEl && titleEl.value) || '').trim() || 'Розыгрыш',
      p_description: ((descEl && descEl.value) || '').trim(),
      p_prizes: d.prizes.map(gwApiPrize),
      p_winners: d.winners,
      p_minutes: d.minutes,
    });
    if (error) throw new Error(gwErrorText(error.message));
    const st = gwNormalize(data);
    if (st) gwCache.set(st.id, st);
    gwDraft = null;
    closeModal();
    toast('Розыгрыш создан');
    await gwRefreshBalance();
    await reloadMessages();
  } catch (e) {
    d.busy = false;
    gwComposerError(wrap, e && e.message ? e.message : 'Не удалось создать розыгрыш');
    gwUpdateTotal(wrap);
  }
}

document.addEventListener('click', (e) => {
  const t = e.target && e.target.closest ? e.target.closest('[data-gw-act]') : null;
  if (!t) return;
  e.preventDefault();
  e.stopPropagation();
  void gwAction(t.getAttribute('data-gw-act'), t.getAttribute('data-gw-id'));
}, true);

/* ============================ БИБЛИОТЕКА МУЗЫКИ ============================ */

const MUSIC_QUOTA_BYTES = 60 * 1024 * 1024;
const MUSIC_AUDIO_RE = /\.(mp3|wav|ogg|oga|m4a|aac|flac|opus|webm|weba)$/i;
const musicState = { tracks: [], loaded: false, loading: false, audio: null, playingId: null, uploading: false };
const sharedMusic = { audio: null, channel: null, state: null, trackId: null, current: null, chatId: null, tracks: [], loading: false, wrap: null, tab: 'all', heartbeat: null, watch: null, synced: false };

function musicFmtSize(bytes) {
  const b = Number(bytes || 0);
  if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(b >= 10 * 1024 * 1024 ? 0 : 1).replace('.', ',') + ' МБ';
  if (b >= 1024) return Math.round(b / 1024) + ' КБ';
  return b + ' Б';
}
function musicFmtTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function musicParseName(name) {
  const base = String(name || '').replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').trim() || 'Без названия';
  const m = base.match(/^(.{1,60}?)\s+[-–—]\s+(.{1,120})$/);
  if (m) return { artist: m[1].trim(), title: m[2].trim() };
  return { artist: '', title: base.slice(0, 120) };
}
async function musicLoadTracks(force) {
  if (musicState.loading) return musicState.tracks;
  if (musicState.loaded && !force) return musicState.tracks;
  musicState.loading = true;
  try {
    const { data, error } = await sb.from('music_tracks').select('*').order('created_at', { ascending: false }).limit(300);
    if (error) throw error;
    musicState.tracks = data || [];
    musicState.loaded = true;
  } catch (e) {
    /* ignore */
  } finally {
    musicState.loading = false;
  }
  return musicState.tracks;
}
function musicMyTracks() {
  const uid = state.session && state.session.user ? state.session.user.id : '';
  return musicState.tracks.filter((t) => t.profile_id === uid);
}
function musicStopAudio() {
  if (musicState.audio) {
    try { musicState.audio.pause(); } catch (e) { /* ignore */ }
    musicState.audio = null;
  }
  musicState.playingId = null;
}
function musicTrackRowHtml(t, mine, host) {
  const playing = musicState.playingId === t.id;
  const when = t.created_at ? new Date(t.created_at).toLocaleDateString('ru-RU') : '';
  return `<div class="music-row${playing ? ' playing' : ''}" data-music-row="${esc(t.id)}">
    <button class="music-play${playing ? ' on' : ''}" data-music-play="${esc(t.id)}" type="button" title="${playing ? 'Пауза' : 'Слушать'}" aria-label="${playing ? 'Пауза' : 'Слушать'}">${ic(playing ? 'pause' : 'play', 16)}</button>
    <span class="music-row-txt"><b>${esc(t.title || 'Без названия')}</b><small>${esc([t.artist || '', musicFmtSize(t.size_bytes), when].filter(Boolean).join(' · '))}</small></span>
    ${mine ? `<button class="gw-icon-btn gw-icon-btn-sm" data-music-del="${esc(t.id)}" type="button" title="Удалить трек" aria-label="Удалить трек">${ic('trash', 15)}</button>` : ''}
  </div>`;
}
function musicRenderSettings(host) {
  if (!host || !document.body.contains(host)) return;
  const uid = state.session && state.session.user ? state.session.user.id : '';
  const mine = musicState.tracks.filter((t) => t.profile_id === uid);
  const used = mine.reduce((sum, t) => sum + Number(t.size_bytes || 0), 0);
  const pct = Math.min(100, Math.round((used / MUSIC_QUOTA_BYTES) * 100));
  const usedEl = $('#musicUsed', host);
  if (usedEl) usedEl.textContent = musicFmtSize(used);
  const cntEl = $('#musicCount', host);
  if (cntEl) cntEl.textContent = mine.length ? `${mine.length} ${gwPlural(mine.length, 'трек', 'трека', 'треков')}` : 'треков пока нет';
  const bar = $('#musicBar', host);
  if (bar) bar.style.width = pct + '%';
  const list = $('#musicTrackList', host);
  if (!list) return;
  if (!musicState.loaded) { list.innerHTML = `<div class="empty-hint">Загружаем треки…</div>`; return; }
  list.innerHTML = mine.length
    ? mine.map((t) => musicTrackRowHtml(t, true, host)).join('')
    : `<div class="empty-hint">У тебя пока нет загруженных треков.<br>Нажми «Загрузить треки» — можно выбрать сразу несколько файлов.</div>`;
  const others = musicState.tracks.filter((t) => t.profile_id !== uid);
  const allList = $('#musicAllList', host);
  if (allList) {
    allList.innerHTML = others.length
      ? others.slice(0, 30).map((t) => musicTrackRowHtml(t, false, host)).join('')
      : `<div class="empty-hint">Другие пользователи ещё не загрузили треки.</div>`;
  }
  $$('[data-music-play]', host).forEach((b) => b.addEventListener('click', () => musicTogglePlay(b.getAttribute('data-music-play'), host)));
  $$('[data-music-del]', host).forEach((b) => b.addEventListener('click', () => void musicDeleteTrack(b.getAttribute('data-music-del'), host)));
}
async function musicRefreshSettings(host) {
  await musicLoadTracks(true);
  if (!state.session) return;
  musicRenderSettings(host);
}
function musicTogglePlay(id, host) {
  const t = musicState.tracks.find((x) => x.id === id);
  if (!t) return;
  if (musicState.playingId === id && musicState.audio) {
    musicStopAudio();
    musicRenderSettings(host);
    return;
  }
  musicStopAudio();
  const audio = new Audio(resolveMediaUrl(t.url));
  audio.preload = 'auto';
  musicState.audio = audio;
  musicState.playingId = id;
  audio.addEventListener('ended', () => {
    if (musicState.audio === audio) {
      musicState.playingId = null;
      musicRenderSettings(host);
    }
  });
  audio.addEventListener('error', () => {
    if (musicState.audio === audio) {
      musicState.playingId = null;
      toast('Не удалось воспроизвести трек', 'error');
      musicRenderSettings(host);
    }
  });
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(() => { toast('Не удалось воспроизвести трек', 'error'); });
  musicRenderSettings(host);
}
async function musicDeleteTrack(id, host) {
  const t = musicState.tracks.find((x) => x.id === id);
  if (!t) return;
  if (!confirm(`Удалить трек «${t.title || 'Без названия'}» из библиотеки?`)) return;
  try {
    const { error } = await sb.from('music_tracks').delete().eq('id', id);
    if (error) throw error;
    if (musicState.playingId === id) musicStopAudio();
    try { if (t.file_path) await sb.storage.from('attachments').remove([t.file_path]); } catch (e) { /* файл мог остаться — не критично */ }
    musicState.tracks = musicState.tracks.filter((x) => x.id !== id);
    toast('Трек удалён');
  } catch (e) {
    toast(e && e.message ? e.message : 'Не удалось удалить трек', 'error');
  }
  musicRenderSettings(host);
}
async function musicUploadFiles(fileList, host) {
  const uid = state.session && state.session.user ? state.session.user.id : '';
  const files = Array.from(fileList || []);
  if (!uid || !files.length) return;
  if (musicState.uploading) { toast('Подожди, идёт загрузка'); return; }
  await musicLoadTracks(false);
  musicState.uploading = true;
  const hint = $('#musicUploadHint', host);
  let used = musicState.tracks.filter((t) => t.profile_id === uid).reduce((s, t) => s + Number(t.size_bytes || 0), 0);
  let ok = 0;
  for (const file of files) {
    const isAudio = (file.type && file.type.indexOf('audio/') === 0) || MUSIC_AUDIO_RE.test(file.name || '');
    if (!isAudio) { toast(`«${file.name}» — не аудиофайл`, 'error'); continue; }
    if (file.size > MUSIC_QUOTA_BYTES || used + file.size > MUSIC_QUOTA_BYTES) {
      toast(`Не хватает места: «${file.name}» (${musicFmtSize(file.size)}). Свободно ${musicFmtSize(Math.max(0, MUSIC_QUOTA_BYTES - used))} из 60 МБ`, 'error');
      continue;
    }
    if (hint) hint.textContent = `Загружаем «${file.name}» (${musicFmtSize(file.size)})…`;
    try {
      const token = await getAccessToken();
      const ext = (String(file.name || '').match(/\.[a-z0-9]{1,6}$/i) || [''])[0].toLowerCase();
      const fname = 't_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8) + ext;
      const path = `music/${uid}/${fname}`;
      const res = await fetch(`${SUPABASE_URL}/storage/v1/object/attachments/${path}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, apikey: SUPABASE_ANON_KEY, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'true' },
        body: file,
      });
      if (!res.ok) throw new Error(`Не удалось загрузить файл (${res.status})`);
      const url = `https://bqantrmbiidxtkygoxbx.supabase.co/storage/v1/object/public/attachments/${path}`;
      const meta = musicParseName(file.name || '');
      const { data: row, error } = await sb.from('music_tracks').insert({ profile_id: uid, title: meta.title, artist: meta.artist, file_path: path, url, size_bytes: file.size }).select().single();
      if (error) {
        try { await sb.storage.from('attachments').remove([path]); } catch (e2) { /* ignore */ }
        throw new Error(error.message === 'music_quota_exceeded' ? 'Превышен лимит 60 МБ на аккаунт' : (error.message || 'Ошибка сохранения трека'));
      }
      if (row) musicState.tracks.unshift(row);
      used += file.size;
      ok += 1;
    } catch (e) {
      toast(e && e.message ? e.message : `Не удалось загрузить «${file.name}»`, 'error');
    }
  }
  musicState.uploading = false;
  if (hint) hint.textContent = '';
  if (ok) toast(ok === 1 ? 'Трек загружен в библиотеку' : `Загружено треков: ${ok}`);
  if (!musicState.loaded) musicState.loaded = true;
  musicRenderSettings(host);
}
function settingsMusicHtml() {
  return `
  <section class="set-card">
    <div class="set-card-title">Музыка</div>
    <p class="muted small">Загружай свою музыку — до 60 МБ на аккаунт. Треки из библиотеки можно слушать вместе с друзьями в любом чате: «Меню чата → Общий плеер».</p>
    <div class="music-quota">
      <div class="music-quota-top"><span>Занято: <b id="musicUsed">…</b> из 60 МБ</span><span id="musicCount"></span></div>
      <div class="music-bar"><i id="musicBar" style="width:0%"></i></div>
    </div>
    <div class="music-actions">
      <label class="btn btn-primary btn-sm music-upload-btn">${ic('plus', 14)} Загрузить треки<input id="musicInput" type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac,.opus" multiple hidden></label>
      <span class="muted small" id="musicUploadHint"></span>
    </div>
    <div id="musicTrackList" class="music-list"><div class="empty-hint">Загружаем…</div></div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Общая библиотека</div>
    <p class="muted small">Треки других пользователей Voxly — их можно включить в «Общем плеере» любого чата.</p>
    <div id="musicAllList" class="music-list"><div class="empty-hint">Загружаем…</div></div>
  </section>`;
}
function musicSettingsInit(host) {
  const input = $('#musicInput', host);
  if (input) input.addEventListener('change', () => {
    const files = input.files;
    void musicUploadFiles(files, host).finally(() => { try { input.value = ''; } catch (e) { /* ignore */ } });
  });
  musicRenderSettings(host);
  void musicRefreshSettings(host);
  const allList = $('#musicAllList', host);
  if (allList) allList.innerHTML = `<div class="empty-hint">Загружаем…</div>`;
  void musicLoadTracks(true).then(() => musicRenderSettings(host));
}

/* ---------- Общий плеер ---------- */

function sharedMusicHtml() {
  return `<div class="sm-wrap">
    <div class="sm-sub">${ic('volume', 14)} Включи трек — его услышат все участники чата, у кого открыт «Общий плеер». Кнопки управления синхронизируются.</div>
    <div class="sm-now">
      <div class="sm-now-art" id="smArt">${ic('music', 26)}</div>
      <div class="sm-now-info">
        <div class="sm-now-title" id="smTitle">Ничего не играет</div>
        <div class="sm-now-artist" id="smArtist">Выбери трек из библиотеки ниже</div>
        <div class="sm-progress"><i id="smBar" style="width:0%"></i></div>
        <div class="sm-times"><span id="smPos">0:00</span><span id="smDur">0:00</span></div>
      </div>
    </div>
    <div class="sm-controls">
      <button class="sm-ctl" data-sm-ctl="prev" type="button" title="Предыдущий" aria-label="Предыдущий">${ic('skipBack', 20)}</button>
      <button class="sm-ctl main" data-sm-ctl="toggle" type="button" title="Играть / пауза" aria-label="Играть или пауза">${ic('play', 22)}</button>
      <button class="sm-ctl" data-sm-ctl="next" type="button" title="Следующий" aria-label="Следующий">${ic('skipForward', 20)}</button>
    </div>
    <div class="sm-tabs segmented"><button class="segmented-btn active" data-sm-tab="all" type="button">Все треки</button><button class="segmented-btn" data-sm-tab="mine" type="button">Мои</button></div>
    <div class="sm-list" id="smList"><div class="empty-hint">Загружаем треки…</div></div>
    <div class="sm-foot muted small">Свою музыку загружай в Настройки → Библиотека (до 60 МБ на аккаунт).</div>
  </div>`;
}
function sharedMusicSend(stateObj) {
  sharedMusic.state = stateObj;
  try {
    if (sharedMusic.channel) void sharedMusic.channel.send({ type: 'broadcast', event: 'music', payload: { state: stateObj } });
  } catch (e) { /* ignore */ }
}
function sharedMusicRenderNow() {
  const w = sharedMusic.wrap;
  if (!w) return;
  const cur = sharedMusic.current;
  const titleEl = $('#smTitle', w);
  const artistEl = $('#smArtist', w);
  const audio = sharedMusic.audio;
  if (titleEl) titleEl.textContent = cur ? cur.title || 'Без названия' : 'Ничего не играет';
  if (artistEl) artistEl.textContent = cur ? (cur.artist || 'Voxly Library') + (sharedMusic.synced && audio && !audio.paused ? ' · синхронно' : '') : 'Выбери трек из библиотеки ниже';
  const toggle = $('[data-sm-ctl="toggle"]', w);
  if (toggle) toggle.innerHTML = ic(audio && !audio.paused ? 'pause' : 'play', 22);
  const dur = audio && isFinite(audio.duration) ? audio.duration : 0;
  const pos = audio ? audio.currentTime || 0 : 0;
  const posEl = $('#smPos', w);
  const durEl = $('#smDur', w);
  const bar = $('#smBar', w);
  if (posEl) posEl.textContent = musicFmtTime(pos);
  if (durEl) durEl.textContent = musicFmtTime(dur);
  if (bar) bar.style.width = (dur > 0 ? Math.min(100, Math.round((pos / dur) * 100)) : 0) + '%';
  sharedMusicUpdateList();
}
function sharedMusicUpdateList() {
  const w = sharedMusic.wrap;
  if (!w) return;
  $$('[data-sm-track]', w).forEach((b) => {
    const id = b.getAttribute('data-sm-track');
    const on = sharedMusic.trackId === id;
    b.classList.toggle('playing', on);
    const icEl = $('.sm-track-ic', b);
    if (icEl) icEl.innerHTML = ic(on ? (sharedMusic.audio && !sharedMusic.audio.paused ? 'pause' : 'music') : 'play', 16);
  });
}
function sharedMusicRenderList() {
  const w = sharedMusic.wrap;
  if (!w) return;
  const list = $('#smList', w);
  if (!list) return;
  const uid = state.session && state.session.user ? state.session.user.id : '';
  const tracks = (sharedMusic.tab === 'mine' ? sharedMusic.tracks.filter((t) => t.profile_id === uid) : sharedMusic.tracks).slice(0, 150);
  if (!musicState.loaded && sharedMusic.loading) { list.innerHTML = `<div class="empty-hint">Загружаем треки…</div>`; return; }
  if (!tracks.length) { list.innerHTML = `<div class="empty-hint">${sharedMusic.tab === 'mine' ? 'У тебя пока нет загруженных треков — загрузи их в Настройки → Библиотека.' : 'В библиотеке пока нет треков. Загрузи первый в Настройки → Библиотека.'}</div>`; return; }
  list.innerHTML = tracks.map((t) => {
    const on = sharedMusic.trackId === t.id;
    return `<button class="sm-track${on ? ' playing' : ''}" data-sm-track="${esc(t.id)}" type="button"><span class="sm-track-ic">${ic(on ? 'music' : 'play', 16)}</span><span class="sm-track-txt"><b>${esc(t.title || 'Без названия')}</b><small>${esc([t.artist || '', musicFmtSize(t.size_bytes)].filter(Boolean).join(' · '))}</small></span></button>`;
  }).join('');
  $$('[data-sm-track]', w).forEach((b) => b.addEventListener('click', () => {
    const t = sharedMusic.tracks.find((x) => x.id === b.getAttribute('data-sm-track'));
    if (t) sharedMusicSelect(t);
  }));
  sharedMusicUpdateList();
}
function sharedMusicStartHeartbeat() {
  sharedMusicStopHeartbeat();
  sharedMusic.heartbeat = setInterval(() => {
    const a = sharedMusic.audio;
    const cur = sharedMusic.current;
    if (!a || !cur || a.paused) return;
    sharedMusicSend({ trackId: cur.id, url: cur.url, title: cur.title, artist: cur.artist || '', playing: true, pos: a.currentTime || 0, at: Date.now() });
  }, 3000);
}
function sharedMusicStopHeartbeat() {
  if (sharedMusic.heartbeat) { clearInterval(sharedMusic.heartbeat); sharedMusic.heartbeat = null; }
}
function sharedMusicSelect(track) {
  const audio = sharedMusic.audio;
  if (!audio || !track) return;
  sharedMusic.trackId = track.id;
  sharedMusic.current = { id: track.id, url: track.url, title: track.title || 'Без названия', artist: track.artist || '' };
  try {
    audio.src = resolveMediaUrl(track.url) || track.url;
    audio.currentTime = 0;
  } catch (e) { /* ignore */ }
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(() => { toast('Не удалось воспроизвести трек', 'error'); });
  sharedMusicSend({ trackId: track.id, url: track.url, title: track.title || 'Без названия', artist: track.artist || '', playing: true, pos: 0, at: Date.now() });
  sharedMusicStartHeartbeat();
  sharedMusicRenderNow();
}
function sharedMusicApplyState(st) {
  const audio = sharedMusic.audio;
  const w = sharedMusic.wrap;
  if (!audio || !w || !st || !st.url) return;
  if (sharedMusic.trackId !== st.trackId) {
    sharedMusic.trackId = st.trackId;
    sharedMusic.current = { id: st.trackId, url: st.url, title: st.title || 'Без названия', artist: st.artist || '' };
    try { audio.src = resolveMediaUrl(st.url) || st.url; } catch (e) { /* ignore */ }
  }
  const drift = st.playing ? Math.max(0, (Date.now() - Number(st.at || Date.now())) / 1000) : 0;
  const target = Math.max(0, Number(st.pos || 0) + drift);
  const seek = () => {
    try { if (Math.abs((audio.currentTime || 0) - target) > 1.2) audio.currentTime = target; } catch (e) { /* ignore */ }
  };
  if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
  if (st.playing) {
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => { /* автозапуск может быть заблокирован до клика */ });
    if (st.trackId) sharedMusicStartHeartbeat();
  } else {
    try { audio.pause(); } catch (e) { /* ignore */ }
    sharedMusicStopHeartbeat();
  }
  sharedMusic.synced = true;
  sharedMusicRenderNow();
}
function sharedMusicCleanup() {
  sharedMusicStopHeartbeat();
  if (sharedMusic.watch) { clearInterval(sharedMusic.watch); sharedMusic.watch = null; }
  if (sharedMusic.audio) {
    try { sharedMusic.audio.pause(); sharedMusic.audio.removeAttribute('src'); sharedMusic.audio.load(); } catch (e) { /* ignore */ }
    sharedMusic.audio = null;
  }
  try { if (sharedMusic.channel && sb && sb.removeChannel) void sb.removeChannel(sharedMusic.channel); } catch (e) { /* ignore */ }
  sharedMusic.channel = null;
  sharedMusic.state = null;
  sharedMusic.trackId = null;
  sharedMusic.current = null;
  sharedMusic.wrap = null;
  sharedMusic.synced = false;
  sharedMusic.chatId = null;
}
function sharedMusicToggle() {
  const audio = sharedMusic.audio;
  const cur = sharedMusic.current;
  if (!audio || !cur) return;
  const next = audio.paused;
  if (next) {
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => { /* ignore */ });
    sharedMusicStartHeartbeat();
  } else {
    try { audio.pause(); } catch (e) { /* ignore */ }
    sharedMusicStopHeartbeat();
  }
  sharedMusicSend({ trackId: cur.id, url: cur.url, title: cur.title, artist: cur.artist || '', playing: next, pos: audio.currentTime || 0, at: Date.now() });
  sharedMusicRenderNow();
}
function sharedMusicStep(dir) {
  const tracks = sharedMusic.tracks;
  if (!tracks.length) return;
  let idx = tracks.findIndex((t) => t.id === sharedMusic.trackId);
  if (idx < 0) idx = dir > 0 ? -1 : 0;
  const next = tracks[(idx + dir + tracks.length) % tracks.length];
  if (next) sharedMusicSelect(next);
}
async function openSharedMusicPlayer() {
  const chat = state.activeChat;
  if (!chat || !state.session) return;
  if (sharedMusic.wrap) sharedMusicCleanup();
  const wrap = openModal('Общий плеер', sharedMusicHtml(), { wide: false });
  wrap.classList.add('sm-modal');
  sharedMusic.wrap = wrap;
  sharedMusic.chatId = chat.id;
  sharedMusic.tab = 'all';
  sharedMusic.synced = false;
  const audio = new Audio();
  audio.preload = 'auto';
  sharedMusic.audio = audio;
  audio.addEventListener('timeupdate', () => { if (sharedMusic.wrap && sharedMusic.audio === audio) sharedMusicRenderNow(); });
  audio.addEventListener('play', () => sharedMusicRenderNow());
  audio.addEventListener('pause', () => sharedMusicRenderNow());
  audio.addEventListener('ended', () => {
    if (sharedMusic.audio !== audio) return;
    const cur = sharedMusic.current;
    if (!cur) return;
    sharedMusicStopHeartbeat();
    sharedMusicSend({ trackId: cur.id, url: cur.url, title: cur.title, artist: cur.artist || '', playing: false, pos: audio.duration || 0, at: Date.now() });
    sharedMusicRenderNow();
  });
  audio.addEventListener('error', () => { if (sharedMusic.audio === audio && sharedMusic.current) toast('Не удалось воспроизвести трек', 'error'); });
  sharedMusic.watch = setInterval(() => {
    if (sharedMusic.wrap && !document.body.contains(sharedMusic.wrap)) sharedMusicCleanup();
  }, 400);
  try {
    const ch = sb.channel(`chatmusic-${chat.id}`, { config: { broadcast: { self: true } } });
    sharedMusic.channel = ch;
    ch.on('broadcast', { event: 'music' }, (payload) => {
      const st = payload && payload.state;
      if (!st) return;
      if (sharedMusic.state && Number(st.at || 0) < Number(sharedMusic.state.at || 0)) return;
      sharedMusicApplyState(st);
    });
    ch.on('broadcast', { event: 'music_req' }, () => { if (sharedMusic.state) sharedMusicSend(sharedMusic.state); });
    ch.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        try { void ch.send({ type: 'broadcast', event: 'music_req', payload: {} }); } catch (e) { /* ignore */ }
      }
    });
  } catch (e) { /* без realtime плеер работает локально */ }
  $$('[data-sm-ctl]', wrap).forEach((b) => b.addEventListener('click', () => {
    const ctl = b.getAttribute('data-sm-ctl');
    if (ctl === 'toggle') sharedMusicToggle();
    else if (ctl === 'prev') sharedMusicStep(-1);
    else if (ctl === 'next') sharedMusicStep(1);
  }));
  $$('[data-sm-tab]', wrap).forEach((b) => b.addEventListener('click', () => {
    sharedMusic.tab = b.getAttribute('data-sm-tab') || 'all';
    $$('[data-sm-tab]', wrap).forEach((x) => x.classList.toggle('active', x === b));
    sharedMusicRenderList();
  }));
  sharedMusic.loading = true;
  sharedMusicRenderList();
  await musicLoadTracks(true);
  if (sharedMusic.wrap !== wrap) return;
  sharedMusic.tracks = musicState.tracks.slice();
  sharedMusic.loading = false;
  sharedMusicRenderList();
  sharedMusicRenderNow();
}


/* ================= Исчезающие сообщения (TTL) ================= */
async function openChatTtlModal(chat) {
  let cur = { chat_ttl: 0, my_ttl: 0, effective: 0 };
  try { const { data, error } = await sb.rpc('chat_ttl_get', { p_chat: chat.id }); if (!error && data) cur = data; } catch { /* ignore */ }
  const opts = [['0', 'Выключено'], ['5', '5 секунд'], ['60', '1 минута'], ['3600', '1 час'], ['86400', '1 день'], ['604800', '7 дней']];
  const isOwner = chat.ownerId === state.session.user.id;
  const sel = (id, val) => `<select id="${id}" class="input-select">${opts.map(([v, l]) => `<option value="${v}"${String(Number(val) || 0) === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  const wrap = openModal('Исчезающие сообщения', `
    <p class="muted small">Сообщения в чате будут автоматически удаляться через выбранное время после отправки. Таймер чата задаёт владелец; личный таймер действует для твоих сообщений.</p>
    <label class="field"><span>Таймер чата (владелец)</span>${sel('ttlChat', cur.chat_ttl || 0)}</label>
    <label class="field"><span>Мой таймер</span>${sel('ttlMine', cur.my_ttl || 0)}</label>
    <div class="form-error" id="ttlErr" hidden></div>
    <div class="srv-info-actions"><button class="btn btn-primary btn-sm" id="ttlSaveBtn" type="button">Сохранить</button></div>
  `);
  $('#ttlSaveBtn', wrap)?.addEventListener('click', async () => {
    const chatSec = Number($('#ttlChat', wrap).value || 0);
    const mySec = Number($('#ttlMine', wrap).value || 0);
    const err = $('#ttlErr', wrap);
    try {
      if (isOwner) {
        const { data, error } = await sb.rpc('set_chat_ttl', { p_chat: chat.id, p_seconds: chatSec });
        if (error) throw error;
        if (data && data.ok === false) throw new Error(data.description || 'Не удалось сохранить таймер чата');
      }
      const r2 = await sb.rpc('set_my_ttl', { p_chat: chat.id, p_seconds: mySec });
      if (r2.error) throw r2.error;
      toast((isOwner && chatSec) || mySec ? 'Таймер исчезающих сообщений сохранён' : 'Исчезающие сообщения выключены');
      closeModal();
    } catch (e) { if (err) { err.hidden = false; err.textContent = String((e && e.message) || e); } }
  });
}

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
  items.push({ icon: 'folder', label: vxFoldersStore().chatFolders[chat.id] ? 'Папка: ' + vxFoldersStore().chatFolders[chat.id] : 'В папку', act: () => vxChatFolderModal(chat.id) });
  items.push({ icon: 'clock', label: 'Исчезающие сообщения', act: () => void openChatTtlModal(chat) });
  if (typeof vxTkMenuItems === 'function') { try { for (const it of vxTkMenuItems(chat)) items.push(it); } catch (e) {} }
  items.push({ icon: 'image', label: 'Медиа и файлы', act: () => openChatMediaModal() });
  items.push({ icon: 'palette', label: 'Оформление чата', act: () => void openChatAppearanceModal() });
  items.push({ icon: 'music', label: 'Общий плеер', act: () => void openSharedMusicPlayer() });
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
  if (isChannel && isOwner) items.push({ icon: 'gift', label: 'Розыгрыш', act: () => gwOpenComposer() });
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
  if (typeof window.__vxVrpChatItems === 'function') { try { for (const it of window.__vxVrpChatItems() || []) items.push(it); } catch (e) { /* ignore */ } }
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

/* ------------------------------------------------------------------ */
/*  Voxly Wrapped 2026 — итоги года                                    */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/*  31.12.2026: отложенные сообщения, обратный отсчёт до НГ, салют,    */
/*  картинка Voxly Wrapped для шеринга                                  */
/* ------------------------------------------------------------------ */

function vxSchedPad(n) { return String(n).padStart(2, '0'); }
function vxSchedFmt(iso) {
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso || '');
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const date = vxSchedPad(d.getDate()) + '.' + vxSchedPad(d.getMonth() + 1);
    const time = vxSchedPad(d.getHours()) + ':' + vxSchedPad(d.getMinutes());
    return sameDay ? 'сегодня в ' + time : date + ' в ' + time;
  } catch {
    return String(iso || '');
  }
}
function vxSchedToLocalInput(d) {
  return d.getFullYear() + '-' + vxSchedPad(d.getMonth() + 1) + '-' + vxSchedPad(d.getDate()) + 'T' + vxSchedPad(d.getHours()) + ':' + vxSchedPad(d.getMinutes());
}
function vxSchedNextMidnight() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 0, 0);
}

async function vxOpenScheduleModal() {
  const chat = state.activeChat;
  if (!chat || !state.session) return;
  if (chat.isChannel) { toast('В каналах отложенная отправка пока недоступна', 'error'); return; }
  const input = $('#messageInput');
  const draft = input ? vxApplyAutoEmoji(String(input.value || '').trim()) : '';
  const def = vxSchedNextMidnight();
  const wrap = openModal('Отложенная отправка', `<div id="vxSchedBody" class="vx-sched"><div class="empty-hint">Загружаем…</div></div>`);
  const body = wrap.querySelector('.modal-body');

  const renderSched = async () => {
    let list = [];
    try {
      const { data, error } = await sb.rpc('scheduled_list');
      if (error) throw error;
      list = Array.isArray(data) ? data : [];
    } catch (e) {
      list = [];
    }
    body.innerHTML = `
      <div class="vx-sched-form">
        <textarea id="vxSchedText" class="vx-sched-text" rows="3" maxlength="4000" placeholder="Текст сообщения…">${esc(draft)}</textarea>
        <div class="vx-sched-quick">
          <button class="btn btn-ghost btn-sm" type="button" data-sched-quick="midnight">${ic('clock', 13)} В полночь (00:00)</button>
          <button class="btn btn-ghost btn-sm" type="button" data-sched-quick="5">Через 5 мин</button>
          <button class="btn btn-ghost btn-sm" type="button" data-sched-quick="60">Через час</button>
        </div>
        <div class="vx-sched-row">
          <input id="vxSchedAt" class="vx-sched-at" type="datetime-local" value="${esc(vxSchedToLocalInput(def))}" />
          <button class="btn btn-primary btn-sm" id="vxSchedGo" type="button">${ic('send', 14)} Запланировать</button>
        </div>
        <div class="muted small">Чат: «${esc(chat.name || 'Чат')}». Уйдёт автоматически, даже если приложение закрыто.</div>
      </div>
      ${list.length ? `<div class="vx-sched-list"><div class="vx-sched-list-title">Запланированные · ${list.length}</div>${list.map((x) => `<div class="vx-sched-item"><div class="vx-sched-item-main"><div class="vx-sched-item-text">${esc(x.text || '')}</div><div class="vx-sched-item-meta">${esc(x.chat_name || 'Чат')} · ${esc(vxSchedFmt(x.send_at))}</div></div><button class="icon-btn" type="button" data-sched-cancel="${esc(x.id)}" title="Отменить">${ic('trash', 15)}</button></div>`).join('')}</div>` : ''}`;
    const atEl = $('#vxSchedAt', body);
    $$('[data-sched-quick]', body).forEach((b) => b.addEventListener('click', () => {
      const q = b.getAttribute('data-sched-quick');
      const now = new Date();
      let d;
      if (q === 'midnight') d = vxSchedNextMidnight();
      else if (q === '5') d = new Date(now.getTime() + 5 * 60000);
      else d = new Date(now.getTime() + 60 * 60000);
      if (atEl) atEl.value = vxSchedToLocalInput(d);
    }));
    $('#vxSchedGo', body)?.addEventListener('click', async () => {
      const ta = $('#vxSchedText', body);
      const text = vxApplyAutoEmoji(String(ta ? ta.value : '').trim());
      const at = atEl && atEl.value ? new Date(atEl.value) : null;
      if (!text) { toast('Напиши текст сообщения', 'error'); return; }
      if (!at || isNaN(at.getTime())) { toast('Укажи время отправки', 'error'); return; }
      if (at.getTime() < Date.now() - 30000) { toast('Это время уже прошло — выбери будущее', 'error'); return; }
      const btn = $('#vxSchedGo', body);
      if (btn) btn.disabled = true;
      try {
        const { error } = await sb.rpc('scheduled_create', { p_chat: chat.id, p_text: text, p_send_at: at.toISOString() });
        if (error) throw error;
        if (input) { input.value = ''; saveDraft(chat.id, ''); try { updateComposerBars(); } catch (e2) { /* ignore */ } }
        toast('Отправлю ' + vxSchedFmt(at.toISOString()));
        await renderSched();
      } catch (e) {
        toast(e?.message || 'Не удалось запланировать', 'error');
        if (btn) btn.disabled = false;
      }
    });
    $$('[data-sched-cancel]', body).forEach((b) => b.addEventListener('click', async () => {
      try {
        const { error } = await sb.rpc('scheduled_cancel', { p_id: b.getAttribute('data-sched-cancel') });
        if (error) throw error;
        toast('Запланированное отменено');
        await renderSched();
      } catch (e) {
        toast(e?.message || 'Не удалось отменить', 'error');
      }
    }));
  };
  await renderSched();
}

/* ---------- обратный отсчёт до Нового года и салют в полночь ---------- */

let vxNyTimer = null;
function vxNyTarget() {
  const n = new Date();
  const y = n.getFullYear();
  let t = new Date(y, 0, 1, 0, 0, 0, 0);
  if (t.getTime() <= n.getTime()) t = new Date(y + 1, 0, 1, 0, 0, 0, 0);
  return t;
}
function vxNyJustMidnight() {
  const n = new Date();
  const ny = new Date(n.getFullYear(), 0, 1, 0, 0, 0, 0);
  const dt = n.getTime() - ny.getTime();
  return dt >= 0 && dt < 10000;
}
function vxNyTick() {
  const el = document.getElementById('nyCountdown');
  if (vxNyJustMidnight()) {
    vxNewYearFireworks();
    if (el) el.innerHTML = ic('clock', 12) + ' <b>С Новым годом!</b>';
    return;
  }
  if (!el) return;
  const diff = Math.max(0, vxNyTarget().getTime() - Date.now());
  const total = Math.floor(diff / 1000);
  const dd = Math.floor(total / 86400);
  const hh = Math.floor((total % 86400) / 3600);
  const mm = Math.floor((total % 3600) / 60);
  const ss = total % 60;
  const label = (dd > 0 ? dd + ' д ' : '') + vxSchedPad(hh) + ':' + vxSchedPad(mm) + ':' + vxSchedPad(ss);
  el.innerHTML = ic('clock', 12) + ' <b>до НГ ' + label + '</b>';
  el.title = 'До Нового года: ' + label;
}
function vxShowNySplash() {
  const old = document.getElementById('vxNySplash');
  if (old) old.remove();
  const y = new Date().getFullYear();
  const el = document.createElement('div');
  el.id = 'vxNySplash';
  el.className = 'ny-splash';
  el.innerHTML = `<div class="ny-splash-year">${esc(String(y))}</div><div class="ny-splash-text">С Новым годом!</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 4500);
  setTimeout(() => el.remove(), 5300);
}
function vxNewYearFireworks() {
  const n = new Date();
  const key = 'vx_ny_fired_' + n.getFullYear();
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch (e) { /* ignore */ }
  const nm = (state.profile && (state.profile.name || state.profile.handle)) || '';
  fireEffect('confetti');
  setTimeout(() => fireEffect('stars'), 400);
  setTimeout(() => fireEffect('confetti'), 900);
  setTimeout(() => fireEffect('stars'), 1400);
  setTimeout(() => fireEffect('fire'), 1900);
  toast('С Новым годом' + (nm ? ', ' + nm : '') + '!');
  try { vxPlayNotifySound(); } catch (e) { /* ignore */ }
  vxShowNySplash();
}
function vxStartNyCountdown() {
  if (vxNyTimer) clearInterval(vxNyTimer);
  vxNyTick();
  vxNyTimer = setInterval(vxNyTick, 1000);
}

/* ---------- картинка Voxly Wrapped для шеринга ---------- */

function vxWrappedRoundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
function vxWrappedFit(ctx, text, maxW) {
  let t = String(text == null ? '' : text);
  if (ctx.measureText(t).width <= maxW) return t;
  while (t.length > 1 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
  return t + '…';
}
function vxWrappedCanvas(d) {
  const W = 1080;
  const H = 1350;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const F = '"Inter", "Segoe UI", Arial, sans-serif';
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#160c33');
  g.addColorStop(0.5, '#3b1e7a');
  g.addColorStop(1, '#0e7490');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rg = ctx.createRadialGradient(860, 140, 10, 860, 140, 560);
  rg.addColorStop(0, 'rgba(34,211,238,.42)');
  rg.addColorStop(1, 'rgba(34,211,238,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  const rg2 = ctx.createRadialGradient(120, 1220, 10, 120, 1220, 580);
  rg2.addColorStop(0, 'rgba(167,139,250,.36)');
  rg2.addColorStop(1, 'rgba(167,139,250,0)');
  ctx.fillStyle = rg2;
  ctx.fillRect(0, 0, W, H);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.font = '700 30px ' + F;
  ctx.fillText('VOXLY WRAPPED', 80, 132);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 190px ' + F;
  ctx.fillText(String(d.year || 2026), 72, 322);
  ctx.font = '700 52px ' + F;
  ctx.fillText(vxWrappedFit(ctx, d.name || '@' + (d.handle || ''), W - 160), 80, 398);
  ctx.fillStyle = 'rgba(255,255,255,.72)';
  ctx.font = '500 30px ' + F;
  ctx.fillText(vxWrappedFit(ctx, '@' + (d.handle || ''), W - 160), 80, 444);

  const hy = 492;
  const hh = 150;
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  vxWrappedRoundRect(ctx, 72, hy, W - 144, hh, 34);
  ctx.fill();
  const hero = [
    [wrappedNum(d.messages), 'сообщений'],
    [wrappedNum(d.chats), 'чатов'],
    [wrappedNum(d.active_days), 'активных дней'],
  ];
  hero.forEach((h, i) => {
    const cx = 72 + ((W - 144) * (i + 0.5)) / 3;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 58px ' + F;
    ctx.fillText(h[0], cx, hy + 82);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.font = '500 25px ' + F;
    ctx.fillText(h[1], cx, hy + 120);
  });
  ctx.textAlign = 'left';

  const tiles = [
    ['Лучший день', d.best_day ? wrappedDayMonth(d.best_day.date) : '—', d.best_day ? wrappedNum(d.best_day.count) + ' сообщений' : ''],
    ['Ночная сова', wrappedNum(d.night), 'сообщений после полуночи'],
    ['Стикеры', wrappedNum(d.stickers), 'медиа: ' + wrappedNum(d.media)],
    ['Реакции', wrappedNum(d.reactions), d.top_reaction ? d.top_reaction.emoji + ' × ' + wrappedNum(d.top_reaction.count) : ''],
    ['Любимый чат', d.top_chat ? d.top_chat.name : '—', d.top_chat ? wrappedNum(d.top_chat.count) + ' сообщений' : ''],
    ['Лучший друг', d.top_friend ? d.top_friend.name : '—', d.top_friend ? '@' + d.top_friend.handle : ''],
  ];
  const tw = (W - 144 - 20) / 2;
  const th = 150;
  tiles.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 72 + col * (tw + 20);
    const y = 672 + row * (th + 16);
    ctx.fillStyle = 'rgba(255,255,255,.09)';
    vxWrappedRoundRect(ctx, x, y, tw, th, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 2;
    vxWrappedRoundRect(ctx, x, y, tw, th, 28);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 24px ' + F;
    ctx.fillText(t[0], x + 28, y + 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px ' + F;
    ctx.fillText(vxWrappedFit(ctx, t[1], tw - 56), x + 28, y + 99);
    ctx.fillStyle = 'rgba(255,255,255,.66)';
    ctx.font = '500 24px ' + F;
    if (t[2]) ctx.fillText(vxWrappedFit(ctx, t[2], tw - 56), x + 28, y + 134);
  });

  ctx.fillStyle = 'rgba(255,255,255,.72)';
  ctx.font = '500 26px ' + F;
  const foot = (Number(d.chars) ? wrappedNum(d.chars) + ' символов · ' : '') + (d.since ? 'в Voxly с ' + wrappedDateRu(d.since) : '');
  ctx.fillText(vxWrappedFit(ctx, foot, W - 340), 76, 1296);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.font = '700 24px ' + F;
  ctx.fillText('voxly.qurty.ru', W - 76, 1296);
  ctx.textAlign = 'left';
  return cv;
}
function vxWrappedDownload(d) {
  try {
    const cv = vxWrappedCanvas(d || {});
    const dataUrl = cv.toDataURL('image/png');
    const year = (d && d.year) || 2026;
    cv.toBlob((blob) => {
      if (blob) {
        try {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'voxly-wrapped-' + year + '.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 6000);
        } catch (e) { /* ignore */ }
      }
      try {
        const w = openModal('Voxly Wrapped ' + year + ' — картинка', `<div class="wrapped-img-wrap"><img class="wrapped-img" src="${dataUrl}" alt="Voxly Wrapped ${year}"><div class="wrapped-img-actions"><a class="wrapped-share-btn" href="${dataUrl}" download="voxly-wrapped-${year}.png">Скачать PNG</a><button class="wrapped-share-btn wrapped-save-btn" id="wrappedImgBack" type="button">Назад к итогам</button></div><div class="muted small">PNG 1080×1350 · в ПК-версии сохраняется в «Загрузки»</div></div>`);
        w.querySelector('#wrappedImgBack')?.addEventListener('click', () => void openWrappedModal());
      } catch (e) { /* ignore */ }
      toast('Картинка сохранена');
    }, 'image/png');
  } catch (e) {
    toast('Не удалось собрать картинку', 'error');
  }
}

function wrappedNum(n) {
  return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
function wrappedDayMonth(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
  return m ? m[3] + '.' + m[2] : '';
}
function wrappedDateRu(iso) {
  try {
    const d = new Date(iso);
    return isNaN(d.getTime()) ? String(iso || '') : d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return String(iso || '');
  }
}
function wrappedShareText(d) {
  const lines = [
    `Voxly Wrapped ${d.year || 2026} — ${d.name || ''} (@${d.handle || ''})`,
    `Сообщений за год: ${wrappedNum(d.messages)} (${wrappedNum(d.words)} слов)`,
    `Чатов: ${wrappedNum(d.chats)} · активных дней: ${wrappedNum(d.active_days)}`,
  ];
  if (d.top_chat) lines.push(`Любимый чат: ${d.top_chat.name} — ${wrappedNum(d.top_chat.count)} сообщений`);
  if (d.top_friend) lines.push(`Лучший друг: ${d.top_friend.name} (@${d.top_friend.handle}) — ${wrappedNum(d.top_friend.count)} сообщений`);
  if (d.best_day) lines.push(`Лучший день: ${wrappedDayMonth(d.best_day.date)} — ${wrappedNum(d.best_day.count)} сообщений`);
  if (Number(d.nfts) > 0) lines.push(`NFT в коллекции: ${wrappedNum(d.nfts)}${d.rarest_nft ? ' (' + d.rarest_nft.name + ')' : ''}`);
  lines.push(`В Voxly уже ${wrappedNum(d.days)} дн.`);
  lines.push(`https://voxly.qurty.ru/user/@${d.handle || ''}`);
  return lines.join('\n');
}
async function openWrappedModal() {
  const wrap = openModal('Voxly Wrapped 2026', `<div class="wrapped-wrap"><div class="empty-hint">Считаем твой год в Voxly…</div></div>`);
  if (!wrap) return;
  const bodyEl = wrap.querySelector('.modal-body');
  let d;
  try {
    const { data, error } = await sb.rpc('voxly_wrapped_2026');
    if (error) throw error;
    d = data || {};
  } catch (e) {
    bodyEl.innerHTML = `<div class="empty-hint">Не удалось загрузить итоги: ${esc(e?.message || 'сеть')}</div>`;
    return;
  }
  const topFriend = d.top_friend || null;
  const topChat = d.top_chat || null;
  const bestDay = d.best_day || null;
  const topReaction = d.top_reaction || null;
  const rarest = d.rarest_nft || null;
  const badges = Array.isArray(d.badges) ? d.badges : [];
  const tiles = [
    { icon: 'clock', color: '#f97316', val: bestDay ? wrappedDayMonth(bestDay.date) : '—', lbl: 'Лучший день', sub: bestDay ? `${wrappedNum(bestDay.count)} сообщений` : '' },
    { icon: 'star', color: '#8b5cf6', val: wrappedNum(d.night), lbl: 'Ночная сова', sub: 'сообщений после полуночи' },
    { icon: 'sparkles', color: '#22d3ee', val: wrappedNum(d.stickers), lbl: 'Стикеров', sub: `медиа: ${wrappedNum(d.media)}` },
    { icon: 'heart', color: '#ec4899', val: wrappedNum(d.reactions), lbl: 'Реакций получено', sub: topReaction ? `${topReaction.emoji} × ${wrappedNum(topReaction.count)}` : '' },
    { icon: 'users', color: '#22c55e', val: wrappedNum(d.friends), lbl: 'Друзей', sub: Number(d.new_friends) ? `+${wrappedNum(d.new_friends)} новых` : '' },
    { icon: 'diamond', color: '#a78bfa', val: wrappedNum(d.nfts), lbl: 'NFT в коллекции', sub: rarest ? rarest.name : '' },
    { icon: 'trophy', color: '#f59e0b', val: wrappedNum(badges.length), lbl: 'Бейджей', sub: badges.length ? badges.slice(0, 2).join(' · ') : 'пока без бейджей' },
    { icon: 'bolt', color: '#eab308', val: wrappedNum(d.units_earned), lbl: 'Юнитов заработано', sub: '' },
  ];
  bodyEl.innerHTML = `
    <div class="wrapped-wrap">
      <div class="wrapped-hero">
        <div class="wrapped-cap">VOXLY WRAPPED</div>
        <div class="wrapped-year">${esc(String(d.year || 2026))}</div>
        <div class="wrapped-name">${esc(d.name || '@' + (d.handle || ''))}</div>
        <div class="wrapped-handle">@${esc(d.handle || '')}</div>
        <div class="wrapped-hero-row">
          <div class="wrapped-hero-stat"><b>${wrappedNum(d.messages)}</b><span>сообщений</span></div>
          <div class="wrapped-hero-div"></div>
          <div class="wrapped-hero-stat"><b>${wrappedNum(d.chats)}</b><span>чатов</span></div>
          <div class="wrapped-hero-div"></div>
          <div class="wrapped-hero-stat"><b>${wrappedNum(d.active_days)}</b><span>активных дней</span></div>
        </div>
      </div>
      ${topFriend ? `<div class="wrapped-row"><span class="wrapped-row-ico" style="background:rgba(236,72,153,.16);color:#ec4899">${ic('heart', 18)}</span><div class="wrapped-row-copy"><div class="wrapped-row-lbl">Лучший друг года</div><div class="wrapped-row-val">${esc(topFriend.name)} <span>@${esc(topFriend.handle)}</span></div></div><b class="wrapped-row-num">${wrappedNum(topFriend.count)}</b></div>` : ''}
      ${topChat ? `<div class="wrapped-row"><span class="wrapped-row-ico" style="background:rgba(34,211,238,.16);color:#22d3ee">${ic('message', 18)}</span><div class="wrapped-row-copy"><div class="wrapped-row-lbl">Любимый чат</div><div class="wrapped-row-val">${esc(topChat.name)}</div></div><b class="wrapped-row-num">${wrappedNum(topChat.count)}</b></div>` : ''}
      <div class="wrapped-grid">
        ${tiles.map((t) => `<div class="wrapped-tile"><span class="wrapped-tile-ico" style="background:${t.color}22;color:${t.color}">${ic(t.icon, 16)}</span><b class="wrapped-tile-val">${esc(t.val)}</b><span class="wrapped-tile-lbl">${esc(t.lbl)}</span>${t.sub ? `<span class="wrapped-tile-sub">${esc(t.sub)}</span>` : ''}</div>`).join('')}
      </div>
      <div class="wrapped-foot">${Number(d.chars) ? wrappedNum(d.chars) + ' символов · ' : ''}${d.since ? 'в Voxly с ' + esc(wrappedDateRu(d.since)) + ' · ' + wrappedNum(d.days) + ' дн.' : ''}</div>
      <div class="wrapped-share-row">
        <button class="wrapped-share-btn" id="wrappedShareBtn" type="button">Поделиться итогами</button>
        <button class="wrapped-share-btn wrapped-save-btn" id="wrappedSaveBtn" type="button">Сохранить картинку</button>
      </div>
    </div>`;
  const shareBtn = bodyEl.querySelector('#wrappedShareBtn');
  if (shareBtn) shareBtn.addEventListener('click', async () => {
    const text = wrappedShareText(d);
    try {
      if (navigator.share) { await navigator.share({ title: 'Voxly Wrapped 2026', text }); return; }
    } catch {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast('Итоги скопированы — вставляй в чат');
    } catch {
      toast('Не удалось скопировать', 'error');
    }
  });
  const saveBtn = bodyEl.querySelector('#wrappedSaveBtn');
  if (saveBtn) saveBtn.addEventListener('click', () => vxWrappedDownload(d));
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
    const wallpaper = vxProxyUrl(pr.profile_wallpaper || '');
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
      ${
        isMe
          ? `<button class="profile-wrapped-card" id="profileWrappedBtn" type="button">
              <span class="pwc-ico">${ic('sparkles', 22)}</span>
              <span style="flex:1;min-width:0">
                <div class="pwc-title">Voxly Wrapped 2026</div>
                <div class="pwc-sub">Твои итоги года: сообщения, друзья, NFT</div>
              </span>
            </button>`
          : ''
      }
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
    $('#profileWrappedBtn', bodyEl)?.addEventListener('click', () => void openWrappedModal());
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

/* ===== Voxly: умное поле ввода (калькулятор, слэш-команды, смайлики, счётчик) ===== */
const VX_EMOJI_TOKENS = {
  ':)': '🙂', ':-)': '🙂', '=)': '🙂',
  ':(': '🙁', ':-(': '🙁', '=(': '🙁',
  ';)': '😉', ';-)': '😉',
  ':D': '😀', ':-D': '😀', 'xD': '😆', 'XD': '😆',
  ':P': '😛', ':-P': '😛', ':p': '😛', ':-p': '😛',
  ':O': '😮', ':-O': '😮', ':o': '😮', ':-o': '😮',
  ':*': '😘', ':-*': '😘', '<3': '❤️', '^^': '😊', ':/': '😕', ':-/': '😕',
  ':3': '😊', '8)': '😎', 'B)': '😎', '>:(': '😠', ':S': '😖', ':-S': '😖', ':T': '😐',
};

function vxApplyAutoEmoji(text) {
  const src = String(text || '');
  if (!src) return src;
  return src
    .split(/(\s+)/)
    .map((part) => {
      if (!part || /^\s+$/.test(part)) return part;
      return VX_EMOJI_TOKENS[part] || VX_EMOJI_TOKENS[part.toLowerCase()] || part;
    })
    .join('');
}

function vxEvalArithmetic(expr) {
  const s = String(expr || '').replace(/,/g, '.').trim();
  if (!s || s.length > 120) return null;
  if (!/^[-+*/%().\d\s]+$/.test(s)) return null;
  if (!/\d/.test(s) || !/[+\-*/%]/.test(s)) return null;
  try {
    const v = Function('"use strict";return (' + s + ')')();
    return typeof v === 'number' && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

function vxFmtCalcNumber(v) {
  if (Number.isInteger(v)) return String(v);
  const fixed = v.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
  return fixed || String(v);
}

function vxRandomPassword(len) {
  const n = Math.max(8, Math.min(64, Math.round(len) || 16));
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%*-_';
  let out = '';
  for (let i = 0; i < n; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function vxSmartSuggestion(raw) {
  const text = String(raw || '').trim();
  if (!text || text.length > 140) return null;
  const v = vxEvalArithmetic(text);
  if (v !== null) return { label: `= ${vxFmtCalcNumber(v)}`, value: vxFmtCalcNumber(v) };
  return null;
}

function vxInputStats(raw) {
  const text = String(raw || '');
  const chars = text.length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  return { chars, words, show: chars >= 80 };
}

function vxUpdateSmartHint(input) {
  if (!input || !input.closest) return;
  const wrap = input.closest('.composer-wrap');
  if (!wrap) return;
  let box = wrap.querySelector('.vx-smart-hint');
  if (!box) {
    box = document.createElement('div');
    box.className = 'vx-smart-hint';
    const form = wrap.querySelector('form.composer');
    if (form) wrap.insertBefore(box, form);
    else wrap.appendChild(box);
  }
  const val = input.value || '';
  const sug = vxSmartSuggestion(val);
  const stats = vxInputStats(val);
  if (!sug && !stats.show) {
    box.style.display = 'none';
    box.innerHTML = '';
    box.removeAttribute('data-vx-value');
    return;
  }
  box.style.display = '';
  let html = '';
  if (sug) html += `<button type="button" class="vx-smart-chip" data-vx-smart-accept="1">${ic('sparkles', 13)}<span>${esc(sug.label)}</span></button>`;
  if (stats.show) html += `<span class="vx-smart-stat">${stats.chars} симв. · ${stats.words} слов</span>`;
  box.innerHTML = html;
  if (sug) box.setAttribute('data-vx-value', sug.value);
  else box.removeAttribute('data-vx-value');
}

document.addEventListener(
  'input',
  (e) => {
    const el = e.target;
    if (el && el.id === 'messageInput') vxUpdateSmartHint(el);
  },
  true,
);
document.addEventListener(
  'click',
  (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-vx-smart-accept]') : null;
    if (!btn) return;
    const box = btn.closest('.vx-smart-hint');
    const input = document.getElementById('messageInput');
    if (!box || !input) return;
    const val = box.getAttribute('data-vx-value');
    if (val == null) return;
    e.preventDefault();
    input.value = val;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
    vxUpdateSmartHint(input);
  },
  true,
);

/* ===== Voxly: стикеры (наш пак из 120 SVG в Supabase Storage) ===== */
const VX_STICKER_BASE = SUPABASE_URL + '/storage/v1/object/public/attachments/stickers/voxly-set-2026/';
const VX_STICKER_COUNT = 120;
function vxStickerUrl(i) { return VX_STICKER_BASE + 'st-' + String(i).padStart(2, '0') + '.svg'; }
function vxToggleStickerPanel() {
  const wrap = document.getElementById('composerWrap');
  if (!wrap) return;
  const existing = document.getElementById('vxStickerPanel');
  if (existing) { existing.remove(); return; }
  const panel = document.createElement('div');
  panel.id = 'vxStickerPanel';
  panel.className = 'vx-sticker-panel';
  let html = '<div class="vx-sticker-head">Стикеры <span>· ' + VX_STICKER_COUNT + '</span></div><div class="vx-sticker-grid">';
  for (let i = 1; i <= VX_STICKER_COUNT; i += 1) {
    const u = vxStickerUrl(i);
    html += '<button type="button" class="vx-sticker-item" data-vx-sticker="' + u + '" title="Стикер ' + i + '"><img src="' + u + '" loading="lazy" alt=""></button>';
  }
  html += '</div>';
  panel.innerHTML = html;
  wrap.appendChild(panel);
}
function vxCloseStickerPreview() { const el = document.getElementById('vxStickerPreview'); if (el) el.remove(); }
function vxPreviewSticker(url) {
  if (!url) return;
  vxCloseStickerPreview();
  const wrap = document.createElement('div');
  wrap.id = 'vxStickerPreview';
  wrap.className = 'vx-sticker-preview';
  wrap.setAttribute('data-vx-sticker-url', url);
  wrap.innerHTML = '<div class="vx-sticker-preview-card"><img src="' + url + '" alt="Стикер"><div class="vx-sticker-preview-actions"><button type="button" class="btn btn-ghost btn-sm" data-vx-sticker-cancel="1">Отмена</button><button type="button" class="btn btn-primary btn-sm" data-vx-sticker-send="1">Отправить</button></div></div>';
  document.body.appendChild(wrap);
  wrap.addEventListener('mousedown', (ev) => { if (ev.target === wrap) vxCloseStickerPreview(); });
}
async function vxSendSticker(url) {
  const chat = state.activeChat;
  if (!chat || !state.session || !url) return;
  if (chat.isChannel) { toast('Стикеры в каналах пока недоступны', 'error'); return; }
  try {
    const uid = state.session.user.id;
    const stamp = new Date().toISOString();
    const name = String(url).split('/').pop() || 'sticker.svg';
    const { error } = await sb.from('messages').insert({
      chat_id: chat.id, sender_id: uid, text: '', reply_to_id: state.replyTo ? state.replyTo.id : null,
      attachment_url: url, attachment_name: name, attachment_type: 'image/svg+xml',
    }).select('*').single();
    if (error) throw error;
    sb.from('chats').update({ last_message: 'Стикер', last_message_at: stamp }).eq('id', chat.id).then(() => {}, () => {});
    sb.from('chat_members').update({ last_read_at: stamp }).eq('chat_id', chat.id).eq('profile_id', uid).then(() => {}, () => {});
    state.replyTo = null;
    try { updateComposerBars(); } catch (e) { /* ignore */ }
    const rows = await fetchMessages(chat.id);
    state.messages = rows;
    renderMessages();
    scrollMessagesBottom();
  } catch (e) {
    toast((e && e.message) || 'Не удалось отправить стикер', 'error');
  }
}
document.addEventListener('click', (e) => {
  const t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('[data-vx-sticker-cancel]')) { e.preventDefault(); vxCloseStickerPreview(); return; }
  if (t.closest('[data-vx-sticker-send]')) {
    e.preventDefault();
    const pv = document.getElementById('vxStickerPreview');
    const u2 = pv ? pv.getAttribute('data-vx-sticker-url') : '';
    vxCloseStickerPreview();
    if (u2) void vxSendSticker(u2);
    return;
  }
  const item = t.closest('[data-vx-sticker]');
  if (item) {
    e.preventDefault();
    vxPreviewSticker(item.getAttribute('data-vx-sticker'));
    return;
  }
  if (t.closest('#stickerBtn')) { e.preventDefault(); vxToggleStickerPanel(); }
  if (t.closest('#schedBtn')) { e.preventDefault(); vxOpenScheduleModal(); }
});

async function onSendMessage(e) {
  e.preventDefault();
  const input = $('#messageInput');
  const chat = state.activeChat;
  if (!input || !chat || state.sending) return;
  const text = vxApplyAutoEmoji(input.value.trim());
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
    const [details, channels, membersRes] = await Promise.all([
      fetchServerDetails(serverId),
      fetchServerChannels(serverId),
      (async () => {
        try {
          return await sb.rpc('list_server_members', { p_server: serverId });
        } catch {
          return { data: null };
        }
      })(),
    ]);
    if (!details) throw new Error('Сервер не найден');
    state.server = details;
    state.serverChannels = channels;
    state.serverMembers = Array.isArray(membersRes?.data) ? membersRes.data : [];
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
    state.serverMembers = [];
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
  if (typeof vcStopPresencePoll === 'function') vcStopPresencePoll();
  if (typeof vcLeaveRoom === 'function') void vcLeaveRoom(true);
  state.server = null;
  state.serverChannels = [];
  state.serverChannel = null;
  state.serverMessages = [];
  state.serverMembers = [];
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
  state.serverReplyTo = null;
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
  pane.classList.add('srv-pane');
  const p = serverPermissions();
  const lv = serverLevelInfo(srv);
  const readOnly = ch.kind === 'voice' || ch.special === 'rules' || (ch.restricted && !p.canBypassRestricted);
  const ico = ch.kind === 'voice' ? ic('volume', 15) : ch.special === 'rules' ? ic('scroll', 15) : ch.restricted ? ic('lock', 15) : ic('hash', 15);
  const total = Math.max(Number(srv.members_count || 0), Array.isArray(state.serverMembers) ? state.serverMembers.length : 0);
  const rankSub = lv.next ? `${lv.messages}/${lv.next.messages} сообщ.` : 'максимум';
  pane.innerHTML = `
    <header class="chat-header srv-chat-header">
      <button class="back-btn" id="backBtn" type="button" aria-label="Назад">${ic('arrowLeft', 20)}</button>
      <span class="srv-chat-ava">${avatarHtml({ name: srv.name, handle: srv.username, initials: serverInitials(srv), tone: 'indigo', avatar_url: srv.avatar_url }, 40)}</span>
      <div class="chat-title">
        <div class="chat-title-name"><span class="srv-chat-chan">${ico}</span>${esc(ch.name)}</div>
        <div class="chat-title-sub"><span class="srv-sub-name">${esc(srv.name)}</span><span class="srv-sub-dot">·</span><span>@!${esc(srv.username)}</span><span class="srv-sub-dot">·</span><span>${total} ${gwPlural(total, 'участник', 'участника', 'участников')}</span>${ch.kind === 'voice' ? `<span class="srv-sub-dot">·</span><span>${Number(ch.voice_count || 0)}/${Number(ch.max_users || 0)} в голосовой</span>` : ''}</div>
      </div>
      <button class="srv-rank-chip" id="serverInfoBtn" type="button" title="Ранг сервера — подробности и настройки">
        <span class="srv-rank-trophy">${ic('trophy', 14)}</span>
        <span class="srv-rank-txt"><span class="srv-rank-lvl">Ур. ${lv.level}</span><span class="srv-rank-sub">${rankSub}</span></span>
        <span class="srv-rank-bar"><i style="width:${lv.msgPct}%"></i></span>
      </button>
      <button class="icon-btn srv-hdr-ico" id="serverMembersBtn2" type="button" title="Участники сервера" aria-label="Участники сервера">${ic('users', 17)}</button>
      ${p.canManageServer ? `<button class="icon-btn srv-hdr-ico" id="serverSettingsBtn2" type="button" title="Настройки сервера" aria-label="Настройки сервера">${ic('settings', 17)}</button>` : ''}
    </header>
    <div class="srv-board-host" id="srvBoardHost" style="display:none"></div>
    ${
      ch.kind === 'voice'
        ? `<div class="messages srv-messages" id="messagesList">${voiceChannelHtml(ch)}</div>
           <div class="vc-bar" id="vcBar">${vcBarHtml(ch)}</div>`
        : `<div class="messages srv-messages" id="messagesList"></div>
           ${
             readOnly
               ? `<div class="composer composer-readonly">${ch.special === 'rules' ? 'Ветка правил — только чтение.' : 'Писать в этой ветке могут только администраторы и модераторы.'}</div>`
               : `<div class="srv-composer-box"><div class="srv-reply-host" id="serverReplyBar" hidden></div><form class="composer srv-composer" id="serverComposerForm">
                    <input id="serverMessageInput" class="composer-input" placeholder="Сообщение в #${esc(ch.name)}…" autocomplete="off" maxlength="2000" />
                    <button class="btn btn-primary send-btn" type="submit" aria-label="Отправить">${ic('send', 17)}</button>
                  </form></div>`
           }`
    }
  `;
  $('#backBtn')?.addEventListener('click', closeServer);
  $('#serverInfoBtn')?.addEventListener('click', () => void openServerInfoModal());
  $('#serverMembersBtn2')?.addEventListener('click', () => void openServerMembersModal());
  $('#serverSettingsBtn2')?.addEventListener('click', () => void openServerSettingsModal());
  vxLoadServerBoard(srv);
  if (ch.kind === 'text') {
    renderServerMessages();
    updateServerReplyBar();
    const form = $('#serverComposerForm');
    if (form) form.addEventListener('submit', onSendServerMessage);
  } else if (ch.kind === 'voice') {
    if (typeof vcStartPresencePoll === 'function') vcStartPresencePoll();
    $('#vcJoinBtn')?.addEventListener('click', () => void vcJoin(ch));
    $('#vcLeaveBtnBar')?.addEventListener('click', () => { if (vcInRoom(ch.id)) void vcLeaveRoom(); else void vcLeaveStale(ch.id); });
    $('#vcRefreshBtn')?.addEventListener('click', () => void openServerChannel(ch.id, true));
  }
}

function vcBarHtml(ch) {
  const inRoom = vcInRoom(ch.id);
  const people = Number(ch.voice_count || (Array.isArray(ch.voice_people) ? ch.voice_people.length : 0)) || 0;
  const max = Number(ch.max_users || 0);
  const myIdNow = (state.session && state.session.user && state.session.user.id) || '';
  const meInList = !!myIdNow && Array.isArray(ch.voice_people) && ch.voice_people.some((p) => p.profile_id === myIdNow);
  if (!inRoom && meInList) {
    return `<div class="vc-bar-in vc-bar-stale">
      <span class="vc-bar-dot warn"></span>
      <span class="vc-bar-txt"><b>Ты отмечен в комнате</b> · ${people}${max ? '/' + max : ''} в голосовой</span>
      <button class="btn btn-ghost btn-sm vc-bar-leave" id="vcLeaveBtnBar" type="button">${ic('leave', 14)} Выйти</button>
    </div>`;
  }
  if (inRoom) {
    return `<div class="vc-bar-in">
      <span class="vc-bar-dot"></span>
      <span class="vc-bar-txt"><b>Ты в голосовой</b> · ${people}${max ? '/' + max : ''} в комнате</span>
      <button class="btn btn-ghost btn-sm vc-bar-leave" id="vcLeaveBtnBar" type="button">${ic('leave', 14)} Выйти</button>
    </div>`;
  }
  return `<div class="vc-bar-in">
    <button class="vc-bar-join" id="vcJoinBtn" type="button">${ic('mic', 16)} <span>${people ? 'Зайти в голосовую' : 'Начать голосовую'}</span></button>
    <span class="vc-bar-hint">${people ? `Сейчас в комнате: ${people}${max ? ' / ' + max : ''}` : 'Микрофон, звук и демонстрация экрана'}</span>
    <button class="icon-btn vc-bar-refresh" id="vcRefreshBtn" type="button" title="Обновить">${ic('refresh', 15)}</button>
  </div>`;
}

function voiceChannelHtml(ch) {
  const people = Array.isArray(ch.voice_people) ? ch.voice_people : [];
  const max = Number(ch.max_users || 0);
  const inRoom = vcInRoom(ch.id);
  return `<div class="vroom">
    <div class="vroom-card${inRoom ? ' in' : ''}">
      <div class="vroom-ico">${ic('volume', 22)}</div>
      <div class="vroom-meta">
        <div class="vroom-title">${esc(ch.name || 'Голосовая')}${inRoom ? ' <span class="vroom-live">в эфире</span>' : ''}</div>
        <div class="vroom-sub">${people.length} из ${max || '∞'} в голосовой · звук идёт через WebRTC, к тебе могут подключаться участники из приложения и с ПК</div>
      </div>
    </div>
    ${
      people.length
        ? `<div class="vroom-people">${people
            .map((v) => {
              const muted = vc.peerMuted.get(v.profile_id) === true;
              return `<div class="vroom-person${vc.speaking.includes(v.profile_id) ? ' speaking' : ''}${muted ? ' muted' : ''}">${avatarHtml(v, 38)}<span class="vroom-name">${esc(v.name || 'Участник')}${v.profile_id === (vc.myId || (state.session && state.session.user && state.session.user.id)) ? ' <em>ты</em>' : ''}</span>${
                muted
                  ? `<span class="vroom-muted">${ic('micOff', 12)}</span>`
                  : vc.speaking.includes(v.profile_id)
                    ? '<span class="vc-wave small"><i></i><i></i><i></i></span>'
                    : ''
              }<span class="vroom-live">в голосовой</span></div>`;
            })
            .join('')}</div>`
        : `<div class="vroom-empty">${ic('mic', 18)} <span>Пока никого нет — зайди первым и начни голосовую</span></div>`
    }
  </div>`;
}


/* ---------- Треды серверных веток (v38) ---------- */
async function openServerThread(rootId) {
  const rootMsg = (state.serverMessages || []).find((x) => x.id === rootId);
  if (!rootMsg) return;
  const wrap = openModal('Обсуждение', `<div class="ev-wrap">
      <div class="muted small" id="srvThreadRoot"></div>
      <div class="ev-list" id="srvThreadList"></div>
      <form class="ev-form" id="srvThreadForm">
        <input id="srvThreadInput" class="input" maxlength="2000" placeholder="Ответить в тред…" autocomplete="off" />
        <button class="btn btn-primary btn-sm" type="submit">${ic('send', 13)} Ответить</button>
      </form>
    </div>`, { wide: true });
  const rootEl = $('#srvThreadRoot', wrap);
  if (rootEl) rootEl.innerHTML = `<b>${esc(rootMsg.name || 'Участник')}</b>: ${esc(String(rootMsg.text || '').slice(0, 300))}`;
  const listEl = $('#srvThreadList', wrap);
  const loadThread = async () => {
    const { data, error } = await sb.rpc('list_server_thread', { p_root: rootId });
    if (error) throw error;
    return data || [];
  };
  const renderList = (rows) => {
    if (!listEl) return;
    if (!rows.length) { listEl.innerHTML = '<div class="empty-hint">Ответов пока нет — напиши первым.</div>'; return; }
    listEl.innerHTML = rows.map((m) => `<div class="ev-row" style="align-items:flex-start;flex-direction:column;gap:4px">
        <div><b>${esc(m.name || 'Участник')}</b> <span class="muted small">${esc(fmtTime(m.created_at))}</span></div>
        <div>${esc(m.text || '')}</div>
        <button class="btn btn-ghost btn-sm" data-thr-react="${esc(m.id)}" type="button">${ic('heart', 12)} ${Number(m.reactions_count || 0)}</button>
      </div>`).join('');
    $$('[data-thr-react]', listEl).forEach((b) => b.addEventListener('click', async () => {
      try {
        const { error } = await sb.rpc('toggle_server_reaction', { p_message: b.getAttribute('data-thr-react') });
        if (error) throw error;
        renderList(await loadThread());
      } catch (e) { toast(e?.message || 'Не удалось поставить реакцию', 'error'); }
    }));
  };
  try { renderList(await loadThread()); } catch (e) { toast(e?.message || 'Не удалось загрузить тред', 'error'); }
  $('#srvThreadForm', wrap)?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = $('#srvThreadInput', wrap);
    const text = (inp.value || '').trim();
    if (!text) return;
    try {
      const { error } = await sb.rpc('send_server_thread_message', { p_root: rootId, p_text: text });
      if (error) throw error;
      inp.value = '';
      renderList(await loadThread());
      if (state.serverChannel) { state.serverMessages = await fetchServerMessages(state.serverChannel.id); renderServerMessages(); }
      toast('Ответ в тред отправлен');
    } catch (err) { toast(err?.message || 'Не удалось отправить', 'error'); }
  });
}

function renderServerMessages() {
  const box = $('#messagesList');
  if (!box) return;
  const uid = state.session.user.id;
  const rows = state.serverMessages || [];
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  if (!rows.length) {
    const isRules = state.serverChannel?.special === 'rules';
    box.innerHTML = `<div class="srv-empty">
      <div class="srv-empty-ico">${isRules ? ic('scroll', 26) : ic('message', 26)}</div>
      <div class="srv-empty-title">${isRules ? 'Правил пока нет' : 'Сообщений пока нет'}</div>
      <div class="srv-empty-sub">${isRules ? 'Владелец или админ может добавить правила в настройках сервера.' : 'Напиши первым — начни разговор в этой ветке.'}</div>
    </div>`;
    return;
  }
  let html = '';
  let lastDay = '';
  let prevId = '';
  let prevTime = 0;
  for (const m of rows) {
    const day = m.created_at ? new Date(m.created_at).toDateString() : '';
    if (day && day !== lastDay) {
      lastDay = day;
      html += `<div class="day-sep"><span>${esc(fmtDay(m.created_at))}</span></div>`;
      prevId = '';
      prevTime = 0;
    }
    const mine = m.sender_id === uid;
    const t = m.created_at ? new Date(m.created_at).getTime() : 0;
    const cont = !!(prevId && prevId === m.sender_id && t && prevTime && t - prevTime < 5 * 60000);
    const role = m.role || '';
    const roleLabel = role === 'owner' ? 'владелец' : role === 'admin' ? 'админ' : role === 'moderator' ? 'модер' : role === 'bot' || m.is_bot ? 'бот' : '';
    const ava = avatarHtml({ name: m.name, handle: m.handle, avatar_url: m.avatar_url, initials: m.initials, tone: m.tone }, 32);
    html += `<div class="smsg${mine ? ' mine' : ''}${cont ? ' cont' : ''}">
      <div class="smsg-ava">${cont || mine ? '' : ava}</div>
      <div class="smsg-main">
        ${
          cont || mine
            ? ''
            : `<div class="smsg-head"><span class="smsg-author">${esc(m.name || 'Участник')}</span>${m.handle ? `<span class="smsg-handle">@${esc(m.handle)}</span>` : ''}${roleLabel ? `<span class="role-badge${role === 'owner' ? ' owner' : ''}">${roleLabel}</span>` : ''}${m.title ? `<span class="msg-title">${esc(m.title)}</span>` : ''}</div>`
        }
        <div class="bubble">
          ${m.reply_to_id ? `<div class="srv-quote">${ic('reply', 11)} <b>${esc(m.reply_author || 'Участник')}</b> ${esc(String(m.reply_preview || 'сообщение').slice(0, 120))}</div>` : ''}
          ${m.text ? `<div class="bubble-text">${esc(m.text)}</div>` : ''}
          ${attachmentHtml(m.attachment_url, m.attachment_type, m.attachment_name)}
          <span class="msg-time">${esc(fmtTime(m.created_at))}</span>
        </div>
        <div class="smsg-foot">
          <button class="srv-react-btn${m.reacted_by_me ? ' on' : ''}" data-srv-react="${esc(m.id)}" type="button" title="Нравится">${ic('heart', 13)}${Number(m.reactions_count || 0) > 0 ? `<span>${Number(m.reactions_count || 0)}</span>` : ''}</button>
          <button class="srv-reply-btn" data-srv-reply="${esc(m.id)}" type="button" title="Ответить">${ic('reply', 13)}</button>
          <button class="srv-thread-btn" data-srv-thread="${esc(m.id)}" type="button" title="Обсуждение">${ic('message', 13)}${Number(m.thread_count || 0) > 0 ? `<span>${Number(m.thread_count)}</span>` : ''}</button>
        </div>
      </div>
    </div>`;
    prevId = m.sender_id;
    prevTime = t;
  }
  box.innerHTML = html;
  $$('[data-srv-react]', box).forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); void srvToggleReaction(el.getAttribute('data-srv-react')); }));
  $$('[data-srv-reply]', box).forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); srvStartReply(el.getAttribute('data-srv-reply')); }));
  $$('[data-srv-thread]', box).forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); void openServerThread(el.getAttribute('data-srv-thread')); }));
  if (nearBottom) scrollMessagesBottom();
}

async function srvToggleReaction(messageId) {
  const m = (state.serverMessages || []).find((x) => x.id === messageId);
  try {
    const { data, error } = await sb.rpc('toggle_server_reaction', { p_message: messageId });
    if (error) throw error;
    if (m) {
      m.reactions_count = Number(data == null ? (m.reactions_count || 0) : data);
      m.reacted_by_me = !m.reacted_by_me;
    }
    renderServerMessages();
  } catch (e) {
    toast(e?.message || 'Не удалось поставить реакцию', 'error');
  }
}
function srvStartReply(messageId) {
  const m = (state.serverMessages || []).find((x) => x.id === messageId);
  if (!m || !state.serverChannel || state.serverChannel.kind !== 'text') return;
  state.serverReplyTo = m;
  updateServerReplyBar();
  const inp = $('#serverMessageInput');
  if (inp) inp.focus();
}
function srvClearReply() {
  state.serverReplyTo = null;
  updateServerReplyBar();
}
function updateServerReplyBar() {
  const host = $('#serverReplyBar');
  if (!host) return;
  const m = state.serverReplyTo;
  if (!m) {
    host.innerHTML = '';
    host.hidden = true;
    return;
  }
  const who = m.name || 'Участник';
  const txt = String(m.text || '').trim() || (m.attachment_url ? 'вложение' : 'сообщение');
  host.hidden = false;
  host.innerHTML = `<div class="srv-reply-bar">${ic('reply', 13)}<span class="srv-reply-to">Ответ <b>${esc(who)}</b>: ${esc(txt.slice(0, 90))}</span><button class="srv-reply-cancel" id="srvReplyCancel" type="button" title="Отмена">${ic('x', 14)}</button></div>`;
  const c = $('#srvReplyCancel');
  if (c) c.addEventListener('click', srvClearReply);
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
    const replyTo = state.serverReplyTo;
    if (replyTo && replyTo.id) await sendServerReply(ch.id, text, replyTo.id);
    else await sendServerMessage(ch.id, text);
    state.serverReplyTo = null;
    updateServerReplyBar();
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
      const sig = (arr) => (arr || []).map((x) => [x.id, x.text || '', x.reactions_count || 0, x.reacted_by_me ? 1 : 0, x.reply_to_id || '', x.reply_preview || '', x.attachment_url || '', x.thread_count || 0].join('|')).join('~');
      if (sig(rows) === sig(prev)) return;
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
      let data = null;
      const isRef = raw.startsWith('@');
      if (!isRef) {
        const ri = await sb.rpc('redeem_server_invite', { p_code: raw.toUpperCase() });
        if (!ri.error && ri.data && ri.data.server_id) data = ri.data;
        else if (ri.error && /исчерпан|истёк|недействительн|забанен/i.test(String(ri.error.message || ''))) throw ri.error;
      }
      if (!data) {
        const isCode = /^[A-Za-z0-9]{6}$/.test(raw);
        const params = isCode
          ? { p_username: null, p_code: raw.toUpperCase(), p_server: null }
          : { p_username: stripServerRef(raw), p_code: null, p_server: null };
        const rj = await sb.rpc('join_server', params);
        if (rj.error || !rj.data) throw rj.error || new Error('Не удалось войти на сервер');
        data = rj.data;
      }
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

/* ===== Доска сервера и статистика по дням ===== */
async function vxLoadServerBoard(srv) {
  const host = document.getElementById('srvBoardHost');
  if (!host || !srv) return;
  try {
    const { data, error } = await sb.rpc('server_announcement_get', { p_server: srv.id });
    if (error || !data || data.error) { host.style.display = 'none'; return; }
    const text = data.announcement || '';
    const canEdit = serverPermissions().canManageServer;
    if (!text && !canEdit) { host.style.display = 'none'; return; }
    host.style.display = '';
    host.innerHTML = text
      ? `<div class="srv-board"><div class="srv-board-ico">${ic('megaphone', 16)}</div><div class="srv-board-body"><div class="srv-board-title">Доска сервера${data.at ? ' · ' + esc(data.at) : ''}</div><div class="srv-board-text">${esc(text)}</div></div>${canEdit ? `<button class="btn btn-ghost btn-sm" id="srvBoardEdit" type="button">${ic('pencil', 13)} Изменить</button>` : ''}</div>`
      : `<div class="srv-board srv-board-empty"><div class="srv-board-ico">${ic('megaphone', 16)}</div><div class="srv-board-body"><div class="srv-board-text">Доска сервера пуста — админ может добавить объявление.</div></div><button class="btn btn-ghost btn-sm" id="srvBoardEdit" type="button">${ic('pencil', 13)} Добавить</button></div>`;
    $('#srvBoardEdit', host)?.addEventListener('click', () => vxEditServerBoard(srv, text));
  } catch { host.style.display = 'none'; }
}

function vxEditServerBoard(srv, current) {
  openModal('Доска сервера', `<div class="srv-board-edit"><p class="muted small">Объявление видят все участники сервера в шапке любой ветки. Оставь пустым, чтобы убрать.</p><label class="field"><span>Текст объявления</span><textarea id="srvBoardInput" maxlength="600" rows="4" placeholder="Например: в пятницу в 20:00 общий созвон…">${esc(current || '')}</textarea></label><button class="btn btn-primary btn-block" id="srvBoardSave" type="button">Сохранить</button></div>`);
  $('#srvBoardSave')?.addEventListener('click', async () => {
    const btn = $('#srvBoardSave');
    if (btn) btn.disabled = true;
    try {
      const { data, error } = await sb.rpc('server_set_announcement', { p_server: srv.id, p_text: String($('#srvBoardInput')?.value || '') });
      if (error || !data || data.error) throw new Error(data?.error === 'forbidden' ? 'Нужны права управления сервером.' : (error?.message || 'Не удалось сохранить'));
      closeModal();
      toast(data.announcement ? 'Объявление на доске обновлено' : 'Объявление убрано');
      state.server.announcement = data.announcement || null;
      vxLoadServerBoard(state.server);
    } catch (e) { toast(e?.message || 'Ошибка', 'error'); if (btn) btn.disabled = false; }
  });
}

async function vxFillServerDailyStats(wrap, serverId) {
  const box = wrap ? wrap.querySelector('#srvDailyStats') : null;
  if (!box) return;
  try {
    const { data, error } = await sb.rpc('server_stats_daily', { p_server: serverId, p_days: 14 });
    if (error || !Array.isArray(data)) { box.remove(); return; }
    const days = data.map((d) => ({ day: String(d.day || ''), messages: Number(d.messages || 0), authors: Number(d.authors || 0) }));
    const max = Math.max(1, ...days.map((d) => d.messages));
    const totalMsgs = days.reduce((s, d) => s + d.messages, 0);
    const best = days.reduce((a, b) => (b.messages > a.messages ? b : a), { day: '', messages: 0 });
    box.innerHTML = `<div class="srv-box-title">${ic('trophy', 14)} Активность за 14 дней</div>
      <div class="srv-chart">${days.map((d) => `<div class="srv-chart-col" title="${esc(d.day)} · ${d.messages} сообщ. · ${d.authors} авт."><i style="height:${Math.round((d.messages / max) * 100)}%"></i></div>`).join('')}</div>
      <div class="srv-chart-foot"><span>Всего: ${totalMsgs} сообщ.</span><span>Пик: ${best.messages ? esc(best.day.split('-').reverse().join('.')) + ' · ' + best.messages : '—'}</span></div>`;
  } catch { box.remove(); }
}

async function openServerInfoModal() {
  const srv = state.server;
  if (!srv) return;
  const p = serverPermissions();
  const lv = serverLevelInfo(srv);
  const total = Math.max(Number(srv.members_count || 0), Array.isArray(state.serverMembers) ? state.serverMembers.length : 0);
  const levelsHtml = SERVER_LEVELS.map((l) => {
    const reached = lv.level >= l.level;
    const claimed = lv.claimed.includes(l.level);
    const cur = lv.level === l.level;
    return `<div class="lvl-row${reached ? ' reached' : ''}${cur ? ' current' : ''}${claimed ? ' claimed' : ''}">
      <span class="lvl-num">${l.level}</span>
      <span class="lvl-req">${l.messages} сообщ. <i>+</i> ${l.reactions} реакц.</span>
      <span class="lvl-reward">${ic('gift', 12)} Plus на ${l.rewardDays} дн.</span>
      <span class="lvl-mark">${claimed ? ic('check', 13) : reached ? ic('sparkles', 13) : ''}</span>
    </div>`;
  }).join('');
  const roleTag = p.isOwner
    ? `<span class="srv-tag tag-owner">${ic('shield', 12)} владелец</span>`
    : p.isAdmin
      ? `<span class="srv-tag tag-admin">${ic('shield', 12)} админ</span>`
      : '';
  const wrap = openModal(
    srv.name || 'Сервер',
    `<div class="srv-info srv-info2">
      <div class="srv-hero">
        <div class="srv-hero-ava">${avatarHtml({ name: srv.name, handle: srv.username, initials: serverInitials(srv), tone: 'indigo', avatar_url: srv.avatar_url }, 64)}</div>
        <div class="srv-hero-meta">
          <div class="srv-info-name">${esc(srv.name)}</div>
          <div class="srv-hero-handle">@!${esc(srv.username || '')}</div>
          <div class="srv-hero-tags">
            <span class="srv-tag">${ic('grid', 12)} ${esc(categoryLabel(srv.category))}</span>
            <span class="srv-tag tag-lvl">${ic('trophy', 12)} Ур. ${lv.level}</span>
            ${roleTag}
          </div>
        </div>
      </div>
      <div class="srv-stats">
        <div class="srv-stat"><div class="srv-stat-ico">${ic('users', 16)}</div><b>${total}</b><span>участников</span></div>
        <div class="srv-stat"><div class="srv-stat-ico">${ic('message', 16)}</div><b>${lv.messages}</b><span>сообщений</span></div>
        <div class="srv-stat"><div class="srv-stat-ico">${ic('sparkles', 16)}</div><b>${lv.reactions}</b><span>реакций</span></div>
        <div class="srv-stat"><div class="srv-stat-ico">${ic('wallet', 16)}</div><b>${lv.donations}</b><span>в казне</span></div>
      </div>
      <div class="srv-lvl-card">
        <div class="srv-lvl-head">
          <div class="srv-lvl-title">${ic('trophy', 15)} Ранг сервера <b>Ур. ${lv.level}</b></div>
          <div class="srv-lvl-next">${lv.next ? `дальше — ур. ${lv.next.level}: ${ic('gift', 12)} Plus всем на ${lv.next.rewardDays} дн.` : 'максимальный уровень'}</div>
        </div>
        <div class="srv-prog"><div class="srv-prog-lbl"><span>Сообщения</span><span>${lv.messages}${lv.next ? ` / ${lv.next.messages}` : ' · максимум'}</span></div><div class="srv-bar"><i style="width:${lv.msgPct}%"></i></div></div>
        <div class="srv-prog"><div class="srv-prog-lbl"><span>Реакции</span><span>${lv.reactions}${lv.next ? ` / ${lv.next.reactions}` : ' · максимум'}</span></div><div class="srv-bar pink"><i style="width:${lv.rctPct}%"></i></div></div>
        <div class="srv-levels">${levelsHtml}</div>
        ${lv.canClaim ? `<button class="btn ${p.isOwner ? 'btn-primary' : 'btn-ghost'} btn-sm srv-claim-btn" id="srvClaimBtn" type="button"${p.isOwner ? '' : ' disabled'}>${ic('gift', 14)} Забрать награду за уровень ${lv.level}${p.isOwner ? '' : ' — только владелец'}</button>` : ''}
        <div class="srv-lvl-note">Уровень растёт от сообщений и реакций на сервере. За достижение уровня все участники получают Unit Plus на указанный срок.</div>
      </div>
      ${srv.description ? `<div class="srv-desc">${esc(srv.description)}</div>` : ''}
      ${srv.rules ? `<div class="srv-rules-box"><div class="srv-box-title">${ic('scroll', 14)} Правила</div><pre class="rules-pre">${esc(srv.rules)}</pre></div>` : ''}
      ${
        srv.invite_code
          ? `<div class="srv-invite-box">
               <div class="srv-box-title">${ic('link', 14)} Пригласить на сервер</div>
               <div class="srv-invite-row"><code>@!${esc(srv.username)}</code><button class="btn btn-secondary btn-sm" id="copyUserBtn" type="button">${ic('copy', 13)} Юзернейм</button></div>
               <div class="srv-invite-row"><code>${esc(srv.invite_code)}</code><button class="btn btn-secondary btn-sm" id="copyCodeBtn" type="button">${ic('key', 13)} Код</button></div>
               <div class="srv-invite-row"><code class="srv-invite-link">${esc(location.origin + url('/server/@!' + srv.username))}</code><button class="btn btn-secondary btn-sm" id="copyLinkBtn" type="button">${ic('link', 13)} Ссылка</button></div>
             </div>`
          : ''
      }
      <div class="srv-daily" id="srvDailyStats"><div class="muted small">Загружаем статистику…</div></div>
      <div class="srv-info-actions">
        <button class="btn btn-secondary btn-sm" id="infoEventsBtn" type="button">${ic('clock', 14)} События</button>
        <button class="btn btn-secondary btn-sm" id="infoMembersBtn" type="button">${ic('users', 14)} Участники</button>
        ${p.canManageMembers ? `<button class="btn btn-secondary btn-sm" id="infoInvitesBtn" type="button">${ic('key', 14)} Приглашения</button>` : ''}
        ${p.canManageServer ? `<button class="btn btn-secondary btn-sm" id="infoWelcomeBtn" type="button">${ic('sparkles', 14)} Приветствие</button>` : ''}
        ${p.canManageServer ? `<button class="btn btn-primary btn-sm" id="infoSettingsBtn" type="button">${ic('settings', 14)} Настройки</button>` : ''}
        ${p.isOwner ? `<button class="btn btn-ghost btn-sm danger" id="infoDeleteBtn" type="button">${ic('trash', 14)} Удалить сервер</button>` : `<button class="btn btn-ghost btn-sm danger" id="infoLeaveBtn" type="button">${ic('leave', 14)} Покинуть сервер</button>`}
      </div>
    </div>`,
  );
  const copy = (text, ok) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => toast(ok), () => toast(String(text)));
    else toast(String(text));
  };
  $('#copyCodeBtn', wrap)?.addEventListener('click', () => copy(srv.invite_code || '', 'Код приглашения скопирован'));
  $('#copyUserBtn', wrap)?.addEventListener('click', () => copy('@!' + (srv.username || ''), 'Юзернейм скопирован'));
  $('#copyLinkBtn', wrap)?.addEventListener('click', () => copy(location.origin + url('/server/@!' + srv.username), 'Ссылка скопирована'));
  $('#infoMembersBtn', wrap)?.addEventListener('click', () => void openServerMembersModal());
  $('#infoSettingsBtn', wrap)?.addEventListener('click', () => {
    closeModal();
    void openServerSettingsModal();
  });
  $('#infoEventsBtn', wrap)?.addEventListener('click', () => { closeModal(); void openServerEventsModal(); });
  $('#infoInvitesBtn', wrap)?.addEventListener('click', () => { closeModal(); void openServerInvitesModal(); });
  $('#infoWelcomeBtn', wrap)?.addEventListener('click', () => { closeModal(); void openServerWelcomeModal(); });
  void vxFillServerDailyStats(wrap, srv.id);
  $('#srvClaimBtn', wrap)?.addEventListener('click', async () => {
    const btn = $('#srvClaimBtn', wrap);
    if (btn) btn.disabled = true;
    try {
      const { data, error } = await sb.rpc('claim_server_reward', { p_server: srv.id });
      if (error) throw error;
      const days = Number(data?.days ?? 0) || 0;
      toast(days ? `Награда получена: Unit Plus всем на ${days} дн.` : 'Награда получена');
      state.server = await fetchServerDetails(srv.id);
      closeModal();
      renderSidebar();
      renderServerPane();
    } catch (e) {
      toast(e?.message || 'Не удалось получить награду', 'error');
      if (btn) btn.disabled = false;
    }
  });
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

/* ---------- 29.12.2026: события сервера, приветствие/автороль, приглашения ---------- */
function fmtSrvDateTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) + ', ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}
function toLocalInputValue(ms) {
  const d = new Date(ms);
  if (isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function srvCopyText(text, okMsg) {
  const t = String(text || '');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast(okMsg || 'Скопировано'), () => toast(t));
  else toast(t);
}

async function openServerEventsModal() {
  const srv = state.server;
  if (!srv) return;
  const p = serverPermissions();
  const wrap = openModal(
    'События сервера',
    `<div class="ev-wrap">
      <div class="ev-form">
        <div class="ev-form-title">${ic('plus', 14)} Новое событие</div>
        <input id="evTitle" class="input-area" maxlength="80" placeholder="Название (например, Сходка отряда)" />
        <input id="evWhen" class="input-area" type="datetime-local" value="${toLocalInputValue(Date.now() + 3600000)}" />
        <textarea id="evDesc" class="input-area" rows="2" maxlength="1000" placeholder="Описание (необязательно)"></textarea>
        <div class="form-error" id="evErr" hidden></div>
        <button class="btn btn-primary btn-sm" id="evCreate" type="button">Добавить в календарь</button>
      </div>
      <div class="ev-list" id="evList"><div class="empty-hint">Загружаем события…</div></div>
    </div>`,
  );
  const list = $('#evList', wrap);
  const err = $('#evErr', wrap);
  let items = [];
  async function reload() {
    try {
      const { data, error } = await sb.rpc('list_server_events', { p_server: srv.id });
      if (error) throw error;
      items = Array.isArray(data) ? data : [];
    } catch (e) {
      list.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
      return;
    }
    if (!items.length) { list.innerHTML = `<div class="empty-hint">Событий пока нет — добавь первое.</div>`; return; }
    const now = Date.now();
    list.innerHTML = items.map((ev) => {
      const ts = ev.starts_at ? new Date(ev.starts_at).getTime() : 0;
      const past = ts && ts < now;
      const mine = ev.created_by === (state.session && state.session.user && state.session.user.id);
      const canDel = mine || p.canManageServer || p.canManageChannels;
      return `<div class="ev-row${past ? ' past' : ''}">
        <div class="ev-when">${ic('clock', 13)} ${esc(fmtSrvDateTime(ev.starts_at))}${past ? ' · прошло' : ''}</div>
        <div class="ev-title">${esc(ev.title)}</div>
        ${ev.description ? `<div class="ev-desc">${esc(ev.description)}</div>` : ''}
        <div class="ev-foot"><span>${esc(ev.created_name || 'Участник')}</span>${canDel ? `<button class="ev-del" data-ev-del="${esc(ev.id)}" type="button">${ic('trash', 12)} Удалить</button>` : ''}</div>
      </div>`;
    }).join('');
    $$('[data-ev-del]', list).forEach((b) => b.addEventListener('click', async () => {
      if (!confirm('Удалить это событие?')) return;
      b.disabled = true;
      try {
        const { error } = await sb.rpc('delete_server_event', { p_event: b.getAttribute('data-ev-del') });
        if (error) throw error;
        toast('Событие удалено');
        await reload();
      } catch (e) {
        toast(e?.message || 'Не удалось удалить', 'error');
        b.disabled = false;
      }
    }));
  }
  $('#evCreate', wrap)?.addEventListener('click', async () => {
    err.hidden = true;
    const title = ($('#evTitle', wrap).value || '').trim();
    const whenRaw = ($('#evWhen', wrap).value || '').trim();
    const desc = ($('#evDesc', wrap).value || '').trim();
    if (!title) { err.textContent = 'Введи название события.'; err.hidden = false; return; }
    const when = whenRaw ? new Date(whenRaw) : null;
    if (!when || isNaN(when.getTime())) { err.textContent = 'Укажи дату и время.'; err.hidden = false; return; }
    const btn = $('#evCreate', wrap);
    if (btn) { btn.disabled = true; btn.textContent = 'Сохраняем…'; }
    try {
      const { error } = await sb.rpc('create_server_event', { p_server: srv.id, p_title: title, p_description: desc, p_starts_at: when.toISOString() });
      if (error) throw error;
      $('#evTitle', wrap).value = '';
      $('#evDesc', wrap).value = '';
      toast('Событие добавлено');
      await reload();
    } catch (e) {
      err.textContent = e?.message || 'Не удалось создать событие';
      err.hidden = false;
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Добавить в календарь'; }
  });
  await reload();
}

async function openServerInvitesModal() {
  const srv = state.server;
  if (!srv) return;
  const wrap = openModal(
    'Приглашения на сервер',
    `<div class="inv-wrap">
      <div class="inv-form">
        <div class="ev-form-title">${ic('link', 14)} Новая ссылка-приглашение</div>
        <div class="inv-form-row">
          <label class="inv-field"><span>Лимит входов (0 — без лимита)</span><input id="invMax" class="input-area" type="number" min="0" max="100000" value="0" /></label>
          <label class="inv-field"><span>Срок действия</span><select id="invExp" class="input-select"><option value="0">Бессрочно</option><option value="30">30 минут</option><option value="60">1 час</option><option value="1440">24 часа</option><option value="10080">7 дней</option></select></label>
        </div>
        <div class="form-error" id="invErr" hidden></div>
        <button class="btn btn-primary btn-sm" id="invCreate" type="button">Создать приглашение</button>
      </div>
      <div class="inv-section-title">${ic('key', 14)} Мои приглашения</div>
      <div class="inv-list" id="invList"><div class="empty-hint">Загружаем…</div></div>
      <div class="inv-section-title">${ic('users', 14)} Кто кого пригласил</div>
      <div class="inv-stats" id="invStats"><div class="empty-hint">Загружаем…</div></div>
    </div>`,
  );
  const list = $('#invList', wrap);
  const stats = $('#invStats', wrap);
  const err = $('#invErr', wrap);
  async function reload() {
    try {
      const [ri, rs] = await Promise.all([
        sb.rpc('list_server_invites', { p_server: srv.id }),
        sb.rpc('server_invite_stats', { p_server: srv.id }),
      ]);
      if (ri.error) throw ri.error;
      const invs = Array.isArray(ri.data) ? ri.data : [];
      if (!invs.length) list.innerHTML = `<div class="empty-hint">Приглашений пока нет — создай ссылку.</div>`;
      else
        list.innerHTML = invs.map((iv) => {
          const lim = iv.expires_at ? `до ${esc(fmtSrvDateTime(iv.expires_at))}` : 'бессрочно';
          const uses = `${Number(iv.uses || 0)}${Number(iv.max_uses || 0) > 0 ? ' / ' + Number(iv.max_uses) : ''}`;
          const stateLbl = iv.active ? `<span class="inv-badge on">активно</span>` : iv.revoked ? `<span class="inv-badge off">отозвано</span>` : `<span class="inv-badge off">неактивно</span>`;
          return `<div class="inv-row${iv.active ? '' : ' off'}">
            <div class="inv-code" data-inv-code="${esc(iv.code)}" title="Скопировать код"><code>${esc(iv.code)}</code><button class="inv-copy" type="button" data-inv-copy="${esc(iv.code)}">${ic('copy', 12)}</button></div>
            <div class="inv-meta">${stateLbl}<span>${ic('users', 11)} ${uses}</span><span>${ic('clock', 11)} ${lim}</span></div>
            ${iv.active ? `<button class="ev-del" data-inv-revoke="${esc(iv.id)}" type="button">${ic('x', 12)} Отозвать</button>` : ''}
          </div>`;
        }).join('');
      $$('[data-inv-copy]', list).forEach((b) => b.addEventListener('click', () => srvCopyText(b.getAttribute('data-inv-copy'), 'Код приглашения скопирован')));
      $$('[data-inv-revoke]', list).forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          const { error } = await sb.rpc('revoke_server_invite', { p_invite: b.getAttribute('data-inv-revoke') });
          if (error) throw error;
          toast('Приглашение отозвано');
          await reload();
        } catch (e) {
          toast(e?.message || 'Не удалось отозвать', 'error');
          b.disabled = false;
        }
      }));
      const st = Array.isArray(rs.data) ? rs.data : [];
      stats.innerHTML = st.length
        ? st.map((x) => `<div class="inv-stat-row">${avatarHtml(x, 26)}<span class="inv-stat-name">${esc(x.name || 'Участник')}${x.handle ? ` <em>@${esc(x.handle)}</em>` : ''}</span><b>${Number(x.invites || 0)}</b></div>`).join('')
        : `<div class="empty-hint">Пока никого не приглашали.</div>`;
    } catch (e) {
      list.innerHTML = `<div class="empty-hint">Ошибка: ${esc(e?.message || 'сеть')}</div>`;
      stats.innerHTML = '';
    }
  }
  $('#invCreate', wrap)?.addEventListener('click', async () => {
    err.hidden = true;
    const maxUses = Math.max(0, parseInt($('#invMax', wrap).value, 10) || 0);
    const expMin = Math.max(0, parseInt($('#invExp', wrap).value, 10) || 0);
    const btn = $('#invCreate', wrap);
    if (btn) { btn.disabled = true; btn.textContent = 'Создаём…'; }
    try {
      const { data, error } = await sb.rpc('create_server_invite', { p_server: srv.id, p_max_uses: maxUses, p_expires_minutes: expMin });
      if (error) throw error;
      if (data && data.code) {
        const link = location.origin + url('/app?invite=' + data.code);
        srvCopyText(data.code, 'Приглашение создано: ' + data.code + ' (код скопирован)');
      }
      await reload();
    } catch (e) {
      err.textContent = e?.message || 'Не удалось создать приглашение';
      err.hidden = false;
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Создать приглашение'; }
  });
  await reload();
}

async function openServerWelcomeModal() {
  const srv = state.server;
  if (!srv) return;
  const wrap = openModal(
    'Приветствие новичков',
    `<div class="wel-wrap">
      <p class="muted small">Когда новый участник входит по приглашению, в общий чат отправляется сообщение от «Voxly Bot» и новичку выдаётся выбранная роль.</p>
      <label class="field"><span>Текст приветствия</span><textarea id="welMsg" class="input-area" rows="4" maxlength="500" placeholder="Например: Добро пожаловать на сервер! Ознакомься с правилами в ветке #rules."></textarea></label>
      <label class="field"><span>Автороль новичка</span><select id="welRole" class="input-select"><option value="">Без роли</option></select></label>
      <label class="field wel-check"><input type="checkbox" id="welEnabled" checked /> <span>Приветствие включено</span></label>
      <div class="form-error" id="welErr" hidden></div>
      <button class="btn btn-primary btn-sm" id="welSave" type="button">Сохранить</button>
    </div>`,
  );
  const err = $('#welErr', wrap);
  try {
    const [rw, rr] = await Promise.all([
      sb.rpc('get_server_welcome', { p_server: srv.id }),
      sb.rpc('list_server_roles', { p_server: srv.id }),
    ]);
    const w = rw && rw.data && typeof rw.data === 'object' ? rw.data : {};
    const roleSel = $('#welRole', wrap);
    const rolesRaw = rr && !rr.error && rr.data ? rr.data : [];
    const roles = Array.isArray(rolesRaw) ? rolesRaw : (Array.isArray(rolesRaw.roles) ? rolesRaw.roles : []);
    if (roleSel) {
      roleSel.innerHTML = `<option value="">Без роли</option>` + roles.map((r) => `<option value="${esc(r.id)}">${esc(r.name || 'Роль')}</option>`).join('');
      roleSel.value = w.auto_role || '';
    }
    const msgEl = $('#welMsg', wrap);
    if (msgEl) msgEl.value = w.message || '';
    const enEl = $('#welEnabled', wrap);
    if (enEl) enEl.checked = w.enabled !== false;
  } catch (e) {
    /* оставляем пустую форму */
  }
  $('#welSave', wrap)?.addEventListener('click', async () => {
    err.hidden = true;
    const message = ($('#welMsg', wrap).value || '').trim();
    const autoRole = ($('#welRole', wrap).value || '').trim() || null;
    const enabled = !!$('#welEnabled', wrap).checked;
    const btn = $('#welSave', wrap);
    if (btn) { btn.disabled = true; btn.textContent = 'Сохраняем…'; }
    try {
      const { error } = await sb.rpc('set_server_welcome', { p_server: srv.id, p_message: message, p_auto_role: autoRole, p_enabled: enabled });
      if (error) throw error;
      toast('Приветствие сохранено');
      closeModal();
    } catch (e) {
      err.textContent = e?.message || 'Не удалось сохранить';
      err.hidden = false;
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Сохранить'; }
  });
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
/*  ЛИЧНЫЙ КАБИНЕТ (настройки веб-версии)                             */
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
  { id: 'security', label: 'Безопасность', icon: 'lock' },
  { id: 'promo', label: 'Промокоды', icon: 'gift' },
  { id: 'library', label: 'Библиотека', icon: 'music' },
  { id: 'extensions', label: 'Расширения', icon: 'puzzle' },
  { id: 'apps', label: 'Приложения', icon: 'grid' },
  { id: 'dev', label: 'Режим разработчика', icon: 'code' },
  { id: 'bots', label: 'Боты', icon: 'bot' },
  { id: 'data', label: 'Данные и память', icon: 'scroll' },
  { id: 'whatsnew', label: 'Что нового', icon: 'sparkles' },
  { id: 'about', label: 'О приложении', icon: 'info' },
];

const settingsState = { open: false, section: 'profile', privacy: null, privacyBusy: false, security: null, securityBusy: false };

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
  if (settingsState.section === 'security') void loadSecuritySettings();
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
    <div class="set-profile-actions">
      <button class="btn btn-ghost btn-sm" id="setOpenMyProfile" type="button">${ic('user', 14)} Открыть полный профиль</button>
      <button class="btn btn-primary btn-sm" id="setOpenWrapped" type="button">${ic('sparkles', 14)} Итоги года 2026</button>
    </div>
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
  const wall = vxProxyUrl(p.profile_wallpaper || '');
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
    <div class="set-text-demo"><span>Привет! Так выглядит сообщение в чате</span></div>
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
      ${toggleRowHtml('dnd', 'Не беспокоить', 'Не показывать уведомления браузера', prefs.dnd)}
      ${toggleRowHtml('autoHideBar', 'Автоскрытие панели чатов', 'Компьютер: при открытом чате список чатов скрывается, вернуть — стрелка «назад» в чате', prefs.autoHideBar)}
    </div>
  </section>`;
}

function settingsNotificationsHtml(prefs) {
  const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  const permText = perm === 'granted' ? 'Разрешены' : perm === 'denied' ? 'Запрещены в браузере' : perm === 'default' ? 'Ещё не запрошены' : 'Браузер не поддерживает';
  return `
  <section class="set-card">
    <div class="set-card-title">Уведомления браузера</div>
    <div class="set-rows">
      ${toggleRowHtml('notifications', 'Уведомления о новых сообщениях', 'Показывать пуш, когда вкладка Voxly не активна', prefs.notifications)}
    </div>
    <div class="set-inline-row">
      <span class="set-row-sub">Разрешение браузера: <b>${esc(permText)}</b></span>
      ${perm === 'default' ? `<button class="btn btn-secondary btn-sm" id="setAskNotifyBtn" type="button">${ic('bell', 14)} Разрешить</button>` : ''}
      ${perm === 'denied' ? `<span class="muted small">Включи уведомления для сайта в настройках браузера (значок замка слева от адреса).</span>` : ''}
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
      if (Number(r.units) > 0) parts.push('+' + Number(r.units) + ' юнитов');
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
    if (Number(r.units) > 0) parts.push('+' + Number(r.units) + ' юнитов');
    if (Number(r.plus_days) > 0) parts.push('Unit Plus на ' + Number(r.plus_days) + ' дн.' + (r.plus_until ? ' (до ' + new Date(r.plus_until).toLocaleDateString('ru-RU') + ')' : ''));
    if (r.nft_token_id) parts.push('NFT «' + (r.nft_name || '') + '» #' + (r.nft_serial ?? ''));
    if (resEl) {
      resEl.hidden = false;
      resEl.innerHTML = `<div class="set-card" style="border-color:#22C55E66;margin-top:8px"><div class="set-card-title" style="color:#22C55E">Промокод ${esc(r.code || code.toUpperCase())} активирован</div><div class="set-rows">${parts.map((p) => `<div class="set-row"><span class="set-row-copy"><span class="set-row-title">${esc(p)}</span></span></div>`).join('')}</div><p class="muted small">Осталось активаций: ${Number(r.left || 0)}</p></div>`;
    }
    toast('Промокод активирован');
    void loadPromoHistory();
    const menuItem = document.querySelector('.settings-menu .settings-menu-item[data-settings-section="promo"]');
    if (menuItem) { const badge = document.createElement('span'); badge.className = 'muted small'; badge.innerHTML = ic('check', 14); badge.style.display = 'inline-flex'; badge.style.alignItems = 'center'; badge.style.marginLeft = '6px'; menuItem.appendChild(badge); }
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

/* ===== Настройки → Безопасность: 2FA, коды восстановления, журнал ===== */

async function loadSecuritySettings() {
  if (settingsState.securityBusy) return;
  settingsState.securityBusy = true;
  try {
    const st = await sb.rpc('security_2fa_status');
    if (st.error) throw st.error;
    let ev = [];
    try {
      const r = await sb.rpc('security_events_list', { p_limit: 40 });
      ev = Array.isArray(r.data) ? r.data : [];
    } catch { /* журнал не критичен */ }
    const status = st.data || {};
    if (status.error) throw new Error(String(status.error));
    settingsState.security = { status, events: ev, error: '' };
  } catch (e) {
    settingsState.security = { status: null, events: [], error: e?.message || 'Не удалось загрузить данные' };
  } finally {
    settingsState.securityBusy = false;
  }
  if (settingsState.open && settingsState.section === 'security') renderSettings();
}

function secEventLabel(action) {
  switch (action) {
    case '2fa_enabled': return 'Двухфакторная защита включена';
    case '2fa_disabled': return 'Двухфакторная защита отключена';
    case '2fa_new_authenticator': return 'Привязан новый телефон-аутентификатор';
    case 'recovery_regenerated': return 'Коды восстановления перегенерированы';
    case 'recovery_code_used': return 'Использован код восстановления';
    case 'login_verified': return 'Подтверждён вход с устройства';
    case 'qr_login_approved': return 'Вход по QR-коду подтверждён';
    case 'cloud_pass_set': return 'Облачный пароль изменён';
    case 'cloud_pass_removed': return 'Облачный пароль удалён';
    case 'session_revoked': return 'Сеанс устройства завершён';
    default: return 'Событие безопасности';
  }
}

function settingsSecurityHtml() {
  const s = settingsState.security;
  if (!s) return '<section class="set-card"><div class="set-card-title">Безопасность</div><div class="empty-hint">Загружаем…</div></section>';
  if (s.error) {
    return `<section class="set-card"><div class="set-card-title">Безопасность</div><div class="empty-hint">${esc(s.error)}</div><div class="set-actions"><button class="btn btn-ghost btn-sm" id="secReloadBtn" type="button">${ic('refresh', 14)} Обновить</button></div></section>`;
  }
  const st = s.status || {};
  const on = !!st.totp_enabled;
  return `
  <section class="set-card">
    <div class="set-card-title">${ic('shield', 15)} Двухфакторная защита</div>
    <div class="set-rows">
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">2FA</span><span class="set-row-sub">${on ? 'Вход подтверждается кодом из приложения-аутентификатора' : 'Код из приложения-аутентификатора при входе не запрашивается'}</span></span><span class="sec-pill${on ? ' sec-pill-on' : ''}">${on ? 'Включена' : 'Выключена'}</span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Аутентификатор</span><span class="set-row-sub">${on ? 'Привязан' : 'Не привязан'}</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Коды восстановления</span><span class="set-row-sub">${on ? `Осталось: ${Number(st.recovery_left || 0)} из 10` : 'Появятся после включения 2FA'}</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Облачный пароль</span><span class="set-row-sub">${st.has_cloud_pass ? 'Установлен — спрашивается при входе' : 'Не установлен'}</span></span></div>
    </div>
    <div class="set-actions set-actions-wrap">
      ${on
        ? `<button class="btn btn-ghost btn-sm" id="secNewDeviceBtn" type="button">${ic('phone', 14)} Сменить телефон-аутентификатор</button>
           <button class="btn btn-ghost btn-sm" id="secRegenBtn" type="button">${ic('refresh', 14)} Перегенерировать коды</button>
           <button class="btn btn-ghost btn-sm sec-danger" id="secDisableBtn" type="button">${ic('x', 14)} Отключить 2FA</button>`
        : `<button class="btn btn-primary btn-sm" id="secEnableBtn" type="button">${ic('shield', 14)} Включить 2FA</button>`}
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">${ic('scroll', 15)} Журнал событий</div>
    ${s.events.length
      ? `<div class="set-rows">${s.events.map((e) => `<div class="set-row"><span class="set-row-copy"><span class="set-row-title">${esc(secEventLabel(e.action))}</span><span class="set-row-sub">${esc(e.at_msk || '')}</span></span></div>`).join('')}</div>`
      : '<div class="empty-hint">Событий пока нет.</div>'}
  </section>`;
}

function bindSecuritySection(host) {
  $('#secReloadBtn', host)?.addEventListener('click', () => {
    settingsState.security = null;
    renderSettings();
    void loadSecuritySettings();
  });
  $('#secEnableBtn', host)?.addEventListener('click', () => void secStartEnable());
  $('#secNewDeviceBtn', host)?.addEventListener('click', () => secAskCode('Смена телефона-аутентификатора', 'Введи действующий код из старого аутентификатора или один из кодов восстановления. Старые коды восстановления останутся прежними.', async (code) => {
    const { data, error } = await sb.rpc('security_totp_new_device', { p_code: code });
    if (error) throw error;
    if (!data || data.error || !data.otpauth) throw new Error(data?.error === 'bad_code' ? 'Неверный код. Попробуй ещё раз.' : 'Не удалось сменить аутентификатор.');
    secShowSetupModal({ secret: data.secret, otpauth: data.otpauth }, 'newdev');
  }));
  $('#secRegenBtn', host)?.addEventListener('click', () => secAskCode('Новые коды восстановления', 'Введи действующий 6-значный код из аутентификатора. Старые коды восстановления перестанут работать.', async (code) => {
    const { data, error } = await sb.rpc('security_recovery_regenerate', { p_code: code });
    if (error) throw error;
    if (!data || data.error) throw new Error(data?.error === 'bad_code' ? 'Неверный код. Проверь время на телефоне и попробуй снова.' : 'Не удалось перегенерировать коды.');
    secShowRecoveryModal(data.recovery_codes || []);
  }));
  $('#secDisableBtn', host)?.addEventListener('click', () => secAskCode('Отключение 2FA', 'Введи действующий код из аутентификатора или один из кодов восстановления. 2FA и коды восстановления будут удалены.', async (code) => {
    const { data, error } = await sb.rpc('security_totp_disable', { p_code: code });
    if (error) throw error;
    if (!data || data.error) throw new Error(data?.error === 'bad_code' ? 'Неверный код. Попробуй ещё раз.' : 'Не удалось отключить 2FA.');
    closeModal();
    toast('Двухфакторная защита отключена');
    void loadSecuritySettings();
  }, true));
}

async function secStartEnable() {
  try {
    const { data, error } = await sb.rpc('security_totp_setup');
    if (error) throw error;
    if (!data || data.error) throw new Error(data?.error === 'already_enabled' ? '2FA уже включена.' : 'Не удалось создать ключ.');
    secShowSetupModal({ secret: data.secret, otpauth: data.otpauth }, 'enable');
  } catch (e) {
    toast(e?.message || 'Ошибка', 'error');
  }
}

function secShowSetupModal(setup, kind) {
  const title = kind === 'enable' ? 'Включение 2FA' : 'Новый аутентификатор';
  openModal(title, `
    <div class="sec-setup">
      <p class="muted small">${kind === 'enable' ? 'Шаг 1. Добавь ключ в приложение-аутентификатор (Microsoft Authenticator, Google Authenticator и др.): отсканируй QR-код или введи ключ вручную.' : 'Отсканируй QR-код новым телефоном и привяжи его в приложении-аутентификаторе. Старые коды восстановления останутся прежними.'}</p>
      <div class="sec-qr">${secQrSvg(setup.otpauth, 220)}</div>
      <div class="sec-secret" id="secSecretText">${esc(setup.secret)}</div>
      <div class="set-actions set-actions-wrap" style="justify-content:center">
        <button class="btn btn-ghost btn-sm" id="secCopySecret" type="button">${ic('copy', 14)} Скопировать ключ</button>
      </div>
      ${kind === 'enable'
        ? `<p class="muted small" style="margin-top:12px">Шаг 2. Введи 6-значный код из приложения:</p>
           <label class="field"><span>Код из аутентификатора</span><input id="secSetupCode" inputmode="numeric" maxlength="6" placeholder="123456" autocomplete="one-time-code" /></label>
           <div class="form-error" id="secSetupError" hidden></div>
           <button class="btn btn-primary btn-block" id="secSetupConfirm" type="button">Включить 2FA</button>`
        : `<button class="btn btn-primary btn-block" id="secSetupDone" type="button" style="margin-top:12px">Готово</button>`}
    </div>
  `);
  $('#secCopySecret')?.addEventListener('click', () => {
    try { void navigator.clipboard.writeText(setup.secret).then(() => toast('Ключ скопирован'), () => toast('Не удалось скопировать')); } catch { toast('Не удалось скопировать'); }
  });
  if (kind === 'enable') {
    const submit = async () => {
      const code = String($('#secSetupCode')?.value || '').trim();
      const err = $('#secSetupError');
      const btn = $('#secSetupConfirm');
      if (err) err.hidden = true;
      if (!/^\d{6}$/.test(code)) {
        if (err) { err.textContent = 'Введи 6-значный код из приложения.'; err.hidden = false; }
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Проверяем…'; }
      try {
        const { data, error } = await sb.rpc('security_totp_enable', { p_code: code });
        if (error) throw error;
        if (!data || data.error) {
          if (err) { err.textContent = 'Неверный код. Проверь время на телефоне и введи новый.'; err.hidden = false; }
          if (btn) { btn.disabled = false; btn.textContent = 'Включить 2FA'; }
          return;
        }
        secShowRecoveryModal(data.recovery_codes || []);
      } catch (e) {
        if (err) { err.textContent = e?.message || 'Ошибка'; err.hidden = false; }
        if (btn) { btn.disabled = false; btn.textContent = 'Включить 2FA'; }
      }
    };
    $('#secSetupConfirm')?.addEventListener('click', () => void submit());
    $('#secSetupCode')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void submit(); } });
    setTimeout(() => $('#secSetupCode')?.focus(), 60);
  } else {
    $('#secSetupDone')?.addEventListener('click', () => { closeModal(); void loadSecuritySettings(); });
  }
}

function secShowRecoveryModal(codes) {
  const list = (codes || []).map((c, i) => `<div class="sec-code"><span class="sec-code-n">${i + 1}.</span><span>${esc(c)}</span></div>`).join('');
  const text = ['Voxly — коды восстановления', 'Дата: ' + new Date().toLocaleString('ru-RU'), '', ...(codes || []).map((c, i) => `${i + 1}. ${c}`), '', 'Каждый код одноразовый. Храни в надёжном месте.'].join('\r\n');
  openModal('Коды восстановления', `
    <div class="sec-recovery">
      <div class="sec-warn">${ic('shield', 16)}<span>Сохрани коды прямо сейчас: сфотографируй или сделай скриншот экрана, либо скачай файл .txt. Если потеряешь телефон-аутентификатор, войти помогут только эти коды.</span></div>
      <div class="sec-codes">${list}</div>
      <div class="set-actions set-actions-wrap">
        <button class="btn btn-ghost btn-sm" id="secCodesTxt" type="button">${ic('download', 14)} Скачать .txt</button>
        <button class="btn btn-ghost btn-sm" id="secCodesCopy" type="button">${ic('copy', 14)} Скопировать</button>
      </div>
      <label class="sec-check"><input type="checkbox" id="secCodesSaved" /><span>Я сохранил коды в надёжном месте</span></label>
      <button class="btn btn-primary btn-block" id="secCodesDone" type="button" disabled>Готово</button>
    </div>
  `);
  $('#secCodesTxt')?.addEventListener('click', () => {
    try {
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `voxly-recovery-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast('Файл сохранён в «Загрузки»');
    } catch { toast('Не удалось сохранить файл — сделай скриншот'); }
  });
  $('#secCodesCopy')?.addEventListener('click', () => {
    try { void navigator.clipboard.writeText(text).then(() => toast('Коды скопированы'), () => toast('Не удалось скопировать')); } catch { toast('Не удалось скопировать'); }
  });
  const chk = $('#secCodesSaved');
  const done = $('#secCodesDone');
  chk?.addEventListener('change', () => { if (done) done.disabled = !chk.checked; });
  done?.addEventListener('click', () => { closeModal(); void loadSecuritySettings(); });
}

function secAskCode(title, hint, run, danger = false) {
  openModal(title, `
    <div class="sec-setup">
      <p class="muted small">${esc(hint)}</p>
      <label class="field"><span>Код из аутентификатора или код восстановления</span><input id="secPromptCode" maxlength="24" placeholder="123456" autocomplete="one-time-code" spellcheck="false" /></label>
      <div class="form-error" id="secPromptError" hidden></div>
      <button class="btn ${danger ? 'btn-ghost' : 'btn-primary'} btn-block${danger ? ' sec-danger' : ''}" id="secPromptGo" type="button">Подтвердить</button>
    </div>
  `);
  const submit = async () => {
    const code = String($('#secPromptCode')?.value || '').trim();
    const err = $('#secPromptError');
    const btn = $('#secPromptGo');
    if (err) err.hidden = true;
    if (!code) { if (err) { err.textContent = 'Введи код.'; err.hidden = false; } return; }
    if (btn) { btn.disabled = true; btn.textContent = 'Проверяем…'; }
    try {
      await run(code);
    } catch (e) {
      if (err) { err.textContent = e?.message || 'Ошибка'; err.hidden = false; }
      if (btn) { btn.disabled = false; btn.textContent = 'Подтвердить'; }
    }
  };
  $('#secPromptGo')?.addEventListener('click', () => void submit());
  $('#secPromptCode')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void submit(); } });
  setTimeout(() => $('#secPromptCode')?.focus(), 60);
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
    <div class="set-card-title">Локальные данные браузера</div>
    <div class="set-stats">
      <div class="set-stat"><b>${(bytes / 1024).toFixed(1)} КБ</b><span>занято в localStorage</span></div>
      <div class="set-stat"><b>${keys}</b><span>ключей настроек и кэша</span></div>
      <div class="set-stat"><b>${drafts}</b><span>черновиков сообщений</span></div>
    </div>
    <div class="set-actions set-actions-wrap">
      <button class="btn btn-ghost btn-sm" id="setClearDrafts" type="button">${ic('trash', 14)} Очистить черновики</button>
      <button class="btn btn-ghost btn-sm" id="setResetPrefs" type="button">${ic('settings', 14)} Сбросить настройки вида</button>
    </div>
    <p class="muted small">Переписка хранится на сервере Voxly и подгружается при открытии чата. В браузере — только черновики, настройки вида и лёгкий кэш.</p>
  </section>
  <section class="set-card">
    <div class="set-card-title">Хранилище</div>
    <div class="set-rows">
      <button class="set-row set-row-link" id="setOpenMyNfts" type="button"><span class="set-row-copy"><span class="set-row-title">Моя коллекция NFT</span><span class="set-row-sub">Подарки и сертификаты в профиле</span></span>${ic('gift', 16)}</button>
    </div>
  </section>`;
}

const VX_WHATS_NEW = [
  ['sparkles', 'Умное поле ввода', 'Набери арифметику (например, 2+2*3) — над полем появится готовый результат, клик вставит его. Автозамена текстовых смайликов (:), :D, ;), <3…) на эмодзи и счётчик символов и слов при длинном тексте.'],
  ['lock', 'Облачный пароль — один раз при входе', 'После подтверждения устройство запоминается; при выходе из аккаунта проверка снова запросится.'],
  ['shield', 'Двухфакторная защита (2FA)', 'Вход по коду из приложения-аутентификатора и 10 одноразовых кодов восстановления. Настраивается в «Настройки → Безопасность».'],
  ['phone', 'Вход по QR-коду', 'На телефоне: «Ещё → Устройства → Войти по QR-коду», отсканируй код с экрана ПК или веб-версии — аккаунт откроется сразу.'],
  ['settings', 'Модальные окна поверх настроек', 'Окна подтверждения (2FA, коды восстановления) больше не прячутся под страницей настроек.'],
];

function settingsWhatsNewHtml() {
  return `<section class="set-card">
    <div class="set-card-title">${ic('sparkles', 15)} Что нового в Voxly</div>
    <div class="set-rows">
      ${VX_WHATS_NEW.map(([icon, title, text]) => `<div class="set-row vx-wn-row"><span class="vx-wn-ico">${ic(icon, 18)}</span><span class="set-row-copy"><span class="set-row-title">${esc(title)}</span><span class="set-row-sub">${esc(text)}</span></span></div>`).join('')}
    </div>
    <p class="muted small">Обновление от 30 декабря 2026</p>
  </section>`;
}


function settingsBotsHtml() {
  return `
  <div class="vx-bots-tabs">
    <button class="vx-bots-tab active" data-bots-tab="mine" type="button">${ic('bot', 14)} Мои боты</button>
    <button class="vx-bots-tab" data-bots-tab="hub" type="button">${ic('grid', 14)} Voxly Hub · каталог</button>
  </div>
  <div id="botsTabMine">
  <section class="set-card">
    <div class="set-card-title">${ic('bot', 15)} Мои боты</div>
    <p class="muted small">Создай бота — он получит секретный токен из 18 символов (буквы, цифры и @ ! # % * ?). Этот токен — API-ключ бота: через него твой код читает входящие сообщения и отправляет текст в чаты, как Bot API в Telegram. Можно добавить кнопки (callback_data, url, web_app), команды и webhook.</p>
    <div class="set-rows">
      <div class="set-row" style="gap:8px;flex-wrap:wrap">
        <input class="set-input" id="botDevName" type="text" placeholder="Имя бота" maxlength="48" autocomplete="off" style="flex:2;min-width:160px" />
        <input class="set-input" id="botDevHandle" type="text" placeholder="@username" maxlength="24" autocomplete="off" autocapitalize="none" spellcheck="false" style="flex:1;min-width:130px" />
      </div>
      <div class="set-row" style="gap:8px">
        <input class="set-input" id="botDevDesc" type="text" placeholder="Описание (необязательно)" maxlength="120" autocomplete="off" style="flex:1" />
        <button class="btn btn-primary btn-sm" id="botDevCreate" type="button">${ic('plus', 14)} Создать бота</button>
      </div>
    </div>
    <div class="set-error" id="botDevError" hidden></div>
    <div id="botDevList"><div class="empty-hint">Загружаем…</div></div>
  </section>
  <section class="set-card">
    <div class="set-card-title">${ic('code', 15)} Bot API</div>
    <p class="muted small">Каждый метод — POST-запрос на <code>${esc(VX_BOT_API_RPC)}botapi_&lt;метод&gt;</code> с заголовками <code>apikey: &lt;anon-ключ Voxly&gt;</code> и <code>Content-Type: application/json</code>; токен передаётся в теле как <code>p_token</code>. Пример с готовым токеном — кнопка ниже.</p>
    <div class="set-rows">
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">getMe</span><span class="set-row-sub">Проверить токен и получить данные бота (включая команды)</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">getUpdates</span><span class="set-row-sub">Новые сообщения и нажатия кнопок (callback_query) из чатов, где есть бот: p_offset = последний update_id + 1, p_limit, p_timeout (до 20 с). При активном webhook вернёт 409</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">sendMessage</span><span class="set-row-sub">Отправить текст: p_chat_id, p_text, p_reply_to, p_markup — инлайн-кнопки [[{text, callback_data} | {text, url} | {text, web_app}]]</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">editMessageText</span><span class="set-row-sub">Изменить своё сообщение и его кнопки: p_message_id, p_text, p_markup (пустой массив убирает кнопки)</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">answerCallbackQuery</span><span class="set-row-sub">Ответить на нажатие кнопки всплывающим уведомлением: p_callback_id, p_text, p_show_alert</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">deleteMessage</span><span class="set-row-sub">Удалить своё сообщение: p_message_id</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">getChat · getChatMembers</span><span class="set-row-sub">Данные чата и список участников: p_chat_id</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">setMyCommands · getMyCommands</span><span class="set-row-sub">Меню команд бота: [{command, description}] — до 20 команд, показываются в каталоге и при вводе «/»</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">setWebhook · deleteWebhook · getWebhookInfo</span><span class="set-row-sub">Доставка апдейтов POST-запросом на ваш URL (заголовок X-Voxly-Bot-Api-Secret) вместо getUpdates</span></span></div>
    </div>
    <pre class="vx-bot-code" id="botApiExample"></pre>
    <div class="set-row" style="margin-top:8px"><button class="btn btn-ghost btn-sm" id="botDevCopyCurl" type="button">${ic('copy', 14)} Скопировать пример curl</button></div>
    <p class="muted small">Чтобы бот получал сообщения, добавь его в чат (в меню чата, в каталоге Voxly Hub или по ссылке voxly://bot/@username). Токен никому не показывай — с ним можно писать от имени бота.</p>
  </section>
  </div>
  <div id="botsTabHub" hidden>
    <section class="set-card">
      <div class="set-card-title">${ic('grid', 15)} Voxly Hub — боты и мини-приложения</div>
      <p class="muted small">Каталог всех включённых ботов. Можно добавить бота в свой чат или открыть мини-приложение (боты с веб-страницей).</p>
      <input class="set-input" id="botsHubSearch" type="text" placeholder="Поиск: название, @юзернейм или описание" maxlength="60" autocomplete="off" />
      <div class="vx-hub-chips" id="botsHubChips">${BOT_CATEGORIES.map(([id, label]) => `<button class="vx-hub-chip${id === 'all' ? ' active' : ''}" data-hub-cat="${id}" type="button">${esc(label)}</button>`).join('')}</div>
      <div id="botsHubList"><div class="empty-hint">Загружаем каталог…</div></div>
    </section>
  </div>`;
}

function botApiCurlExample(token) {
  const t = token || '<ТОКЕН>';
  const a = SUPABASE_ANON_KEY;
  return 'curl -X POST "' + VX_BOT_API_RPC + 'botapi_getupdates" \\\n  -H "apikey: ' + a + '" -H "Authorization: Bearer ' + a + '" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"p_token":"' + t + '","p_offset":0,"p_timeout":10}\'';
}

function renderBotsList() {
  const host = document.getElementById('botDevList');
  if (!host) return;
  const list = botsDevState.list;
  if (list == null) return;
  if (!list.length) {
    host.innerHTML = '<div class="empty-hint">Пока нет ботов. Создай первого — его токен появится здесь.</div>';
    return;
  }
  host.innerHTML = list.map((b) => `
    <div class="vx-bot-item" data-bot-id="${esc(b.id)}">
      <div class="vx-bot-head">
        <span class="vx-bot-ava">${esc(b.initials || 'B')}</span>
        <span class="set-row-copy">
          <span class="set-row-title">${esc(b.name || 'Бот')} <span class="muted small">@${esc(b.handle || '')}</span>${b.webhook_url ? '<span class="vx-hub-tag">Webhook</span>' : ''}</span>
          <span class="set-row-sub">${esc(b.description || 'Без описания')} · ${b.enabled ? 'включён' : 'выключен'}${b.last_used_at ? ' · API: ' + esc(new Date(b.last_used_at).toLocaleString('ru-RU')) : ' · API ещё не вызывался'}</span>
        </span>
      </div>
      <div class="vx-bot-token-row">
        <code class="vx-bot-token">${esc(b.token || '')}</code>
        <button class="btn btn-ghost btn-sm" data-bot-copy type="button">${ic('copy', 13)} Копировать</button>
      </div>
      <div class="vx-bot-webhook-row">
        <input class="set-input" data-bot-webhook-input type="text" placeholder="Webhook URL (https://…)" value="${esc(b.webhook_url || '')}" autocomplete="off" spellcheck="false" />
        <button class="btn btn-ghost btn-sm" data-bot-save-webhook type="button">Сохранить</button>
        <select class="set-input vx-bot-cat" data-bot-category title="Категория в Voxly Hub">
          ${BOT_CATEGORIES.filter(([id]) => id !== 'all').map(([id, label]) => `<option value="${id}"${(b.category || 'other') === id ? ' selected' : ''}>${esc(label)}</option>`).join('')}
        </select>
      </div>
      <div class="vx-bot-actions">
        <button class="btn btn-ghost btn-sm" data-bot-referral type="button">${ic('gift', 13)} Реферальная программа</button>
        <button class="btn btn-ghost btn-sm" data-bot-toggle type="button">${b.enabled ? 'Выключить' : 'Включить'}</button>
        <button class="btn btn-ghost btn-sm" data-bot-reset type="button">Сбросить токен</button>
        <button class="btn btn-ghost btn-sm danger" data-bot-delete type="button">${ic('trash', 13)} Удалить</button>
      </div>
    </div>`).join('');
}

async function loadMyBots() {
  const host = document.getElementById('botDevList');
  if (!host) return;
  try {
    const { data, error } = await sb.rpc('my_bots_list');
    if (error) throw error;
    botsDevState.list = Array.isArray(data) ? data : [];
  } catch (e) {
    botsDevState.list = null;
    host.innerHTML = '<div class="empty-hint">Не удалось загрузить ботов: ' + esc(String((e && e.message) || e)) + '</div>';
    return;
  }
  renderBotsList();
}

async function createBotFromDev() {
  const nameEl = document.getElementById('botDevName');
  const handleEl = document.getElementById('botDevHandle');
  const descEl = document.getElementById('botDevDesc');
  const errEl = document.getElementById('botDevError');
  const btn = document.getElementById('botDevCreate');
  if (!nameEl || !btn) return;
  if (errEl) errEl.hidden = true;
  const name = String(nameEl.value || '').trim();
  const handle = String(handleEl ? handleEl.value : '').trim().replace(/^@+/, '');
  const desc = String(descEl ? descEl.value : '').trim();
  if (name.length < 2) { if (errEl) { errEl.textContent = 'Имя бота: минимум 2 символа'; errEl.hidden = false; } return; }
  btn.disabled = true;
  try {
    const { data, error } = await sb.rpc('my_bot_create', { p_name: name, p_handle: handle, p_description: desc });
    if (error) throw error;
    if (data && data.handle) toast('Бот @' + data.handle + ' создан — токен в списке ниже');
    nameEl.value = ''; if (handleEl) handleEl.value = ''; if (descEl) descEl.value = '';
    await loadMyBots();
  } catch (e) {
    if (errEl) { errEl.textContent = String((e && e.message) || e); errEl.hidden = false; }
  } finally { btn.disabled = false; }
}

function bindBotsSection(host) {
  const exEl = document.getElementById('botApiExample');
  if (exEl) exEl.textContent = botApiCurlExample('<ТОКЕН>');
  host.querySelectorAll('[data-bots-tab]').forEach((tab) => tab.addEventListener('click', () => {
    const name = tab.getAttribute('data-bots-tab');
    host.querySelectorAll('[data-bots-tab]').forEach((t) => t.classList.toggle('active', t === tab));
    const mine = document.getElementById('botsTabMine');
    const hub = document.getElementById('botsTabHub');
    if (mine) mine.hidden = name !== 'mine';
    if (hub) hub.hidden = name !== 'hub';
    if (name === 'hub') void loadBotsHub();
  }));
  document.getElementById('botDevCreate')?.addEventListener('click', () => void createBotFromDev());
  ['botDevName', 'botDevHandle', 'botDevDesc'].forEach((id) => document.getElementById(id)?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void createBotFromDev(); } }));
  document.getElementById('botDevCopyCurl')?.addEventListener('click', () => {
    const t = botsDevState.list && botsDevState.list[0] ? botsDevState.list[0].token : '<ТОКЕН>';
    const txt = botApiCurlExample(t);
    navigator.clipboard.writeText(txt).then(() => toast('Пример curl скопирован'), () => toast('Не удалось скопировать'));
  });
  const listEl = document.getElementById('botDevList');
  if (listEl && !listEl.dataset.bound) {
    listEl.dataset.bound = '1';
    listEl.addEventListener('click', async (e) => {
      const t = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!t) return;
      const item = t.closest('.vx-bot-item');
      const id = item ? item.getAttribute('data-bot-id') : '';
      const b = (botsDevState.list || []).find((x) => x.id === id);
      if (!b) return;
      if (t.hasAttribute('data-bot-referral')) {
        void openBotReferralEditor(b);
        return;
      }
      if (t.hasAttribute('data-bot-copy')) {
        navigator.clipboard.writeText(b.token || '').then(() => toast('Токен @' + b.handle + ' скопирован'), () => toast('Не удалось скопировать'));
        return;
      }
      if (t.hasAttribute('data-bot-save-webhook')) {
        const inp = item.querySelector('[data-bot-webhook-input]');
        const url = inp ? String(inp.value || '').trim() : '';
        if (url && !/^https?:\/\//i.test(url)) { toast('Webhook URL должен начинаться с http(s)://'); return; }
        try {
          const { error } = await sb.rpc('my_bot_update', { p_bot: b.id, p_name: b.name, p_description: b.description || '', p_enabled: !!b.enabled, p_webhook_url: url, p_category: b.category || 'other' });
          if (error) throw error;
          toast(url ? ('Webhook для @' + b.handle + ' сохранён') : ('Webhook для @' + b.handle + ' удалён'));
          await loadMyBots();
        } catch (err) { toast(String((err && err.message) || err)); }
        return;
      }
      if (t.hasAttribute('data-bot-reset')) {
        if (!confirm('Сбросить токен @' + b.handle + '? Старый токен перестанет работать.')) return;
        try {
          const { error } = await sb.rpc('my_bot_reset_token', { p_bot: b.id });
          if (error) throw error;
          toast('Токен @' + b.handle + ' обновлён');
          await loadMyBots();
        } catch (err) { toast(String((err && err.message) || err)); }
        return;
      }
      if (t.hasAttribute('data-bot-delete')) {
        if (!confirm('Удалить бота @' + b.handle + '? Это действие необратимо.')) return;
        try {
          const { error } = await sb.rpc('my_bot_delete', { p_bot: b.id });
          if (error) throw error;
          toast('Бот @' + b.handle + ' удалён');
          await loadMyBots();
        } catch (err) { toast(String((err && err.message) || err)); }
        return;
      }
      if (t.hasAttribute('data-bot-toggle')) {
        try {
          const { error } = await sb.rpc('my_bot_update', { p_bot: b.id, p_name: b.name, p_description: b.description || '', p_enabled: !b.enabled, p_webhook_url: b.webhook_url || '', p_category: b.category || 'other' });
          if (error) throw error;
          toast(b.enabled ? ('Бот @' + b.handle + ' выключен') : ('Бот @' + b.handle + ' включён'));
          await loadMyBots();
        } catch (err) { toast(String((err && err.message) || err)); }
        return;
      }
    });
    listEl.addEventListener('change', async (e) => {
      const sel = e.target && e.target.closest ? e.target.closest('[data-bot-category]') : null;
      if (!sel) return;
      const item = sel.closest('.vx-bot-item');
      const id = item ? item.getAttribute('data-bot-id') : '';
      const b = (botsDevState.list || []).find((x) => x.id === id);
      if (!b) return;
      try {
        const { error } = await sb.rpc('my_bot_update', { p_bot: b.id, p_name: b.name, p_description: b.description || '', p_enabled: !!b.enabled, p_webhook_url: b.webhook_url || '', p_category: sel.value || 'other' });
        if (error) throw error;
        toast('Категория @' + b.handle + ' обновлена');
        await loadMyBots();
      } catch (err) { toast(String((err && err.message) || err)); }
    });
  }
  const hubHost = document.getElementById('botsHubList');
  if (hubHost && !hubHost.dataset.bound) {
    hubHost.dataset.bound = '1';
    hubHost.addEventListener('click', async (e) => {
      const t = e.target && e.target.closest ? e.target.closest('button') : null;
      if (!t) return;
      const item = t.closest('.vx-hub-item');
      const id = item ? item.getAttribute('data-hub-id') : '';
      const hb = (botsHubState.list || []).find((x) => x.id === id);
      if (!hb) return;
      if (t.hasAttribute('data-hub-open')) {
        openMiniApp(hb.page_url, hb.name || 'Мини-приложение');
        return;
      }
      if (t.hasAttribute('data-hub-add')) {
        const sel = item ? item.querySelector('[data-hub-chat]') : null;
        const chatId = sel ? sel.value : '';
        if (!chatId) { toast('Нет доступных чатов — создай или открой чат, затем повтори'); return; }
        t.disabled = true;
        try {
          const { data, error } = await sb.rpc('attach_bot', { p_chat: chatId, p_bot: hb.id });
          if (error) throw error;
          if (data === false) toast('Не удалось добавить бота в этот чат');
          else toast('Бот @' + hb.handle + ' добавлен в чат');
        } catch (err) { toast(String((err && err.message) || err)); }
        finally { t.disabled = false; }
      }
    });
  }
  const search = document.getElementById('botsHubSearch');
  if (search && !search.dataset.bound) {
    search.dataset.bound = '1';
    search.addEventListener('input', () => {
      botsHubState.query = String(search.value || '').trim();
      clearTimeout(botsHubState.timer);
      botsHubState.timer = setTimeout(() => void loadBotsHub(), 250);
    });
  }
  const chips = document.getElementById('botsHubChips');
  if (chips && !chips.dataset.bound) {
    chips.dataset.bound = '1';
    chips.addEventListener('click', (e) => {
      const chip = e.target && e.target.closest ? e.target.closest('[data-hub-cat]') : null;
      if (!chip) return;
      botsHubState.category = chip.getAttribute('data-hub-cat') || 'all';
      chips.querySelectorAll('[data-hub-cat]').forEach((c) => c.classList.toggle('active', c === chip));
      void loadBotsHub();
    });
  }
  void loadMyBots();
}

const VX_BOT_API_RPC = 'https://bqantrmbiidxtkygoxbx.supabase.co/rest/v1/rpc/';
const botsDevState = { list: null, loading: false };

function settingsAboutHtml(isPlus) {
  const p = state.profile || {};
  return `
  <section class="set-card">
    <div class="set-card-title">О Voxly Web</div>
    <div class="about-brand"><img src="assets/icon.png" alt="" /><div><b>Voxly Web</b><div class="muted small">Веб-версия мессенджера Voxly</div></div></div>
    <div class="set-rows">
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Аккаунт</span><span class="set-row-sub">@${esc(p.handle || '')} · ${isPlus ? 'Unit Plus активен' : 'бесплатный тариф'}${p.balance !== undefined ? ' · ' + ic('bolt', 11) + ' ' + Number(p.balance || 0) : ''}</span></span></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Ссылка на профиль</span><span class="set-row-sub">voxly.qurty.ru/user/@${esc(p.handle || '')}</span></span><button class="btn btn-ghost btn-sm" id="setCopyProfileLink" type="button">${ic('copy', 14)} Копировать</button></div>
      <div class="set-row"><span class="set-row-copy"><span class="set-row-title">Мобильное приложение</span><span class="set-row-sub">APK для Android</span></span><a class="btn btn-primary btn-sm" href="${esc(APP_DOWNLOAD_URL)}" target="_blank" rel="noopener">${ic('phone', 14)} Скачать</a></div>
    </div>
  </section>
  <section class="set-card">
    <div class="set-card-title">Поддержка</div>
    <p class="muted small">Напиши боту Voxly Messenger в приложении — ответим в чате. Ошибки и пожелания по веб-версии тоже можно отправить туда.</p>
  </section>`;
}

function wcStreamDefaults() {
  return { enabled: false, tomatoes: true, chatFilter: true, background: 'none', reminder: true, title: '', category: 'game', countdown: 3, showChat: true, showViewers: true, alerts: true, hidePersonal: false, muteSounds: false, watermark: true, tomatoLimit: 0 };
}
function wcGameDefaults() {
  return { enabled: false, autostatus: true, autoreply: false, autoreplyText: 'Сейчас в игре, отвечу позже', reminder: true, dnd: false, startMuted: false, hotkeys: true, overlay: true, compactScene: false, showTimer: true, showActivity: true, showWidgets: true, accent: 'indigo', favoriteGame: '' };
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
    wcToggleRow('Статус «играет в …»', 'Показывать в профиле, во что играешь', 'data-game', 'autostatus', g.autostatus) +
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
  else if (sec === 'security') content = settingsSecurityHtml();
  else if (sec === 'promo') content = settingsPromoHtml();
  else if (sec === 'library') content = settingsMusicHtml();
  else if (sec === 'extensions') content = (typeof vrpSettingsHtml === 'function' ? vrpSettingsHtml() : '');
  else if (sec === 'apps') content = window.__vxApps?.settingsHtml('apps') || '';
  else if (sec === 'dev') content = window.__vxApps?.settingsHtml('dev') || '';
  else if (sec === 'bots') content = settingsBotsHtml();
  else if (sec === 'data') content = settingsDataHtml();
  else if (sec === 'whatsnew') content = settingsWhatsNewHtml();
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
          ${SETTINGS_SECTIONS.filter((s) => s.id !== 'extensions' || typeof vrpSettingsHtml === 'function').map((s) => `<button class="settings-menu-item${s.id === sec ? ' active' : ''}" data-settings-section="${s.id}" type="button"><span class="settings-menu-ico">${ic(s.icon, 17)}</span><span>${s.label}</span></button>`).join('')}
        </nav>
        <button class="settings-menu-item danger settings-logout" id="settingsLogoutBtn" type="button"><span class="settings-menu-ico">${ic('leave', 17)}</span><span>Выйти из аккаунта</span></button>
        <div class="settings-nav-foot">Voxly Web · 2026</div>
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
      if (settingsState.section === 'security') void loadSecuritySettings();
      window.__vxApps?.onSection(settingsState.section);
    }),
  );
  $('#settingsLogoutBtn', host)?.addEventListener('click', () => {
    closeSettings();
    void doLogout();
  });
  if (settingsState.section === 'security') bindSecuritySection(host);
  if (settingsState.section === 'bots') bindBotsSection(host);
  host.querySelector('[data-settings-myprofile]')?.addEventListener('click', () => {
    closeSettings();
    void openProfileModal(state.session.user.id);
  });
  $('#setOpenMyProfile', host)?.addEventListener('click', () => {
    closeSettings();
    void openProfileModal(state.session.user.id);
  });
  $('#setOpenWrapped', host)?.addEventListener('click', () => {
    closeSettings();
    void openWrappedModal();
  });
  if (settingsState.section === 'promo') {
    loadPromoHistory();
    $('#promoActivateBtn', host)?.addEventListener('click', () => void activatePromoWeb());
    $('#promoCodeInput', host)?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); void activatePromoWeb(); } });
  }
  const musicInput = $('#musicInput', host);
  if (musicInput && !musicInput.dataset.bound) { musicInput.dataset.bound = '1'; musicSettingsInit(host); }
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
    const link = 'https://voxly.qurty.ru/user/@' + (state.profile?.handle || '');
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
  window.addEventListener('beforeunload', () => { if (typeof vcUnloadLeave === 'function') vcUnloadLeave(); });
  window.addEventListener('pagehide', () => { if (typeof vcUnloadLeave === 'function') vcUnloadLeave(); });
}

/* ================= Голосовые комнаты серверов: WebRTC mesh (веб + десктоп) ================= */
const vc = { active: false, channel: null, room: '', myId: '', local: null, camStream: null, shareStream: null, peers: new Map(), earlyIce: new Map(), seq: 0, poll: null, pollBusy: false, muted: false, camOn: false, sharing: false, levelTimer: null, speaking: [], peerMuted: new Map(), lastJoin: null };

function vcMod() { return document.getElementById('vcRoom'); }

function vcEnsureOverlay() {
  let el = vcMod();
  if (el) return el;
  el = document.createElement('div');
  el.id = 'vcRoom';
  el.className = 'vc-room';
  el.innerHTML = `
    <div class="vc-head">
      <div class="vc-head-ico">${ic('volume', 18)}</div>
      <div class="vc-head-meta">
        <div class="vc-title" id="vcTitle">Голосовая ветка</div>
        <div class="vc-status" id="vcStatus">Подключение…</div>
      </div>
      <button class="vc-head-btn" id="vcSettingsBtn" type="button" title="Устройства и настройки">${ic('settings', 16)}</button>
      <button class="vc-leave" id="vcLeave" type="button" title="Отключиться">${ic('leave', 15)} <span>Выйти</span></button>
    </div>
    <div class="vc-settings" id="vcSettings" hidden>
      <label class="vc-set-row"><span>Микрофон</span><select id="vcMicSel"></select></label>
      <label class="vc-set-row"><span>Динамики</span><select id="vcSpkSel"></select></label>
      <label class="vc-set-row"><span>Камера</span><select id="vcCamSel"></select></label>
      <label class="vc-set-row vc-set-check"><input type="checkbox" id="vcPttChk" /><span>Режим рации (push-to-talk)</span></label>
      <label class="vc-set-row"><span>Клавиша рации</span><select id="vcPttKey"><option value="Space">Пробел</option><option value="KeyV">V</option><option value="KeyB">B</option><option value="AltLeft">Alt (левый)</option></select></label>
      <div class="vc-set-note">Mute глобально — Ctrl+Shift+M, запись — Ctrl+Shift+R</div>
    </div>
    <div class="vc-live" id="vcLive"></div>
    <div class="vc-screens" id="vcScreens"></div>
    <div class="vc-camera" id="vcCamera"><video id="vcLocalCam" autoplay playsinline muted></video></div>
    <div class="vc-controls">
      <button class="vc-ctl" id="vcMute" type="button" title="Микрофон">${ic('mic', 17)} <span>Микрофон</span></button>
      <button class="vc-ctl" id="vcCam" type="button" title="Камера">${ic('video', 17)} <span>Камера</span></button>
      <button class="vc-ctl" id="vcScreen" type="button" title="Демонстрация экрана">${ic('monitor', 17)} <span>Экран</span></button>
      <button class="vc-ctl vc-rec" id="vcRec" type="button" title="Записать разговор в файл">${ic('record', 17)} <span>Записать</span></button>
      <button class="vc-ctl" id="vcTrans" type="button" title="Расшифровать последнюю запись в текст" hidden>${ic('scroll', 17)} <span>В текст</span></button>
    </div>
    <div class="vc-rec-bar" id="vcRecBar" hidden></div>`;
  document.body.appendChild(el);
  el.querySelector('#vcLeave').addEventListener('click', () => void vcLeaveRoom());
  el.querySelector('#vcMute').addEventListener('click', () => vcToggleMute());
  el.querySelector('#vcCam').addEventListener('click', () => void vcToggleCam());
  el.querySelector('#vcScreen').addEventListener('click', () => void vcToggleScreen());
  el.querySelector('#vcSettingsBtn').addEventListener('click', () => vcToggleSettings());
  el.querySelector('#vcRec').addEventListener('click', () => void vcToggleRecord());
  el.querySelector('#vcTrans').addEventListener('click', () => void vcTranscribeLast());
  el.querySelector('#vcMicSel').addEventListener('change', (e) => void vcChangeDevice('mic', e.target.value));
  el.querySelector('#vcSpkSel').addEventListener('change', (e) => { vcSavePrefs({ spkId: e.target.value }); vcApplySpeaker(); });
  el.querySelector('#vcCamSel').addEventListener('change', (e) => void vcChangeDevice('cam', e.target.value));
  el.querySelector('#vcPttChk').addEventListener('change', (e) => { vcSavePrefs({ ptt: !!e.target.checked }); vcApplyMic(); vcUpdateButtons(); });
  el.querySelector('#vcPttKey').addEventListener('change', (e) => vcSavePrefs({ pttKey: e.target.value }));
  el.querySelector('#vcLive').addEventListener('input', (e) => {
    const r = e.target && e.target.closest ? e.target.closest('[data-vc-vol]') : null;
    if (!r) return;
    const pid = r.getAttribute('data-vc-vol');
    const vols = vcVols();
    vols[pid] = Number(r.value) / 100;
    try { localStorage.setItem('voxly_vc_vols', JSON.stringify(vols)); } catch (err) { /* ignore */ }
    vcApplyVolumes();
  });
  return el;
}

function vcPersonLabel(id) {
  for (const c of state.serverChannels || []) {
    const ppl = Array.isArray(c.voice_people) ? c.voice_people : [];
    const m = ppl.find((p) => p.profile_id === id);
    if (m) return m;
  }
  const mem = (state.serverMembers || []).find((x) => x.profile_id === id);
  if (mem) return mem;
  return { profile_id: id, name: 'Участник', initials: '?' };
}

function vcRenderLive() {
  const box = document.getElementById('vcLive');
  if (!box) return;
  const ch = state.serverChannels.find((c) => c && c.id === (vc.channel && vc.channel.id)) || vc.channel;
  const people = (ch && Array.isArray(ch.voice_people) ? ch.voice_people : []).map((p) => ({ ...p }));
  const meId = vc.myId || (state.session && state.session.user && state.session.user.id) || '';
  const seen = new Set(people.map((p) => p.profile_id));
  for (const pid of vc.peers.keys()) {
    if (!seen.has(pid)) { people.push(vcPersonLabel(pid)); seen.add(pid); }
  }
  if (vc.active && !seen.has(meId)) people.unshift({ ...vcPersonLabel(meId), profile_id: meId, name: (state.profile && state.profile.name) || vcPersonLabel(meId).name || 'Ты' });
  const speaking = new Set(vc.speaking || []);
  box.innerHTML = people
    .map((p) => {
      const id = p.profile_id;
      const isMe = id === meId;
      const muted = isMe ? vc.muted : vc.peerMuted.get(id) === true;
      const sp = speaking.has(id) && !muted;
      const vv = vcVols()[id];
      const vol = Math.round((vv != null ? Number(vv) : 1) * 100);
      return `<div class="vc-person${sp ? ' speaking' : ''}${muted ? ' muted' : ''}${isMe ? ' me' : ''}" data-vc-peer="${esc(id)}">
        <span class="vc-ava">${avatarHtml(p, 42)}${sp ? '<span class="vc-wave"><i></i><i></i><i></i></span>' : ''}</span>
        <span class="vc-name">${esc(p.name || 'Участник')}${isMe ? ' <em>ты</em>' : ''}</span>
        <span class="vc-flag">${muted ? ic('micOff', 14) : ic('mic', 14)}</span>
        ${isMe ? '' : `<input class="vc-vol" type="range" min="0" max="150" step="5" value="${vol}" data-vc-vol="${esc(id)}" title="Громкость участника" />`}
      </div>`;
    })
    .join('');
}

function vcSetStatus(txt) {
  const el = document.getElementById('vcStatus');
  if (el) el.textContent = txt;
}

function vcUpdateButtons() {
  const m = document.getElementById('vcMute');
  const c = document.getElementById('vcCam');
  const s = document.getElementById('vcScreen');
  if (m) { m.classList.toggle('off', vc.muted); m.innerHTML = `${ic(vc.muted ? 'micOff' : 'mic', 17)} <span>${vc.muted ? 'Вкл. микрофон' : 'Выкл. микрофон'}</span>`; }
  if (c) { c.classList.toggle('on', vc.camOn); c.innerHTML = `${ic('video', 17)} <span>${vc.camOn ? 'Выкл. камеру' : 'Камера'}</span>`; }
  if (s) { s.classList.toggle('on', vc.sharing); s.innerHTML = `${ic('monitor', 17)} <span>${vc.sharing ? 'Стоп экран' : 'Экран'}</span>`; }
}

async function vcSignalSend(to, kind, payload) {
  if (!vc.room) return;
  try {
    await sb.rpc('call_signal_send', { p_room: vc.room, p_to: to || null, p_kind: kind, p_payload: payload || {} });
  } catch { /* сеть */ }
}

async function vcJoin(channel) {
  if (vc.active && vc.channel && vc.channel.id === channel.id) return;
  if (vc.active) await vcLeaveRoom(true);
  const uid = state.session && state.session.user && state.session.user.id;
  if (!uid) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    toast('Микрофон недоступен: нужна десктопная версия или HTTPS', 'error');
    return;
  }
  vc.lastJoin = channel.id;
  vc.active = true;
  vc.channel = channel;
  vc.room = 'srv:' + channel.id;
  vc.myId = uid;
  vc.seq = 0;
  vc.peers = new Map();
  vc.earlyIce = new Map();
  vc.peerMuted = new Map();
  vc.muted = false;
  vc.camOn = false;
  vc.sharing = false;
  vc.speaking = [];
  const ov = vcEnsureOverlay();
  const t = document.getElementById('vcTitle');
  if (t) t.textContent = '#' + (channel.name || 'голосовая');
  vcSetStatus('Подключаемся…');
  vcUpdateButtons();
  try {
    const { data, error } = await sb.rpc('join_server_voice', { p_channel: channel.id });
    if (error) throw error;
    if (data && data.max && Number(data.count) > Number(data.max)) throw new Error('Голосовая комната заполнена');
  } catch (e) {
    toast(e?.message || 'Не удалось зайти в голосовую', 'error');
    vc.active = false; vc.channel = null; vc.room = '';
    ov.classList.remove('show');
    return;
  }
  try {
    const vpref = vcPrefs();
    const acons = vpref.micId ? { deviceId: { exact: vpref.micId }, echoCancellation: true, noiseSuppression: true, autoGainControl: true } : { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    vc.local = await navigator.mediaDevices.getUserMedia({ audio: acons, video: false });
  } catch (e) {
    try {
      vc.local = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch (e2) {
      toast('Нет доступа к микрофону', 'error');
      try { await sb.rpc('leave_server_voice', { p_channel: channel.id }); } catch { /* ignore */ }
      vc.active = false; vc.channel = null; vc.room = '';
      ov.classList.remove('show');
      return;
    }
  }
  cvEnsure();
  ov.classList.add('show');
  vcUpdateButtons();
  vcRenderLive();
  vcSetStatus('В эфире · ждём других участников');
  try { await sb.rpc('call_join', { p_room: vc.room, p_kind: 'server', p_chat: null, p_channel: channel.id, p_host: false }); } catch { /* ignore */ }
  try { await sb.rpc('call_set_state', { p_room: vc.room, p_muted: false, p_camera: false, p_screen: false }); } catch { /* ignore */ }
  vcStartPolling();
  vcStartLevels();
  await vcSignalSend(null, 'join', { from: uid });
  if (typeof vcSyncChannels === 'function') void vcSyncChannels(true);
  else vcRefreshChannelsSoon();
}

function vcRefreshChannelsSoon() {
  const srv = state.server;
  if (!srv) return;
  setTimeout(async () => {
    try {
      const chs = await fetchServerChannels(srv.id);
      state.serverChannels = chs;
      if (vc.channel) { const cur = chs.find((c) => c.id === vc.channel.id); if (cur) vc.channel = cur; }
      if (state.serverChannel) {
        if (state.serverChannel.id === (vc.channel && vc.channel.id)) {
          const cur = chs.find((c) => c.id === state.serverChannel.id);
          if (cur) state.serverChannel = cur;
        }
        renderServerChannelsList();
        if (state.serverChannel.kind === 'voice' && state.serverChannel.id === (vc.channel && vc.channel.id)) {
          const box = document.getElementById('messagesList');
          if (box) { box.innerHTML = voiceChannelHtml(state.serverChannel); }
        }
      }
      vcRenderLive();
    } catch { /* ignore */ }
  }, 500);
}

function vcStartPolling() {
  if (vc.poll) clearInterval(vc.poll);
  vc.poll = setInterval(() => {
    if (vc.pollBusy || !vc.active) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    vc.pollBusy = true;
    void vcPoll();
  }, 500);
}

async function vcPoll() {
  if (!vc.room || !vc.active) { vc.pollBusy = false; return; }
  let rows = [];
  try {
    const { data, error } = await sb.rpc('call_signals_since', { p_room: vc.room, p_after: vc.seq });
    if (error) throw error;
    rows = Array.isArray(data) ? data : [];
  } catch { vc.pollBusy = false; return; }
  for (const r of rows) {
    const id = Number(r.id);
    if (id > vc.seq) vc.seq = id;
    const msg = Object.assign({}, r.payload || {}, { kind: r.kind, from: String(r.from || ''), to: r.to || undefined });
    if (msg.from === vc.myId) continue;
    try { await vcHandle(msg); } catch { /* ignore */ }
  }
  vc.pollBusy = false;
}

function vcEnsurePeer(peerId) {
  const existing = vc.peers.get(peerId);
  if (existing) return existing;
  const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] });
  const peer = { pc, remoteTrack: null, screenStream: null, muted: false, pendingIce: vc.earlyIce.get(peerId) || [], hasRemote: false, offerSent: false };
  vc.earlyIce.delete(peerId);
  if (vc.local) { try { vc.local.getTracks().forEach((t) => pc.addTrack(t, vc.local)); } catch { /* ignore */ } }
  pc.onicecandidate = (ev) => {
    if (!ev.candidate) return;
    void vcSignalSend(peerId, 'ice', { from: vc.myId, candidate: ev.candidate.candidate, sdpMid: ev.candidate.sdpMid, sdpMLineIndex: ev.candidate.sdpMLineIndex });
  };
  pc.ontrack = (ev) => {
    const track = ev.track;
    if (!track) return;
    if (track.kind === 'audio') {
      peer.remoteTrack = track;
      track.enabled = !peer.muted;
      cvEnsure();
      cvPatch();
    } else if (track.kind === 'video') {
      peer.screenStream = ev.streams && ev.streams[0] ? ev.streams[0] : new MediaStream([track]);
      vcRenderScreens();
      track.onended = () => { peer.screenStream = null; vcRenderScreens(); };
    }
  };
  pc.onconnectionstatechange = () => {
    const st = pc.connectionState || pc.iceConnectionState;
    if (st === 'failed' || st === 'closed') vcClosePeer(peerId);
  };
  vc.peers.set(peerId, peer);
  vcRenderLive();
  return peer;
}

function vcClosePeer(peerId) {
  const peer = vc.peers.get(peerId);
  if (!peer) return;
  vc.peers.delete(peerId);
  try {
    peer.pc.onicecandidate = null; peer.pc.ontrack = null; peer.pc.onconnectionstatechange = null;
    peer.pc.close();
  } catch { /* ignore */ }
  cvPatch();
  vcRenderLive();
  vcRenderScreens();
}

async function vcInitiateOffer(peerId) {
  if (!vc.active) return;
  if (vc.peers.has(peerId)) return;
  try {
    const peer = vcEnsurePeer(peerId);
    if (peer.offerSent) return;
    peer.offerSent = true;
    const offer = await peer.pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: true });
    await peer.pc.setLocalDescription(offer);
    await vcSignalSend(peerId, 'offer', { from: vc.myId, sdp: offer.sdp });
  } catch { /* ignore */ }
}

async function vcHandle(msg) {
  if (!msg || msg.kind === 'tomato') return;
  if (msg.to && msg.to !== vc.myId) return;
  if (msg.kind === 'join') {
    await vcSignalSend(msg.from, 'hello', { from: vc.myId, to: msg.from });
    if (vc.myId < msg.from) await vcInitiateOffer(msg.from);
    return;
  }
  if (msg.kind === 'hello') {
    if (vc.myId < msg.from) await vcInitiateOffer(msg.from);
    return;
  }
  if (msg.kind === 'leave') { vcClosePeer(msg.from); return; }
  if (msg.kind === 'mute') {
    const peer = vc.peers.get(msg.from);
    if (peer) { peer.muted = !!msg.muted; try { if (peer.remoteTrack) peer.remoteTrack.enabled = !msg.muted; } catch { /* ignore */ } }
    vc.peerMuted.set(msg.from, !!msg.muted);
    vcRenderLive();
    return;
  }
  if (msg.kind === 'offer') {
    const peer = vcEnsurePeer(msg.from);
    try {
      await peer.pc.setRemoteDescription({ type: 'offer', sdp: msg.sdp });
      peer.hasRemote = true;
      const answer = await peer.pc.createAnswer();
      await peer.pc.setLocalDescription(answer);
      await vcSignalSend(msg.from, 'answer', { from: vc.myId, sdp: answer.sdp });
      await vcFlushIce(peer);
    } catch { /* ignore */ }
    return;
  }
  if (msg.kind === 'answer') {
    const peer = vc.peers.get(msg.from);
    if (!peer) return;
    try { await peer.pc.setRemoteDescription({ type: 'answer', sdp: msg.sdp }); peer.hasRemote = true; await vcFlushIce(peer); } catch { /* ignore */ }
    return;
  }
  if (msg.kind === 'ice') {
    const cand = { candidate: msg.candidate, sdpMid: msg.sdpMid ?? null, sdpMLineIndex: msg.sdpMLineIndex ?? null };
    const peer = vc.peers.get(msg.from);
    if (!peer || !peer.hasRemote) {
      const list = vc.earlyIce.get(msg.from) || [];
      list.push(cand);
      vc.earlyIce.set(msg.from, list);
      return;
    }
    try { await peer.pc.addIceCandidate(cand); } catch { /* ignore */ }
  }
}

async function vcFlushIce(peer) {
  if (!peer || !peer.hasRemote) return;
  const list = peer.pendingIce.splice(0);
  for (const c of list) { try { await peer.pc.addIceCandidate(c); } catch { /* ignore */ } }
}

/* Микширование: удалённые аудиопотоки сводим в один <audio>, иначе WebAudio/Chrome глушит часть потоков */
const cv = { ctx: null, dst: null, audio: null, nodes: new Map() };

function cvEnsure() {
  if (!cv.audio) {
    cv.audio = document.createElement('audio');
    cv.audio.autoplay = true;
    cv.audio.style.display = 'none';
    document.body.appendChild(cv.audio);
    try { vcApplySpeaker(); } catch { /* ignore */ }
  }
  if (!cv.ctx) {
    try {
      cv.ctx = new (window.AudioContext || window.webkitAudioContext)();
      cv.dst = cv.ctx.createMediaStreamDestination();
      cv.recDst = cv.ctx.createMediaStreamDestination();
      cv.audio.srcObject = cv.dst.stream;
      void cv.audio.play().catch(() => {});
    } catch { cv.ctx = null; }
  }
  if (cv.ctx && cv.ctx.state === 'suspended') void cv.ctx.resume().catch(() => {});
}

function cvPatch() {
  cvEnsure();
  if (!cv.ctx || !cv.dst) return;
  try {
    const vols = vcVols();
    for (const [pid, node] of [...cv.nodes]) {
      const peer = vc.peers.get(pid);
      if (!peer || peer.remoteTrack !== node.track) {
        try { node.src.disconnect(); node.gain.disconnect(); } catch { /* ignore */ }
        cv.nodes.delete(pid);
      }
    }
    for (const [pid, peer] of vc.peers) {
      if (!peer.remoteTrack || cv.nodes.has(pid)) continue;
      const src = cv.ctx.createMediaStreamSource(new MediaStream([peer.remoteTrack]));
      const gain = cv.ctx.createGain();
      gain.gain.value = vols[pid] != null ? Number(vols[pid]) : 1;
      src.connect(gain);
      gain.connect(cv.dst);
      if (cv.recDst) gain.connect(cv.recDst);
      cv.nodes.set(pid, { src, gain, track: peer.remoteTrack });
    }
    // свой микрофон — только в дорожку записи
    const localTrack = vc.local ? vc.local.getAudioTracks()[0] : null;
    if (cv.localNode && cv.localNode.track !== localTrack) {
      try { cv.localNode.src.disconnect(); } catch { /* ignore */ }
      cv.localNode = null;
    }
    if (localTrack && !cv.localNode && cv.recDst) {
      const lsrc = cv.ctx.createMediaStreamSource(new MediaStream([localTrack]));
      lsrc.connect(cv.recDst);
      cv.localNode = { src: lsrc, track: localTrack };
    }
  } catch { /* ignore */ }
}

function cvReset() {
  for (const node of cv.nodes.values()) { try { node.src.disconnect(); node.gain.disconnect(); } catch { /* ignore */ } }
  cv.nodes.clear();
  if (cv.localNode) { try { cv.localNode.src.disconnect(); } catch { /* ignore */ } cv.localNode = null; }
  cv.recDst = null;
  if (cv.audio) { try { cv.audio.srcObject = null; cv.audio.remove(); } catch { /* ignore */ } cv.audio = null; }
  try { if (cv.ctx) void cv.ctx.close().catch(() => {}); } catch { /* ignore */ }
  cv.ctx = null; cv.dst = null;
}

function vcStartLevels() {
  if (vc.levelTimer) clearInterval(vc.levelTimer);
  vc.levelTimer = setInterval(async () => {
    if (!vc.active) return;
    try {
      cvEnsure();
      if (!cv.ctx) return;
      const live = [];
      const check = (id, track) => {
        if (!track || track.readyState === 'ended') return;
        try {
          const src = cv.ctx.createMediaStreamSource(new MediaStream([track]));
          const an = cv.ctx.createAnalyser();
          an.fftSize = 256;
          src.connect(an);
          const buf = new Uint8Array(an.frequencyBinCount);
          an.getByteFrequencyData(buf);
          let sum = 0;
          for (const v of buf) sum += v;
          try { src.disconnect(); } catch { /* ignore */ }
          if (sum / buf.length > 20) live.push(id);
        } catch { /* ignore */ }
      };
      if (vc.local && !vc.muted) check(vc.myId, vc.local.getAudioTracks()[0]);
      for (const [pid, peer] of vc.peers) if (peer.remoteTrack && !peer.muted) check(pid, peer.remoteTrack);
      const changed = live.length !== vc.speaking.length || live.some((x) => !vc.speaking.includes(x));
      if (changed) { vc.speaking = live; vcRenderLive(); }
    } catch { /* ignore */ }
  }, 700);
}

function vcToggleMute() {
  if (!vc.active) return;
  vc.muted = !vc.muted;
  vcApplyMic();
  void vcSignalSend(null, 'mute', { from: vc.myId, muted: vc.muted });
  try { void sb.rpc('call_set_state', { p_room: vc.room, p_muted: vc.muted }); } catch { /* ignore */ }
  try { void sb.rpc('server_voice_set_state', { p_channel: vc.channel.id, p_muted: vc.muted }); } catch { /* ignore */ }
  vcUpdateButtons();
  vcRenderLive();
}

async function vcReoffer(pid) {
  const peer = vc.peers.get(pid);
  if (!peer) return;
  try {
    peer.offerSent = true;
    const offer = await peer.pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: true });
    await peer.pc.setLocalDescription(offer);
    await vcSignalSend(pid, 'offer', { from: vc.myId, sdp: offer.sdp });
  } catch { /* ignore */ }
}

async function vcToggleCam() {
  if (!vc.active) return;
  const label = document.getElementById('vcLocalCam');
  const camBox = document.getElementById('vcCamera');
  if (vc.camOn) {
    vc.camOn = false;
    if (vc.camStream) { vc.camStream.getTracks().forEach((t) => t.stop()); vc.camStream = null; }
    if (label) label.srcObject = null;
    if (camBox) camBox.classList.remove('show');
    for (const pid of vc.peers.keys()) {
      const peer = vc.peers.get(pid);
      if (!peer) continue;
      try { peer.pc.getSenders().forEach((s) => { if (s.track && s.track.kind === 'video') peer.pc.removeTrack(s); }); } catch { /* ignore */ }
      await vcReoffer(pid);
    }
    try { void sb.rpc('server_voice_set_state', { p_channel: vc.channel.id, p_camera: false }); } catch { /* ignore */ }
    vcUpdateButtons();
    return;
  }
  try {
    const vpCam = vcPrefs();
    const vcons = { width: 640, height: 360 };
    if (vpCam.camId) vcons.deviceId = { exact: vpCam.camId };
    vc.camStream = await navigator.mediaDevices.getUserMedia({ video: vcons, audio: false });
    vc.camOn = true;
    if (label) { label.srcObject = vc.camStream; void label.play().catch(() => {}); }
    if (camBox) camBox.classList.add('show');
    const camTrack = vc.camStream.getVideoTracks()[0];
    for (const pid of vc.peers.keys()) {
      const peer = vc.peers.get(pid);
      if (!peer) continue;
      try { if (camTrack) peer.pc.addTrack(camTrack, vc.camStream); } catch { /* ignore */ }
      await vcReoffer(pid);
    }
    try { void sb.rpc('server_voice_set_state', { p_channel: vc.channel.id, p_camera: true }); } catch { /* ignore */ }
  } catch {
    toast('Камера недоступна', 'error');
  }
  vcUpdateButtons();
}

function vcRenderScreens() {
  const box = document.getElementById('vcScreens');
  if (!box) return;
  const items = [];
  for (const [pid, peer] of vc.peers) {
    if (peer.screenStream) items.push({ id: pid, label: (vcPersonLabel(pid).name || 'Участник') + ' — экран', stream: peer.screenStream, local: false });
  }
  if (vc.shareStream) items.push({ id: 'me', label: 'Твой экран — видят все', stream: vc.shareStream, local: true });
  if (!items.length) { box.innerHTML = ''; box.classList.remove('show'); return; }
  box.innerHTML = items
    .map((it) => `<div class="vc-screen${it.local ? ' local' : ''}" data-screen-peer="${esc(it.id)}"><video autoplay playsinline muted></video><span class="vc-screen-lbl">${ic('monitor', 12)} ${esc(it.label)}</span></div>`)
    .join('');
  box.classList.add('show');
  box.querySelectorAll('.vc-screen').forEach((el) => {
    const v = el.querySelector('video');
    const it = items.find((x) => x.id === el.getAttribute('data-screen-peer'));
    if (v && it) { v.srcObject = it.stream; void v.play().catch(() => {}); }
  });
}

async function vcToggleScreen() {
  if (!vc.active) return;
  if (vc.sharing) {
    vc.sharing = false;
    if (vc.shareStream) { vc.shareStream.getTracks().forEach((t) => t.stop()); vc.shareStream = null; }
    for (const pid of vc.peers.keys()) {
      const peer = vc.peers.get(pid);
      if (!peer) continue;
      try { peer.pc.getSenders().forEach((s) => { if (s.track && s.track.kind === 'video') peer.pc.removeTrack(s); }); } catch { /* ignore */ }
      if (vc.camOn && vc.camStream && vc.camStream.getVideoTracks()[0]) { try { peer.pc.addTrack(vc.camStream.getVideoTracks()[0], vc.camStream); } catch { /* ignore */ } }
      await vcReoffer(pid);
    }
    try { void sb.rpc('server_voice_set_state', { p_channel: vc.channel.id, p_screen: false }); } catch { /* ignore */ }
    vcRenderScreens();
    vcUpdateButtons();
    return;
  }
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { toast('Захват экрана недоступен', 'error'); return; }
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 30, max: 60 } }, audio: false });
    vc.shareStream = stream;
    vc.sharing = true;
    const track = stream.getVideoTracks()[0];
    track.onended = () => { if (vc.sharing) void vcToggleScreen(); };
    for (const pid of vc.peers.keys()) {
      const peer = vc.peers.get(pid);
      if (!peer) continue;
      try { peer.pc.addTrack(track, stream); } catch { /* ignore */ }
      await vcReoffer(pid);
    }
    try { void sb.rpc('server_voice_set_state', { p_channel: vc.channel.id, p_screen: true }); } catch { /* ignore */ }
    vcRenderScreens();
    vcUpdateButtons();
    toast('Экран транслируется в комнате');
  } catch { toast('Запуск экрана отменён', 'error'); }
}

async function vcLeaveRoom(silent) {
  if (!vc.active) return;
  const room = vc.room;
  const ch = vc.channel;
  const myId = vc.myId;
  vc.active = false;
  if (typeof vcStopRecording === 'function') vcStopRecording(true);
  if (vc.poll) { clearInterval(vc.poll); vc.poll = null; }
  if (vc.levelTimer) { clearInterval(vc.levelTimer); vc.levelTimer = null; }
  try { await vcSignalSend(null, 'leave', { from: myId }); } catch { /* ignore */ }
  for (const pid of [...vc.peers.keys()]) vcClosePeer(pid);
  try { if (vc.local) vc.local.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
  try { if (vc.camStream) vc.camStream.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
  try { if (vc.shareStream) vc.shareStream.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
  cvReset();
  vc.local = null; vc.camStream = null; vc.shareStream = null; vc.camOn = false; vc.sharing = false; vc.muted = false; vc.speaking = [];
  vc.channel = null; vc.room = '';
  const el = vcMod(); if (el) el.classList.remove('show');
  try { await sb.rpc('call_leave', { p_room: room }); } catch { /* ignore */ }
  let leftOk = false;
  for (let attempt = 0; attempt < 2 && !leftOk; attempt += 1) {
    try {
      const lr = await sb.rpc('leave_server_voice', { p_channel: ch.id });
      leftOk = !(lr && lr.error);
    } catch { leftOk = false; }
  }
  if (!silent) toast(leftOk ? 'Ты вышел из голосовой' : 'Не удалось снять присутствие в голосовой — попробуй ещё раз', leftOk ? 'info' : 'error');
  if (typeof vcSyncChannels === 'function') await vcSyncChannels(true);
}

function vcInRoom(channelId) { return vc.active && vc.channel && vc.channel.id === channelId; }

/* ---- Голосовая: запись, расшифровка, громкость участников, устройства, push-to-talk ---- */
let vcSyncTimer = null;
function vcChannelsSig() {
  try {
    return JSON.stringify((state.serverChannels || []).map((c) => [c.id, c.name, c.kind, c.voice_count || 0, (Array.isArray(c.voice_people) ? c.voice_people : []).map((p) => p.profile_id).join(',')]));
  } catch { return ''; }
}
async function vcSyncChannels(force) {
  try {
    if (!state.server) return;
    const before = vcChannelsSig();
    const chs = await fetchServerChannels(state.server.id);
    state.serverChannels = chs;
    if (state.serverChannel) {
      const cur = chs.find((c) => c.id === state.serverChannel.id);
      if (cur) state.serverChannel = cur;
    }
    const after = vcChannelsSig();
    const changed = !!force || before !== after;
    if (changed && state.sidebarTab === 'servers' && state.server) renderServerChannelsList();
    if (changed && state.server && state.serverChannel && state.serverChannel.kind === 'voice') renderServerPane();
    if (vc.active) vcRenderLive();
  } catch { /* ignore */ }
}
async function vcLeaveStale(channelId) {
  try { await sb.rpc('leave_server_voice', { p_channel: channelId }); } catch { /* ignore */ }
  try { await sb.rpc('call_leave', { p_room: 'srv:' + channelId }); } catch { /* ignore */ }
  toast('Ты вышел из голосовой');
  await vcSyncChannels(true);
}
function vcStartPresencePoll() {
  if (vcSyncTimer) clearInterval(vcSyncTimer);
  vcSyncTimer = setInterval(() => {
    if (document.hidden) return;
    if (state.server && state.serverChannel && state.serverChannel.kind === 'voice') void vcSyncChannels();
    else { clearInterval(vcSyncTimer); vcSyncTimer = null; }
  }, 3000);
}
function vcStopPresencePoll() {
  if (vcSyncTimer) { clearInterval(vcSyncTimer); vcSyncTimer = null; }
}
function vcUnloadLeave() {
  try {
    if (typeof vc === 'undefined' || !vc.active || !vc.room) return;
    const token = state.session && state.session.access_token ? state.session.access_token : '';
    if (!token) return;
    const hdr = { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + token };
    const apiBase = typeof supabaseUrl === 'function' ? supabaseUrl() : SUPABASE_URL;
    void fetch(apiBase + '/rest/v1/rpc/call_leave', { method: 'POST', headers: hdr, body: JSON.stringify({ p_room: vc.room }), keepalive: true }).catch(() => {});
    if (vc.channel) void fetch(apiBase + '/rest/v1/rpc/leave_server_voice', { method: 'POST', headers: hdr, body: JSON.stringify({ p_channel: vc.channel.id }), keepalive: true }).catch(() => {});
  } catch { /* ignore */ }
}

function vcPrefs() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem('voxly_vc_prefs') || '{}') || {}; } catch { p = {}; }
  return { micId: p.micId || '', spkId: p.spkId || '', camId: p.camId || '', ptt: !!p.ptt, pttKey: p.pttKey || 'Space' };
}
function vcSavePrefs(patch) {
  const next = Object.assign(vcPrefs(), patch || {});
  try { localStorage.setItem('voxly_vc_prefs', JSON.stringify(next)); } catch { /* ignore */ }
  return next;
}
function vcVols() {
  try {
    const v = JSON.parse(localStorage.getItem('voxly_vc_vols') || '{}');
    return v && typeof v === 'object' ? v : {};
  } catch { return {}; }
}
function vcApplyVolumes() {
  try {
    const vols = vcVols();
    for (const [pid, node] of cv.nodes) {
      if (!node.gain) continue;
      const v = vols[pid] != null ? Number(vols[pid]) : 1;
      node.gain.gain.value = Number.isFinite(v) ? v : 1;
    }
  } catch { /* ignore */ }
}
function vcApplyMic() {
  if (!vc.local) return;
  const p = vcPrefs();
  const on = !vc.muted && (!p.ptt || !!vc.pttHeld);
  try { vc.local.getAudioTracks().forEach((t) => { t.enabled = on; }); } catch { /* ignore */ }
}
function vcApplySpeaker() {
  if (!cv.audio) return;
  const p = vcPrefs();
  try { if (cv.audio.setSinkId) void cv.audio.setSinkId(p.spkId || 'default').catch(() => {}); } catch { /* ignore */ }
}
function vcToggleSettings() {
  const box = document.getElementById('vcSettings');
  if (!box) return;
  box.hidden = !box.hidden;
  if (!box.hidden) vcFillDevices();
  const b = document.getElementById('vcSettingsBtn');
  if (b) b.classList.toggle('on', !box.hidden);
}
async function vcFillDevices() {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    const list = await navigator.mediaDevices.enumerateDevices();
    const p = vcPrefs();
    const fill = (id, kind, cur, noneLabel) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const opts = ['<option value="">' + noneLabel + '</option>'].concat(list.filter((d) => d.kind === kind).map((d, i) => '<option value="' + d.deviceId + '">' + (d.label || (kind === 'audioinput' ? 'Микрофон ' : kind === 'audiooutput' ? 'Динамики ' : 'Камера ') + (i + 1)) + '</option>'));
      sel.innerHTML = opts.join('');
      sel.value = cur || '';
      if (sel.selectedIndex < 0) sel.selectedIndex = 0;
    };
    fill('vcMicSel', 'audioinput', p.micId, 'По умолчанию');
    fill('vcSpkSel', 'audiooutput', p.spkId, 'По умолчанию');
    fill('vcCamSel', 'videoinput', p.camId, 'По умолчанию');
    const chk = document.getElementById('vcPttChk');
    if (chk) chk.checked = p.ptt;
    const keySel = document.getElementById('vcPttKey');
    if (keySel) keySel.value = p.pttKey;
  } catch { /* ignore */ }
}
async function vcChangeDevice(kind, deviceId) {
  if (kind === 'cam') {
    vcSavePrefs({ camId: deviceId || '' });
    if (vc.camOn) { await vcToggleCam(); await vcToggleCam(); }
    return;
  }
  vcSavePrefs({ micId: deviceId || '' });
  if (!vc.active || !vc.local) return;
  try {
    const id = deviceId || '';
    const cons = id ? { deviceId: { exact: id }, echoCancellation: true, noiseSuppression: true, autoGainControl: true } : { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    const nstream = await navigator.mediaDevices.getUserMedia({ audio: cons, video: false });
    const nt = nstream.getAudioTracks()[0];
    const old = vc.local;
    vc.local = nstream;
    for (const peer of vc.peers.values()) {
      try {
        const s = peer.pc.getSenders().find((x) => x.track && x.track.kind === 'audio');
        if (s && nt) await s.replaceTrack(nt);
      } catch { /* ignore */ }
    }
    try { if (old) old.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
    vcApplyMic();
    cvPatch();
    toast('Микрофон переключён');
  } catch {
    toast('Не удалось переключить микрофон', 'error');
  }
}
function vcPttTyping() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName ? el.tagName.toLowerCase() : '';
  return tag === 'input' || tag === 'textarea' || tag === 'select' || !!el.isContentEditable;
}
if (typeof window !== 'undefined' && !window.__vcPttBound) {
  window.__vcPttBound = true;
  window.addEventListener('keydown', (e) => {
    if (!vc.active) return;
    const p = vcPrefs();
    if (!p.ptt) return;
    if (e.code !== p.pttKey) return;
    if (vcPttTyping()) return;
    if (e.code === 'Space') e.preventDefault();
    if (e.repeat) return;
    vc.pttHeld = true;
    vcApplyMic();
  }, true);
  window.addEventListener('keyup', (e) => {
    if (!vc.active) return;
    const p = vcPrefs();
    if (!p.ptt || e.code !== p.pttKey) return;
    vc.pttHeld = false;
    vcApplyMic();
  }, true);
  window.addEventListener('blur', () => { vc.pttHeld = false; vcApplyMic(); });
  try {
    if (window.voxly && typeof window.voxly.onVoiceHotkey === 'function') {
      window.voxly.onVoiceHotkey((act) => {
        if (act === 'mute') vcToggleMute();
        else if (act === 'record') void vcToggleRecord();
      });
    }
  } catch { /* ignore */ }
}

const vrec = { rec: null, chunks: [], startedAt: 0, timer: null, last: null, busy: false };
function vcFmtDur(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function vcRecUi() {
  const btn = document.getElementById('vcRec');
  const bar = document.getElementById('vcRecBar');
  const trans = document.getElementById('vcTrans');
  if (btn) {
    const on = !!vrec.rec;
    btn.classList.toggle('recording', on);
    btn.innerHTML = on ? ic('stop', 17) + ' <span>Стоп</span>' : ic('record', 17) + ' <span>Записать</span>';
  }
  if (trans) trans.hidden = !(vrec.last && vrec.last.blob);
}
async function vcToggleRecord() {
  if (!vc.active) { toast('Сначала зайди в голосовую', 'error'); return; }
  if (vrec.rec) { vcStopRecording(); return; }
  try {
    if (!window.MediaRecorder) { toast('Запись не поддерживается', 'error'); return; }
    cvEnsure();
    cvPatch();
    if (!cv.recDst) { toast('Нет звука для записи', 'error'); return; }
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'].find((m) => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } }) || '';
    const rec = mime ? new MediaRecorder(cv.recDst.stream, { mimeType: mime, audioBitsPerSecond: 96000 }) : new MediaRecorder(cv.recDst.stream);
    vrec.chunks = [];
    rec.ondataavailable = (ev) => { if (ev.data && ev.data.size) vrec.chunks.push(ev.data); };
    rec.onstop = () => { vcFinishRecording(); };
    rec.start(1000);
    vrec.rec = rec;
    vrec.startedAt = Date.now();
    const bar = document.getElementById('vcRecBar');
    if (bar) bar.hidden = false;
    if (vrec.timer) clearInterval(vrec.timer);
    vrec.timer = setInterval(() => {
      const b = document.getElementById('vcRecBar');
      if (!b || !vrec.rec) return;
      b.innerHTML = '<span class="rec-dot"></span> Идёт запись · ' + vcFmtDur(Date.now() - vrec.startedAt) + ' · пишутся все голоса комнаты';
    }, 500);
    const b0 = document.getElementById('vcRecBar');
    if (b0) b0.innerHTML = '<span class="rec-dot"></span> Идёт запись · 0:00 · пишутся все голоса комнаты';
    vcRecUi();
  } catch (e) {
    toast('Не удалось начать запись', 'error');
  }
}
function vcStopRecording(silent) {
  try {
    if (vrec.timer) { clearInterval(vrec.timer); vrec.timer = null; }
    if (vrec.rec && vrec.rec.state !== 'inactive') { if (silent) { vrec.rec.onstop = null; vrec.rec.stop(); vrec.rec = null; } else vrec.rec.stop(); }
  } catch { /* ignore */ }
  if (silent) {
    vrec.rec = null; vrec.chunks = [];
    const bar = document.getElementById('vcRecBar');
    if (bar) { bar.hidden = true; bar.innerHTML = ''; }
    try { vcRecUi(); } catch { /* ignore */ }
  }
}
function vcFinishRecording() {
  const ms = Date.now() - vrec.startedAt;
  const chunks = vrec.chunks.slice();
  vrec.chunks = [];
  const type = (vrec.rec && vrec.rec.mimeType) || 'audio/webm';
  vrec.rec = null;
  if (vrec.timer) { clearInterval(vrec.timer); vrec.timer = null; }
  if (!chunks.length) { const b = document.getElementById('vcRecBar'); if (b) b.hidden = true; vcRecUi(); toast('Запись пустая', 'error'); return; }
  const blob = new Blob(chunks, { type });
  const ext = type.indexOf('ogg') >= 0 ? 'ogg' : type.indexOf('mp4') >= 0 ? 'm4a' : 'webm';
  const d = new Date();
  const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + String(d.getSeconds()).padStart(2, '0');
  const name = 'voxly-voice-' + (vc.channel ? String(vc.channel.name || 'room').replace(/[^a-zA-Z0-9а-яА-Я_-]+/g, '_') : 'room') + '-' + stamp + '.' + ext;
  if (vrec.last && vrec.last.url) { try { URL.revokeObjectURL(vrec.last.url); } catch { /* ignore */ } }
  vrec.last = { blob, url: URL.createObjectURL(blob), name, ms, type };
  const kb = Math.max(1, Math.round(blob.size / 1024));
  const bar = document.getElementById('vcRecBar');
  if (bar) {
    bar.hidden = false;
    bar.innerHTML = '<span class="vc-rec-done">' + ic('check', 13) + ' Запись сохранена: ' + esc(name) + ' · ' + vcFmtDur(ms) + ' · ' + kb + ' КБ</span><button class="vc-rec-save" id="vcRecSave" type="button">' + ic('download', 13) + ' Скачать ещё раз</button><button class="vc-rec-save" id="vcRecTrans" type="button">' + ic('scroll', 13) + ' Расшифровать в текст</button>';
    document.getElementById('vcRecSave')?.addEventListener('click', () => vcDownloadLast());
    document.getElementById('vcRecTrans')?.addEventListener('click', () => void vcTranscribeLast());
  }
  vcDownloadLast();
  vcRecUi();
}
function vcDownloadLast() {
  if (!vrec.last) return;
  try {
    const a = document.createElement('a');
    a.href = vrec.last.url;
    a.download = vrec.last.name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 1500);
    toast('Файл сохраняется: ' + vrec.last.name);
  } catch { /* ignore */ }
}
async function vcTranscribeLast() {
  if (!vrec.last || !vrec.last.blob) { toast('Сначала запиши разговор', 'error'); return; }
  if (vrec.busy) return;
  if (!state.session || !state.session.user) { toast('Нужно войти в аккаунт', 'error'); return; }
  if (typeof window.__vxAgentTranscribe !== 'function') { toast('Расшифровка доступна только в ПК-версии Voxly', 'error'); return; }
  vrec.busy = true;
  const bar = document.getElementById('vcRecBar');
  const status = (t) => { if (bar) { const el = document.getElementById('vcRecStatus'); if (el) el.textContent = t; } };
  try {
    if (bar && !document.getElementById('vcRecStatus')) {
      bar.innerHTML = bar.innerHTML + '<span class="vc-rec-status" id="vcRecStatus"></span>';
    }
    status('Загружаем запись…');
    const uid = state.session.user.id;
    const path = 'voice-recordings/' + uid + '/' + vrec.last.name;
    const up = await sb.storage.from('attachments').upload(path, vrec.last.blob, { contentType: vrec.last.type || 'audio/webm', upsert: true });
    if (up && up.error) throw up.error;
    const pub = sb.storage.from('attachments').getPublicUrl(path);
    const url = pub && pub.data && pub.data.publicUrl ? pub.data.publicUrl : '';
    if (!url) throw new Error('Не удалось получить ссылку на запись');
    status('ИИ расшифровывает запись…');
    const text = await window.__vxAgentTranscribe(url, vrec.last.type || 'audio/webm');
    status('Готово');
    vcShowTranscript(text, vrec.last.name);
  } catch (e) {
    status('');
    toast('Не удалось расшифровать: ' + ((e && e.message) || e), 'error');
  }
  vrec.busy = false;
}
function vcShowTranscript(text, name) {
  const html = '<div class="vc-trans-wrap"><div class="vc-trans-sub">' + esc(name || '') + '</div><textarea class="vc-trans-text" id="vcTransText" rows="14" readonly></textarea><div class="vc-trans-actions"><button class="btn btn-primary btn-sm" id="vcTransCopy" type="button">' + ic('copy', 14) + ' Скопировать текст</button></div></div>';
  const wrap = openModal('Расшифровка записи', html);
  const ta = document.getElementById('vcTransText');
  if (ta) ta.value = String(text || 'Нет текста');
  document.getElementById('vcTransCopy')?.addEventListener('click', () => {
    const v = (ta && ta.value) || '';
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(() => toast('Текст скопирован'), () => {});
  });
  return wrap;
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


window.__vxVoice = {
  join: (ch) => void vcJoin(ch),
  leave: () => void vcLeaveRoom(),
  inRoom: (id) => vcInRoom(id),
  state: vc,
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


/* ============================ Папки чатов: ПК + синхронизация с телефоном ============================ */
// Таблица public.chat_folders (profile_id, folders jsonb, chat_folders jsonb) + RLS + realtime (v23_chat_folders.sql).
// Те же папки видны в мобильном Voxly: изменения с телефона приходят сюда через realtime, и наоборот.
function vxOpenCtx(x, y, items) {
  if (typeof window.__vxOpenCtx === 'function') return window.__vxOpenCtx(x, y, items);
  return vxTkMenu(x, y, items);
}

function vxFoldersStore() {
  if (!state.chatFoldersStore || typeof state.chatFoldersStore !== 'object') state.chatFoldersStore = { folders: [], chatFolders: {} };
  if (!Array.isArray(state.chatFoldersStore.folders)) state.chatFoldersStore.folders = [];
  if (!state.chatFoldersStore.chatFolders || typeof state.chatFoldersStore.chatFolders !== 'object') state.chatFoldersStore.chatFolders = {};
  return state.chatFoldersStore;
}

function vxFoldersSanitize(folders, chatFolders) {
  const list = [];
  (Array.isArray(folders) ? folders : []).forEach((raw) => {
    const clean = String(raw == null ? '' : raw).trim().slice(0, 24);
    if (clean && !list.includes(clean)) list.push(clean);
  });
  const map = {};
  if (chatFolders && typeof chatFolders === 'object') {
    Object.keys(chatFolders).forEach((id) => {
      const f = String(chatFolders[id] == null ? '' : chatFolders[id]).trim();
      if (id && list.includes(f)) map[id] = f;
    });
  }
  return { folders: list, chatFolders: map };
}

function vxFoldersCounts() {
  const counts = {};
  const st = vxFoldersStore();
  Object.keys(st.chatFolders).forEach((id) => {
    const f = st.chatFolders[id];
    counts[f] = (counts[f] || 0) + 1;
  });
  return counts;
}

function vxUnsubscribeChatFolders() {
  if (!state._foldersChannel) return;
  try { sb.removeChannel(state._foldersChannel); } catch (e) { /* ignore */ }
  state._foldersChannel = null;
}

function vxSubscribeChatFolders(uid) {
  vxUnsubscribeChatFolders();
  try {
    const ch = sb
      .channel('voxly-folders-' + uid)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_folders', filter: 'profile_id=eq.' + uid }, (payload) => {
        const row = payload && payload.new;
        if (!row || payload.eventType === 'DELETE') return;
        state.chatFoldersStore = vxFoldersSanitize(row.folders, row.chat_folders);
        if (state.chatFolderTab && !vxFoldersStore().folders.includes(state.chatFolderTab)) state.chatFolderTab = '';
        renderFolderChips();
        renderChatsList();
      })
      .subscribe();
    state._foldersChannel = ch;
  } catch (e) { /* realtime недоступен — работаем локально */ }
}

async function loadChatFolders(uid) {
  state.chatFoldersStore = { folders: [], chatFolders: {} };
  state.chatFolderTab = '';
  try {
    const { data, error } = await sb.from('chat_folders').select('folders, chat_folders').eq('profile_id', uid).maybeSingle();
    if (!error && data) state.chatFoldersStore = vxFoldersSanitize(data.folders, data.chat_folders);
  } catch (e) { /* офлайн */ }
  vxSubscribeChatFolders(uid);
  renderFolderChips();
  renderChatsList();
}

let vxFolderSaveTimer = null;
function vxSaveChatFoldersSoon() {
  if (vxFolderSaveTimer) clearTimeout(vxFolderSaveTimer);
  vxFolderSaveTimer = setTimeout(async () => {
    vxFolderSaveTimer = null;
    const uid = state.session && state.session.user ? state.session.user.id : null;
    if (!uid) return;
    const st = vxFoldersStore();
    try {
      const { error } = await sb.from('chat_folders').upsert({ profile_id: uid, folders: st.folders, chat_folders: st.chatFolders }, { onConflict: 'profile_id' });
      if (error) throw error;
    } catch (e) {
      toast('Папки не сохранились: ' + (e && e.message ? e.message : 'ошибка сети'), 'error');
    }
  }, 350);
}

function vxCreateFolder(name, assignChatId) {
  const clean = String(name == null ? '' : name).trim().slice(0, 24);
  if (!clean) return false;
  const st = vxFoldersStore();
  if (!st.folders.includes(clean)) {
    if (st.folders.length >= 20) { toast('Максимум 20 папок', 'error'); return false; }
    st.folders.push(clean);
  }
  if (assignChatId) st.chatFolders[assignChatId] = clean;
  vxSaveChatFoldersSoon();
  renderFolderChips();
  renderChatsList();
  return true;
}

function vxDeleteFolder(name) {
  const st = vxFoldersStore();
  st.folders = st.folders.filter((f) => f !== name);
  Object.keys(st.chatFolders).forEach((id) => { if (st.chatFolders[id] === name) delete st.chatFolders[id]; });
  if (state.chatFolderTab === name) state.chatFolderTab = '';
  vxSaveChatFoldersSoon();
  renderFolderChips();
  renderChatsList();
  toast('Папка «' + name + '» удалена');
}

function vxSetChatFolder(chatId, folder) {
  const st = vxFoldersStore();
  if (!folder) delete st.chatFolders[chatId];
  else {
    if (!st.folders.includes(folder)) {
      if (st.folders.length >= 20) { toast('Максимум 20 папок', 'error'); return; }
      st.folders.push(folder);
    }
    st.chatFolders[chatId] = folder;
  }
  vxSaveChatFoldersSoon();
  renderFolderChips();
  renderChatsList();
  toast(folder ? 'Чат в папке «' + folder + '»' : 'Чат убран из папки');
}

function renderFolderChips() {
  const host = document.getElementById('folderChips');
  if (!host) return;
  const st = vxFoldersStore();
  const active = state.chatFolderTab || '';
  const counts = vxFoldersCounts();
  const chip = (key, label, icon) =>
    `<button class="folder-chip${active === key ? ' active' : ''}" data-folder-chip="${esc(key)}" type="button" role="tab" aria-selected="${active === key}">${ic(icon, 13)}<span>${esc(label)}</span>${counts[key] ? `<span class="folder-chip-count">${counts[key]}</span>` : ''}</button>`;
  host.innerHTML =
    chip('', 'Все', 'chats') +
    st.folders.map((f) => chip(f, f, 'folder')).join('') +
    `<button class="folder-chip folder-chip-add" id="folderManageBtn" type="button" title="Папки чатов" aria-label="Папки чатов">${ic('folderPlus', 14)}</button>`;
  $$('[data-folder-chip]', host).forEach((el) => {
    el.addEventListener('click', () => {
      state.chatFolderTab = el.getAttribute('data-folder-chip') || '';
      renderFolderChips();
      renderChatsList();
    });
    el.addEventListener('contextmenu', (e) => {
      const key = el.getAttribute('data-folder-chip') || '';
      if (!key) return;
      e.preventDefault();
      e.stopPropagation();
      vxOpenCtx(e.clientX, e.clientY, [{ label: 'Удалить папку «' + key + '»', icon: 'trash', act: () => vxDeleteFolder(key) }]);
    });
  });
  const mgr = document.getElementById('folderManageBtn', host);
  if (mgr) mgr.addEventListener('click', () => vxFoldersManagerModal());
}

function vxFoldersCtxItems(chatId) {
  const st = vxFoldersStore();
  const cur = st.chatFolders[chatId] || '';
  const items = [];
  st.folders.forEach((f) => {
    items.push({
      label: (cur === f ? '✓ ' : '') + 'В папку «' + f + '»',
      icon: cur === f ? 'check' : 'folder',
      act: () => vxSetChatFolder(chatId, cur === f ? null : f),
    });
  });
  items.push({ label: 'Новая папка…', icon: 'folderPlus', act: () => vxFolderPromptModal(chatId) });
  if (cur) items.push({ label: 'Убрать из папки', icon: 'folderMinus', act: () => vxSetChatFolder(chatId, null) });
  return items;
}

function vxFolderPromptModal(chatId) {
  const wrap = openModal(
    'Новая папка',
    `<div class="folder-manage"><p class="muted small">${chatId ? 'Чат сразу попадёт в новую папку.' : 'Название папки — до 24 символов. Папки синхронизируются с телефоном.'}</p><div class="folder-manage-add"><input id="folderNewName" class="set-input" type="text" maxlength="24" placeholder="Название папки…" autocomplete="off" /><button class="btn btn-primary btn-sm" id="folderNewBtn" type="button">${ic('plus', 14)} Создать</button></div></div>`,
  );
  const input = $('#folderNewName', wrap);
  const btn = $('#folderNewBtn', wrap);
  const submit = () => {
    const name = input ? input.value.trim() : '';
    if (!name) { if (input) input.focus(); return; }
    closeModal();
    vxCreateFolder(name, chatId || null);
  };
  if (btn) btn.addEventListener('click', submit);
  if (input) {
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    setTimeout(() => input.focus(), 30);
  }
}

function vxChatFolderModal(chatId) {
  const st = vxFoldersStore();
  const cur = st.chatFolders[chatId] || '';
  const row = (name, label, icon) =>
    `<button class="menu-row" data-fold-pick="${esc(name)}" type="button"><span class="menu-ico">${ic(icon, 17)}</span> ${esc(label)}</button>`;
  const wrap = openModal(
    'Папка чата',
    `<div class="msg-menu-list">
      ${row('', 'Без папки', cur ? 'folderMinus' : 'check')}
      ${st.folders.map((f) => row(f, f, cur === f ? 'check' : 'folder')).join('')}
      <div class="folder-manage-add"><input id="foldNewName" class="set-input" type="text" maxlength="24" placeholder="Новая папка…" autocomplete="off" /><button class="btn btn-primary btn-sm" id="foldNewBtn" type="button">${ic('plus', 14)} Создать</button></div>
    </div>`,
  );
  $$('[data-fold-pick]', wrap).forEach((b) =>
    b.addEventListener('click', () => {
      const v = b.getAttribute('data-fold-pick') || '';
      closeModal();
      vxSetChatFolder(chatId, v || null);
    }),
  );
  const inp = $('#foldNewName', wrap);
  const btn = $('#foldNewBtn', wrap);
  const submit = () => {
    const name = inp ? inp.value.trim() : '';
    if (!name) { if (inp) inp.focus(); return; }
    closeModal();
    vxCreateFolder(name, chatId);
  };
  if (btn) btn.addEventListener('click', submit);
  if (inp) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
}

function vxFoldersManagerModal() {
  const st = vxFoldersStore();
  const counts = vxFoldersCounts();
  const rows = st.folders.length
    ? st.folders
        .map(
          (f) =>
            `<div class="folder-manage-row"><span class="folder-manage-ico">${ic('folder', 16)}</span><span class="folder-manage-name">${esc(f)}</span><span class="folder-manage-count">${counts[f] || 0}</span><button class="icon-btn" data-folder-del="${esc(f)}" type="button" title="Удалить папку" aria-label="Удалить папку">${ic('trash', 15)}</button></div>`,
        )
        .join('')
    : '<div class="empty-hint">Папок пока нет. Создай «Работа», «Личное» или любую свою.</div>';
  const wrap = openModal(
    'Папки чатов',
    `<div class="folder-manage"><p class="muted small">Папки синхронизируются с мобильным приложением. Чтобы положить чат в папку: правой кнопкой по чату → «В папку».</p><div class="folder-manage-add"><input id="folderNewName" class="set-input" type="text" maxlength="24" placeholder="Название папки…" autocomplete="off" /><button class="btn btn-primary btn-sm" id="folderNewBtn" type="button">${ic('plus', 14)} Создать</button></div><div class="folder-manage-list">${rows}</div></div>`,
  );
  const input = $('#folderNewName', wrap);
  const btn = $('#folderNewBtn', wrap);
  const submit = () => {
    const name = input ? input.value.trim() : '';
    if (!name) { if (input) input.focus(); return; }
    vxCreateFolder(name, null);
    closeModal();
    vxFoldersManagerModal();
  };
  if (btn) btn.addEventListener('click', submit);
  if (input) {
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    setTimeout(() => input.focus(), 30);
  }
  $$('[data-folder-del]', wrap).forEach((b) =>
    b.addEventListener('click', () => {
      const name = b.getAttribute('data-folder-del') || '';
      vxDeleteFolder(name);
      closeModal();
      vxFoldersManagerModal();
    }),
  );
}


/* ============================ VOXLY TOOLKIT BLOCK ============================ */
/* ============================ Voxly Toolkit (веб + ПК): закреплённые/архив/скрытые чаты, теги, закладки, шаблоны, отложка, напоминания, экспорт + серверные инструменты ============================ */
function vxTkEmpty() { return { pinned: [], archived: [], hidden: [], tags: {}, bookmarks: [], templates: [], scheduled: [], reminders: [], favChannels: {} }; }
function vxTkUid() { return (state.session && state.session.user && state.session.user.id) || 'anon'; }
function vxTkKey() { return 'voxly_tk_v1_' + vxTkUid(); }
function vxTkData() {
  try {
    const d = JSON.parse(localStorage.getItem(vxTkKey()) || '{}') || {};
    const base = vxTkEmpty();
    return { ...base, ...d, pinned: Array.isArray(d.pinned) ? d.pinned : [], archived: Array.isArray(d.archived) ? d.archived : [], hidden: Array.isArray(d.hidden) ? d.hidden : [], bookmarks: Array.isArray(d.bookmarks) ? d.bookmarks : [], templates: Array.isArray(d.templates) ? d.templates : [], scheduled: Array.isArray(d.scheduled) ? d.scheduled : [], reminders: Array.isArray(d.reminders) ? d.reminders : [], tags: d.tags && typeof d.tags === 'object' ? d.tags : {}, favChannels: d.favChannels && typeof d.favChannels === 'object' ? d.favChannels : {} };
  } catch (e) { return vxTkEmpty(); }
}
function vxTkSave(d) { try { localStorage.setItem(vxTkKey(), JSON.stringify(d)); } catch (e) {} vxTkApplyChats(); }
function vxTkToast(t, kind) { try { toast(t, kind || 'info'); } catch (e) {} }

function vxTkMenu(x, y, items) {
  const old = document.getElementById('vxTkMenu'); if (old) old.remove();
  const m = document.createElement('div'); m.id = 'vxTkMenu';
  m.style.cssText = 'position:fixed;z-index:100000;min-width:210px;padding:6px;border-radius:14px;background:var(--card,#1b1b29);border:1px solid var(--line,rgba(255,255,255,.12));box-shadow:0 18px 44px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:2px';
  m.innerHTML = items.map((it, i) => `<button type="button" data-vxtk-i="${i}" style="display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border:0;border-radius:9px;background:transparent;color:var(--text,#f4f4fb);font:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer;white-space:nowrap">${ic(it.icon || 'check', 16)}<span>${esc(it.label)}</span></button>`).join('');
  document.body.appendChild(m);
  const r = m.getBoundingClientRect(); m.style.left = Math.max(8, Math.min(x, window.innerWidth - r.width - 8)) + 'px'; m.style.top = Math.max(8, Math.min(y, window.innerHeight - r.height - 8)) + 'px';
  m.querySelectorAll('[data-vxtk-i]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const it = items[Number(b.getAttribute('data-vxtk-i'))]; m.remove(); if (it && typeof it.act === 'function') it.act(); }));
  setTimeout(() => document.addEventListener('pointerdown', function c(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('pointerdown', c, true); } }, true), 0);
  return m;
}

function vxTkInTab(c, folderTab, fst) {
  const d = vxTkData();
  if (folderTab === '__archive__') return d.archived.includes(c.id);
  if (folderTab === '__hidden__') return d.hidden.includes(c.id);
  if (!folderTab) return !d.archived.includes(c.id) && !d.hidden.includes(c.id) && (!state.vxTkTag || (d.tags[c.id] || []).includes(state.vxTkTag));
  return fst && fst.chatFolders && fst.chatFolders[c.id] === folderTab;
}

function vxTkRenderFolderChipsExtra() {
  const host = document.getElementById('folderChips'); if (!host) return;
  const d = vxTkData(); const tab = state.chatFolderTab || '';
  const mk = (key, label, icon, attr) => `<button class="folder-chip${tab === key ? ' active' : ''}" ${attr}="${esc(key)}" type="button" title="${esc(label)}">${ic(icon, 13)}<span>${esc(label)}</span></button>`;
  let extra = mk('__archive__', 'Архив', 'folder', 'data-vx-tk-chip') + mk('__hidden__', 'Скрытые', 'eyeOff', 'data-vx-tk-chip');
  const allTags = Array.from(new Set(Object.values(d.tags || {}).flat()));
  extra += allTags.map((t) => `<button class="folder-chip${state.vxTkTag === t ? ' active' : ''}" data-vx-tk-tag="${esc(t)}" type="button" title="Тег"><span>#${esc(t)}</span></button>`).join('');
  host.insertAdjacentHTML('beforeend', extra);
  host.querySelectorAll('[data-vx-tk-chip]').forEach((el) => el.addEventListener('click', () => { const k = el.getAttribute('data-vx-tk-chip') || ''; state.vxTkTag = null; state.chatFolderTab = state.chatFolderTab === k ? '' : k; state._chatsSig = null; renderFolderChips(); renderChatsList(); }));
  host.querySelectorAll('[data-vx-tk-tag]').forEach((el) => el.addEventListener('click', () => { const t = el.getAttribute('data-vx-tk-tag') || ''; state.chatFolderTab = ''; state.vxTkTag = state.vxTkTag === t ? null : t; state._chatsSig = null; renderFolderChips(); renderChatsList(); }));
}

function vxTkApplyChats() {
  const list = document.getElementById('chatsList'); if (!list || state.sidebarTab === 'servers') return;
  const d = vxTkData();
  const items = Array.from(list.querySelectorAll('[data-chat-id]'));
  if (!items.length) return;
  const head = list.querySelector('.chat-list-head');
  const pinnedIds = d.pinned;
  // отметить закреплённые/теги
  items.forEach((el) => {
    const id = el.getAttribute('data-chat-id');
    const nm = el.querySelector('.chat-name');
    if (nm && !nm.querySelector('.vxtk-pin')) {
      if (pinnedIds.includes(id)) nm.insertAdjacentHTML('afterbegin', `<span class="vxtk-pin" title="Закреплён" style="display:inline-flex;vertical-align:-2px;margin-right:3px;opacity:.85">${ic('pin', 11)}</span>`);
    }
    const tags = d.tags[id] || [];
    let box = el.querySelector('.vxtk-tags');
    if (tags.length && !box) { const meta = el.querySelector('.chat-meta'); if (meta) meta.insertAdjacentHTML('beforeend', `<span class="vxtk-tags" style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px;font-size:10.5px;opacity:.85">${tags.map((t) => `<span>#${esc(t)}</span>`).join('')}</span>`); }
  });
  // порядок: закреплённые сверху
  if (pinnedIds.length > 1) {
    const ordered = pinnedIds.map((id) => items.find((el) => el.getAttribute('data-chat-id') === id)).filter(Boolean);
    ordered.reverse().forEach((el) => { if (head) head.insertAdjacentElement('afterend', el); else list.insertBefore(el, list.firstChild); });
  }
}

let vxTkChatsTimer = null;
new MutationObserver(() => { if (vxTkChatsTimer) return; vxTkChatsTimer = setTimeout(() => { vxTkChatsTimer = null; try { vxTkApplyChats(); vxTkDecorateServer(); } catch (e) {} }, 30); }).observe(document.body, { childList: true, subtree: true });

const vxTkOrigRenderFolderChips = typeof renderFolderChips === 'function' ? renderFolderChips : null;
if (vxTkOrigRenderFolderChips) {
  renderFolderChips = function () { vxTkOrigRenderFolderChips(); try { vxTkRenderFolderChipsExtra(); } catch (e) {} };
}

/* ---- меню чата ---- */
function vxTkMenuItems(chat) {
  const d = vxTkData(); const id = chat.id; const items = [];
  items.push({ icon: 'pin', label: d.pinned.includes(id) ? 'Открепить чат' : 'Закрепить чат', act: () => { const x = vxTkData(); x.pinned = x.pinned.includes(id) ? x.pinned.filter((v) => v !== id) : [id, ...x.pinned]; vxTkSave(x); state._chatsSig = null; renderChatsList(); vxTkToast(x.pinned.includes(id) ? 'Чат закреплён' : 'Чат откреплён'); } });
  items.push({ icon: 'folder', label: d.archived.includes(id) ? 'Вернуть из архива' : 'В архив', act: () => { const x = vxTkData(); x.archived = x.archived.includes(id) ? x.archived.filter((v) => v !== id) : [id, ...x.archived]; vxTkSave(x); state._chatsSig = null; renderChatsList(); void sb.rpc('chat_archive', { p_chat: id, p_archive: x.archived.includes(id) }).catch(() => undefined); vxTkToast(x.archived.includes(id) ? 'Чат в архиве' : 'Чат возвращён из архива'); } });
  items.push({ icon: 'eyeOff', label: d.hidden.includes(id) ? 'Показать чат' : 'Скрыть чат', act: () => { const x = vxTkData(); x.hidden = x.hidden.includes(id) ? x.hidden.filter((v) => v !== id) : [id, ...x.hidden]; vxTkSave(x); state._chatsSig = null; renderChatsList(); vxTkToast(x.hidden.includes(id) ? 'Чат скрыт' : 'Чат показан'); } });
  items.push({ icon: 'flag', label: 'Теги чата…', act: () => vxTkTagsModal(chat) });
  items.push({ icon: 'message', label: 'Шаблоны ответов', act: () => vxTkTemplatesModal(chat) });
  items.push({ icon: 'clock', label: 'Отложенная отправка…', act: () => vxTkScheduleModal(chat) });
  items.push({ icon: 'scroll', label: 'Закладки (' + d.bookmarks.length + ')', act: () => vxTkBookmarksModal() });
  items.push({ icon: 'download', label: 'Экспорт переписки', act: () => void vxTkExportChat(chat) });
  return items;
}

function vxTkTagsModal(chat) {
  const render = () => {
    const d = vxTkData(); const cur = d.tags[chat.id] || [];
    const wrap = openModal('Теги чата', `<div class="folder-manage"><p class="muted small">До 3 тегов на чат. Нажми на тег в списке чатов, чтобы отфильтровать.</p><div style="display:flex;flex-wrap:wrap;gap:6px">${cur.map((t) => `<button class="folder-chip active" data-vx-tk-del="${esc(t)}" type="button" title="Убрать">#${esc(t)} ✕</button>`).join('') || '<span class="muted small">Тегов пока нет.</span>'}</div><div class="folder-manage-add"><input id="vxTkTagInput" class="set-input" type="text" maxlength="18" placeholder="Например: работа" autocomplete="off" /><button class="btn btn-primary btn-sm" id="vxTkTagAdd" type="button">${ic('plus', 14)} Добавить</button></div></div>`);
    const inp = $('#vxTkTagInput', wrap);
    const add = () => { const v = (inp && inp.value || '').trim().replace(/^#/, '').slice(0, 18); if (!v) return; const x = vxTkData(); const list = x.tags[chat.id] || []; if (!list.includes(v)) { if (list.length >= 3) { vxTkToast('Максимум 3 тега', 'error'); return; } x.tags[chat.id] = [...list, v]; vxTkSave(x); } closeModal(); render(); state._chatsSig = null; renderChatsList(); };
    $('#vxTkTagAdd', wrap)?.addEventListener('click', add);
    inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    $$('[data-vx-tk-del]', wrap).forEach((b) => b.addEventListener('click', () => { const t = b.getAttribute('data-vx-tk-del'); const x = vxTkData(); x.tags[chat.id] = (x.tags[chat.id] || []).filter((v) => v !== t); if (!x.tags[chat.id].length) delete x.tags[chat.id]; vxTkSave(x); closeModal(); render(); state._chatsSig = null; renderChatsList(); }));
  };
  render();
}

function vxTkTemplatesModal(chat) {
  const render = () => {
    const d = vxTkData();
    const wrap = openModal('Шаблоны быстрых ответов', `<div class="folder-manage"><p class="muted small">Нажми на шаблон — текст подставится в поле ввода. До 30 шаблонов.</p><div class="folder-manage-list">${d.templates.map((t, i) => `<div class="folder-manage-row"><span class="folder-manage-name">${esc(t)}</span><button class="icon-btn" data-vx-tk-tpl-use="${i}" type="button" title="Вставить">${ic('check', 15)}</button><button class="icon-btn" data-vx-tk-tpl-del="${i}" type="button" title="Удалить">${ic('trash', 15)}</button></div>`).join('') || '<div class="empty-hint">Шаблонов пока нет. Добавь несколько фраз — они появятся в меню чата.</div>'}</div><div class="folder-manage-add"><input id="vxTkTplInput" class="set-input" type="text" maxlength="200" placeholder="Текст шаблона…" autocomplete="off" /><button class="btn btn-primary btn-sm" id="vxTkТplAdd" type="button">${ic('plus', 14)} Добавить</button></div></div>`);
    const inp = $('#vxTkTplInput', wrap); const btn = $('#vxTkTplAdd', wrap);
    const add = () => { const v = (inp && inp.value || '').trim().slice(0, 200); if (!v) return; const x = vxTkData(); if (!x.templates.includes(v) && x.templates.length < 30) x.templates.push(v); vxTkSave(x); closeModal(); render(); };
    if (btn) btn.addEventListener('click', add);
    inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    $$('[data-vx-tk-tpl-use]', wrap).forEach((b) => b.addEventListener('click', () => { const t = d.templates[Number(b.getAttribute('data-vx-tk-tpl-use'))]; closeModal(); const el = document.getElementById('messageInput'); if (el) { el.value = t; el.focus(); el.dispatchEvent(new Event('input', { bubbles: true })); } vxTkToast('Шаблон вставлен'); }));
    $$('[data-vx-tk-tpl-del]', wrap).forEach((b) => b.addEventListener('click', () => { const x = vxTkData(); x.templates.splice(Number(b.getAttribute('data-vx-tk-tpl-del')), 1); vxTkSave(x); closeModal(); render(); }));
  };
  render();
}

function vxTkScheduleModal(chat) {
  const cur = document.getElementById('messageInput');
  const text0 = cur ? cur.value : '';
  const opts = [['1 час', 3600e3], ['3 часа', 10800e3], ['24 часа', 86400e3], ['Завтра 9:00', 0]];
  const wrap = openModal('Отложенная отправка', `<div class="folder-manage"><p class="muted small">Сообщение уйдёт в выбранное время, даже если закрыть вкладку/приложение.</p><textarea id="vxTkSchText" class="input-area" rows="3" maxlength="4000" placeholder="Текст сообщения…">${esc(text0)}</textarea><div style="display:flex;flex-wrap:wrap;gap:6px">${opts.map((o, i) => `<button class="folder-chip" data-vx-tk-sch="${i}" type="button">${esc(o[0])}</button>`).join('')}</div><div id="vxTkSchList" class="folder-manage-list"></div></div>`);
  const list = $('#vxTkSchList', wrap);
  const renderList = () => { const d = vxTkData(); const mine = d.scheduled.filter((s) => s.chatId === chat.id); list.innerHTML = mine.length ? mine.map((s) => `<div class="folder-manage-row"><span class="folder-manage-name">${esc(s.text)}</span><span class="folder-manage-count">${esc(new Date(s.dueAt).toLocaleString())}</span><button class="icon-btn" data-vx-tk-sch-del="${esc(s.id)}" type="button" title="Отменить">${ic('trash', 15)}</button></div>`).join('') : '<div class="muted small">Запланированных сообщений нет.</div>'; $$('[data-vx-tk-sch-del]', list).forEach((b) => b.addEventListener('click', () => { const x = vxTkData(); x.scheduled = x.scheduled.filter((s) => s.id !== b.getAttribute('data-vx-tk-sch-del')); vxTkSave(x); renderList(); })); };
  renderList();
  $$('[data-vx-tk-sch]', wrap).forEach((b) => b.addEventListener('click', () => { const i = Number(b.getAttribute('data-vx-tk-sch')); const ta = $('#vxTkSchText', wrap); const text = (ta && ta.value || '').trim(); if (!text) { ta && ta.focus(); return; } let dueAt = Date.now() + opts[i][1]; if (opts[i][1] === 0) { const n = new Date(); n.setDate(n.getDate() + 1); n.setHours(9, 0, 0, 0); dueAt = n.getTime(); } const x = vxTkData(); x.scheduled.push({ id: 's' + Date.now(), chatId: chat.id, chatName: chat.name || 'Чат', text, dueAt }); vxTkSave(x); renderList(); vxTkToast('Сообщение запланировано на ' + new Date(dueAt).toLocaleString()); }));
}

function vxTkBookmarksModal() {
  const d = vxTkData();
  const wrap = openModal('Избранные сообщения', `<div class="folder-manage"><p class="muted small">Закладывай сообщения через ПКМ (или меню «…») → «В закладки». Нажми на закладку, чтобы перейти в чат.</p><div class="folder-manage-list">${d.bookmarks.map((b, i) => `<div class="folder-manage-row"><span class="folder-manage-ico">${ic('message', 15)}</span><span class="folder-manage-name"><b>${esc(b.chatName || 'Чат')}</b> · ${esc(b.sender || '')}: ${esc(String(b.text || '').slice(0, 120))}</span><button class="icon-btn" data-vx-tk-bm-go="${i}" type="button" title="Открыть чат">${ic('arrowLeft', 15)}</button><button class="icon-btn" data-vx-tk-bm-del="${i}" type="button" title="Удалить">${ic('trash', 15)}</button></div>`).join('') || '<div class="empty-hint">Закладок пока нет.</div>'}</div></div>`);
  $$('[data-vx-tk-bm-go]', wrap).forEach((b) => b.addEventListener('click', () => { const bm = vxTkData().bookmarks[Number(b.getAttribute('data-vx-tk-bm-go'))]; closeModal(); if (bm) void openChat(bm.chatId); }));
  $$('[data-vx-tk-bm-del]', wrap).forEach((b) => b.addEventListener('click', () => { const x = vxTkData(); x.bookmarks.splice(Number(b.getAttribute('data-vx-tk-bm-del')), 1); vxTkSave(x); closeModal(); vxTkBookmarksModal(); }));
}

function vxTkBookmarkMsg(m, chat) { const d = vxTkData(); const c = chat || state.activeChat || {}; const bm = { id: m.id + '-' + Date.now(), chatId: c.id, chatName: c.name || 'Чат', sender: m.sender_name || (m.sender_id === vxTkUid() ? 'Я' : 'Участник'), text: m.text || '', at: Date.now() }; if (d.bookmarks.some((b) => String(b.id).startsWith(m.id + '-'))) { vxTkToast('Уже в закладках'); return; } d.bookmarks.unshift(bm); d.bookmarks = d.bookmarks.slice(0, 200); vxTkSave(d); vxTkToast('Сообщение в закладках'); }

function vxTkRemindModal(m) {
  const opts = [['Через 1 час', 3600e3], ['Через 3 часа', 10800e3], ['Через 24 часа', 86400e3]];
  const wrap = openModal('Напомнить о сообщении', `<div class="folder-manage"><p class="muted small">Напоминание сработает в выбранное время${typeof Notification !== 'undefined' && Notification.permission === 'granted' ? '' : ' (разреши уведомления браузера для лучшего эффекта)'}.</p><div style="display:flex;flex-wrap:wrap;gap:6px">${opts.map((o, i) => `<button class="folder-chip" data-vx-tk-rem="${i}" type="button">${esc(o[0])}</button>`).join('')}</div></div>`);
  $$('[data-vx-tk-rem]', wrap).forEach((b) => b.addEventListener('click', () => { const dueAt = Date.now() + opts[Number(b.getAttribute('data-vx-tk-rem'))][1]; const c = state.activeChat || {}; const x = vxTkData(); x.reminders.push({ id: 'r' + Date.now(), chatId: c.id, chatName: c.name || 'Чат', text: String(m.text || 'Сообщение').slice(0, 160), dueAt }); vxTkSave(x); closeModal(); vxTkToast('Напоминание через ' + Math.round((dueAt - Date.now()) / 60000) + ' мин'); if (typeof Notification !== 'undefined' && Notification.permission === 'default') { try { void Notification.requestPermission(); } catch (e) {} } }));
}

async function vxTkExportChat(chat) {
  try {
    const uid = vxTkUid();
    const { data: rows, error } = await sb.from('messages').select('id, sender_id, text, created_at, attachment_name, attachment_type, is_deleted').eq('chat_id', chat.id).order('created_at', { ascending: true }).limit(5000);
    if (error) throw error;
    const names = new Map();
    if (typeof state.chatMembers !== 'undefined' && state.chatMembers && typeof state.chatMembers.forEach === 'function') { try { state.chatMembers.forEach((p, k) => { if (p && (p.name || p.handle)) names.set(k, p.name || ('@' + p.handle)); }); } catch (e) {} }
    names.set(uid, 'Я');
    const lines = (rows || []).filter((m) => !m.is_deleted).map((m) => { const who = names.get(m.sender_id) || 'Участник'; const t = new Date(m.created_at).toLocaleString(); const att = m.attachment_name ? ' [вложение: ' + m.attachment_name + ']' : ''; return '[' + t + '] ' + who + ': ' + (m.text || '') + att; });
    const txt = 'Voxly — переписка чата «' + (chat.name || 'Чат') + '»\nЭкспорт: ' + new Date().toLocaleString() + '\nСообщений: ' + lines.length + '\n\n' + lines.join('\n') + '\n';
    try { const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'voxly-' + String(chat.name || 'chat').replace(/[^\w\-]+/g, '_') + '-' + new Date().toISOString().slice(0, 10) + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); vxTkToast('Экспорт сохранён: ' + lines.length + ' сообщений'); } catch (e) { const w = openModal('Экспорт переписки', `<textarea class="input-area" rows="14" style="width:100%">${esc(txt)}</textarea>`); }
  } catch (e) { vxTkToast(e && e.message ? e.message : 'Не удалось экспортировать', 'error'); }
}

/* ---- расширение меню сообщения (когда открыто модальное «Действия») ---- */
let vxTkLastMsgId = null;
document.addEventListener('contextmenu', (e) => { const t = e.target && e.target.closest ? e.target.closest('.msg[data-msg-id]') : null; if (t) vxTkLastMsgId = t.getAttribute('data-msg-id'); }, true);
const vxTkModalObs = new MutationObserver(() => {
  const bd = document.getElementById('modalBackdrop'); if (!bd || bd.getAttribute('data-vxtk') === '1' || !vxTkLastMsgId) return;
  const list = bd.querySelector('.msg-menu-list'); if (!list) return;
  const m = (state.messages || []).find((x) => x.id === vxTkLastMsgId); if (!m) return;
  bd.setAttribute('data-vxtk', '1');
  const extra = document.createElement('div'); extra.className = 'msg-menu-list'; extra.style.marginTop = '6px';
  extra.innerHTML = `<button class="menu-row" data-vx-tk-msg="bm" type="button"><span class="menu-ico">${ic('flag', 17)}</span> В закладки</button><button class="menu-row" data-vx-tk-msg="rem" type="button"><span class="menu-ico">${ic('bell', 17)}</span> Напомнить…</button>`;
  list.parentNode.appendChild(extra);
  extra.querySelectorAll('[data-vx-tk-msg]').forEach((b) => b.addEventListener('click', () => { const a = b.getAttribute('data-vx-tk-msg'); closeModal(); if (a === 'bm') vxTkBookmarkMsg(m, state.activeChat); else if (a === 'rem') vxTkRemindModal(m); }));
});
vxTkModalObs.observe(document.body, { childList: true, subtree: true });

/* ---- таймеры отложенных и напоминаний ---- */
setInterval(async () => {
  if (!state.session) return; const d = vxTkData(); const now = Date.now(); let changed = false;
  for (const s of d.scheduled.slice()) { if (s.dueAt <= now) { try { await sendMessage(s.chatId, s.text); vxTkToast('Отложенное сообщение отправлено' + (s.chatName ? ' в «' + s.chatName + '»' : '')); } catch (e) { vxTkToast('Отложенное не отправилось: ' + (e && e.message || e), 'error'); } d.scheduled = d.scheduled.filter((x) => x.id !== s.id); changed = true; } }
  for (const r of d.reminders.slice()) { if (r.dueAt <= now) { vxTkToast('Напоминание: ' + (r.chatName || 'Чат') + ' — ' + r.text); try { if (typeof Notification !== 'undefined' && Notification.permission === 'granted') new Notification('Voxly — напоминание', { body: (r.chatName || 'Чат') + ': ' + r.text }); } catch (e) {} d.reminders = d.reminders.filter((x) => x.id !== r.id); changed = true; } }
  if (changed) vxTkSave(d);
}, 20000);

/* ---- серверные инструменты: кнопки в шапке сервера + поиск/статистика/закреплённые/медленный режим/опросы/журнал/экспорт/избранные ветки ---- */
function vxTkSrvHeadButtons() {
  if (state.sidebarTab !== 'servers' || !state.server) return;
  const top = document.querySelector('.server-head-top'); if (!top || top.querySelector('#vxSrvTools')) return;
  const box = document.createElement('span'); box.id = 'vxSrvTools'; box.style.cssText = 'display:inline-flex;gap:2px;align-items:center';
  const btn = (id, icon, title) => `<button class="srv-head-btn" id="${id}" type="button" title="${title}" aria-label="${title}">${ic(icon, 15)}</button>`;
  box.innerHTML = btn('vxSrvSearchBtn', 'search', 'Поиск по серверу') + btn('vxSrvStatsBtn', 'trophy', 'Статистика сервера') + btn('vxSrvPinBtn', 'pin', 'Закреплённые сообщения') + btn('vxSrvPollBtn', 'flag', 'Опросы ветки') + btn('vxSrvAuditBtn', 'scroll', 'Журнал действий') + btn('vxSrvExportBtn', 'download', 'Экспорт ветки');
  const st = document.getElementById('serverSettingsBtn');
  if (st && st.parentNode) st.parentNode.insertBefore(box, st); else top.appendChild(box);
  document.getElementById('vxSrvSearchBtn')?.addEventListener('click', () => vxSrvSearchModal());
  document.getElementById('vxSrvStatsBtn')?.addEventListener('click', () => vxSrvStatsModal());
  document.getElementById('vxSrvPinBtn')?.addEventListener('click', () => vxSrvPinnedModal());
  document.getElementById('vxSrvPollBtn')?.addEventListener('click', () => vxSrvPollsModal());
  document.getElementById('vxSrvAuditBtn')?.addEventListener('click', () => vxSrvAuditModal());
  document.getElementById('vxSrvExportBtn')?.addEventListener('click', () => void vxSrvExportChannel());
}

let vxTkSrvTimer = null;
function vxTkDecorateServer() {
  if (state.sidebarTab !== 'servers' || !state.server) return;
  if (!document.querySelector('.server-head-top')) return;
  vxTkSrvHeadButtons();
}
new MutationObserver(() => { if (vxTkSrvTimer) return; vxTkSrvTimer = setTimeout(() => { vxTkSrvTimer = null; try { vxTkDecorateServer(); } catch (e) {} }, 60); }).observe(document.body, { childList: true, subtree: true });

async function vxSrvAudit(action, target) {
  try { const s = state.server; if (!s) return; await sb.from('server_audit_log').insert({ server_id: s.id, actor_id: vxTkUid(), action, target: String(target || '').slice(0, 200) }); } catch (e) {}
}

function vxSrvSearchModal() {
  const wrap = openModal('Поиск по серверу', `<div class="sidebar-search" style="padding:0 0 10px"><input id="vxSrvSearchInput" type="search" placeholder="Текст сообщения во всех ветках…" autocomplete="off" /></div><div id="vxSrvSearchRes"><div class="empty-hint">Введи слово или фразу — поиск пройдёт по всем веткам сервера.</div></div>`, { wide: true });
  const inp = $('#vxSrvSearchInput', wrap); const res = $('#vxSrvSearchRes', wrap); let timer = null;
  const run = async () => { const q = (inp.value || '').trim(); if (!q) { res.innerHTML = `<div class="empty-hint">Введи слово или фразу.</div>`; return; } try { const { data, error } = await sb.from('server_messages').select('id, channel_id, sender_id, text, created_at').eq('server_id', state.server.id).ilike('text', '%' + q + '%').order('created_at', { ascending: false }).limit(40); if (error) throw error; const chans = new Map((state.serverChannels || []).map((c) => [c.id, c.name])); const mem = new Map((state.serverMembers || []).map((m) => [m.profile_id || m.id, m.name || m.handle])); res.innerHTML = (data || []).length ? data.map((m) => `<button class="menu-row" data-vx-srv-go="${esc(m.channel_id)}" type="button"><span class="menu-ico">${ic('hash', 15)}</span> <b>${esc(chans.get(m.channel_id) || 'ветка')}</b> · ${esc(mem.get(m.sender_id) || 'участник')}: ${esc(String(m.text || '').slice(0, 140))} <span class="muted small">${esc(new Date(m.created_at).toLocaleString())}</span></button>`).join('') : '<div class="empty-hint">Ничего не найдено.</div>'; $$('[data-vx-srv-go]', res).forEach((b) => b.addEventListener('click', () => { const id = b.getAttribute('data-vx-srv-go'); closeModal(); const ch = (state.serverChannels || []).find((c) => c.id === id); if (ch) void openServerChannel(ch); })); } catch (e) { res.innerHTML = `<div class="set-error">${esc(e && e.message || 'Ошибка поиска')}</div>`; } };
  inp?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 350); });
}

async function vxSrvStatsModal() {
  const wrap = openModal('Статистика сервера', `<div id="vxSrvStatsBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true });
  const body = $('#vxSrvStatsBody', wrap);
  try {
    const s = state.server;
    const { data, error } = await sb.from('server_activity').select('profile_id, messages, reactions, donated').eq('server_id', s.id);
    if (error) throw error;
    const rows = (data || []).slice().sort((a, b) => (b.messages || 0) - (a.messages || 0));
    const totalMsgs = rows.reduce((a, r) => a + Number(r.messages || 0), 0); const totalRx = rows.reduce((a, r) => a + Number(r.reactions || 0), 0); const totalDon = rows.reduce((a, r) => a + Number(r.donated || 0), 0);
    const mem = new Map((state.serverMembers || []).map((m) => [m.profile_id || m.id, m.name || m.handle || 'Участник']));
    const card = (t, v) => `<div class="folder-manage-row"><span class="folder-manage-name">${esc(t)}</span><b>${esc(String(v))}</b></div>`;
    body.innerHTML = `<div class="folder-manage"><div>${card('Участников', (state.serverMembers || []).length)}${card('Веток', (state.serverChannels || []).length)}${card('Сообщений (всего)', totalMsgs)}${card('Реакций', totalRx)}${card('Донатов (Units)', totalDon)}${card('Создан', s.created_at ? new Date(s.created_at).toLocaleDateString() : '—')}</div><h4>Топ участников по сообщениям</h4><div class="folder-manage-list">${rows.slice(0, 10).map((r, i) => `<div class="folder-manage-row"><span class="folder-manage-count">${i + 1}</span><span class="folder-manage-name">${esc(mem.get(r.profile_id) || 'Участник')}</span><span class="folder-manage-count">${Number(r.messages || 0)} сообщ. · ${Number(r.reactions || 0)} реакц.</span></div>`).join('') || '<div class="empty-hint">Активности пока нет.</div>'}</div></div>`;
  } catch (e) { body.innerHTML = `<div class="set-error">${esc(e && e.message || 'Ошибка загрузки')}</div>`; }
}

async function vxSrvPinnedModal() {
  const wrap = openModal('Закреплённые сообщения', `<div id="vxSrvPinsBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true });
  const body = $('#vxSrvPinsBody', wrap); const s = state.server; const ch = state.serverChannel;
  const render = async () => { try { const { data, error } = await sb.from('server_pinned').select('id, channel_id, message_id, created_by, created_at').eq('server_id', s.id).eq('channel_id', ch ? ch.id : '00000000-0000-0000-0000-000000000000').order('created_at', { ascending: false }).limit(30); if (error) throw error; const ids = (data || []).map((r) => r.message_id); let msgs = new Map(); if (ids.length) { const { data: mm } = await sb.from('server_messages').select('id, text, sender_id, created_at').in('id', ids); (mm || []).forEach((m) => msgs.set(m.id, m)); } const mem = new Map((state.serverMembers || []).map((m) => [m.profile_id || m.id, m.name || m.handle || 'Участник'])); body.innerHTML = `<div class="folder-manage"><p class="muted small">Закрепляй сообщения ветки через кнопку ниже или ПКМ. Закреплено: ${(data || []).length} из 20.</p><div class="folder-manage-list">${(data || []).map((r) => { const m = msgs.get(r.message_id) || {}; return `<div class="folder-manage-row"><span class="folder-manage-ico">${ic('pin', 15)}</span><span class="folder-manage-name"><b>${esc(mem.get(m.sender_id) || 'Участник')}</b>: ${esc(String(m.text || 'сообщение').slice(0, 140))}<br><span class="muted small">${esc(r.created_at ? new Date(r.created_at).toLocaleString() : '')}</span></span><button class="icon-btn" data-vx-pin-del="${esc(r.id)}" type="button" title="Открепить">${ic('trash', 15)}</button></div>`; }).join('') || '<div class="empty-hint">В этой ветке пока нет закреплённых сообщений.</div>'}</div>${ch ? `<div class="folder-manage-add"><button class="btn btn-ghost btn-sm" id="vxSrvPinAdd" type="button">${ic('pin', 14)} Закрепить последнее сообщение ветки</button></div>` : ''}</div>`;
    $$('[data-vx-pin-del]', body).forEach((b) => b.addEventListener('click', async () => { try { await sb.from('server_pinned').delete().eq('id', b.getAttribute('data-vx-pin-del')); void vxSrvAudit('unpin', ch ? ch.name : ''); render(); } catch (e) { vxTkToast(e && e.message || 'Ошибка', 'error'); } }));
    $('#vxSrvPinAdd', body)?.addEventListener('click', async () => { try { if (!ch) return; const { data: last } = await sb.from('server_messages').select('id').eq('channel_id', ch.id).order('created_at', { ascending: false }).limit(1).maybeSingle(); if (!last) { vxTkToast('В ветке нет сообщений', 'error'); return; } const { count } = await sb.from('server_pinned').select('id', { count: 'exact', head: true }).eq('server_id', s.id); if ((count || 0) >= 20) { vxTkToast('Достигнут лимит 20 закреплённых', 'error'); return; } await sb.from('server_pinned').insert({ server_id: s.id, channel_id: ch.id, message_id: last.id, created_by: vxTkUid() }); void vxSrvAudit('pin', ch.name + ': ' + last.id); vxTkToast('Сообщение закреплено'); render(); } catch (e) { vxTkToast(e && e.message || 'Ошибка', 'error'); } }); } catch (e) { body.innerHTML = `<div class="set-error">${esc(e && e.message || 'Ошибка загрузки')}</div>`; } };
  await render();
}

function vxSrvPollsModal() {
  const s = state.server; const ch = state.serverChannel;
  const render = async () => {
    const body = `<div id="vxSrvPollBody"><div class="empty-hint">Загружаем…</div></div>`;
    const wrap = openModal('Опросы ветки', body, { wide: true }); const host = $('#vxSrvPollBody', wrap); if (!host || !ch) { if (host) host.innerHTML = '<div class="empty-hint">Открой ветку сервера.</div>'; return; }
    try {
      const { data: polls, error } = await sb.from('server_polls').select('id, question, options, created_by, created_at').eq('channel_id', ch.id).order('created_at', { ascending: false }).limit(10); if (error) throw error;
      const ids = (polls || []).map((p) => p.id); let votes = []; if (ids.length) { const r = await sb.from('server_poll_votes').select('poll_id, profile_id, option_index').in('poll_id', ids); votes = r.data || []; }
      const uid = vxTkUid();
      host.innerHTML = `<div class="folder-manage">${ch.kind === 'voice' ? '' : `<div class="folder-manage-add"><input id="vxPollQ" class="set-input" type="text" maxlength="160" placeholder="Вопрос опроса…" autocomplete="off" /><input id="vxPollO" class="set-input" type="text" maxlength="60" placeholder="Варианты через запятую" autocomplete="off" /><button class="btn btn-primary btn-sm" id="vxPollCreate" type="button">${ic('plus', 14)} Создать</button></div>`}<div class="folder-manage-list">${(polls || []).map((p) => { const my = votes.find((v) => v.poll_id === p.id && v.profile_id === uid); const opts = Array.isArray(p.options) ? p.options : []; const total = votes.filter((v) => v.poll_id === p.id).length; return `<div class="folder-manage-row" style="flex-direction:column;align-items:stretch;gap:6px"><b>${esc(p.question)}</b>${opts.map((o, i) => { const c = votes.filter((v) => v.poll_id === p.id && Number(v.option_index) === i).length; const pct = total ? Math.round(100 * c / total) : 0; return `<button class="folder-chip${my && Number(my.option_index) === i ? ' active' : ''}" data-vx-vote="${esc(p.id)}:${i}" type="button" style="justify-content:space-between">${esc(o)} — ${c} (${pct}%)</button>`; }).join('')}<span class="muted small">Всего голосов: ${total}</span></div>`; }).join('') || '<div class="empty-hint">Опросов в этой ветке пока нет.</div>'}</div></div>`;
      $('#vxPollCreate', host)?.addEventListener('click', async () => { const q = ($('#vxPollQ', host) || {}).value || ''; const o = (($('#vxPollO', host) || {}).value || '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 10); if (q.trim().length < 2 || o.length < 2) { vxTkToast('Нужны вопрос и минимум 2 варианта', 'error'); return; } try { await sb.from('server_polls').insert({ server_id: s.id, channel_id: ch.id, created_by: uid, question: q.trim().slice(0, 160), options: o }); void vxSrvAudit('poll', q.trim()); vxTkToast('Опрос создан'); render(); } catch (e) { vxTkToast(e && e.message || 'Ошибка', 'error'); } });
      host.querySelectorAll('[data-vx-vote]').forEach((b) => b.addEventListener('click', async () => { const [pid, idx] = b.getAttribute('data-vx-vote').split(':'); try { await sb.from('server_poll_votes').upsert({ poll_id: pid, profile_id: uid, option_index: Number(idx) }, { onConflict: 'poll_id,profile_id' }); render(); } catch (e) { vxTkToast(e && e.message || 'Ошибка', 'error'); } }));
    } catch (e) { host.innerHTML = `<div class="set-error">${esc(e && e.message || 'Ошибка')}</div>`; }
  };
  void render();
}

async function vxSrvAuditModal() {
  const wrap = openModal('Журнал действий сервера', `<div id="vxSrvAuditBody"><div class="empty-hint">Загружаем…</div></div>`, { wide: true }); const body = $('#vxSrvAuditBody', wrap);
  try { const { data, error } = await sb.from('server_audit_log').select('id, actor_id, action, target, created_at').eq('server_id', state.server.id).order('created_at', { ascending: false }).limit(100); if (error) throw error; const mem = new Map((state.serverMembers || []).map((m) => [m.profile_id || m.id, m.name || m.handle || 'Участник'])); body.innerHTML = `<div class="folder-manage-list">${(data || []).map((r) => `<div class="folder-manage-row"><span class="folder-manage-ico">${ic('scroll', 15)}</span><span class="folder-manage-name"><b>${esc(mem.get(r.actor_id) || 'Участник')}</b> · ${esc(r.action)} ${esc(r.target || '')} <span class="muted small">${esc(new Date(r.created_at).toLocaleString())}</span></span></div>`).join('') || '<div class="empty-hint">Записей пока нет.</div>'}</div>`; } catch (e) { body.innerHTML = `<div class="set-error">${esc(e && e.message || 'Ошибка')}</div>`; }
}

async function vxSrvExportChannel() {
  const ch = state.serverChannel; if (!ch) { vxTkToast('Открой ветку сервера', 'error'); return; }
  try { const { data, error } = await sb.from('server_messages').select('id, sender_id, text, created_at, attachment_name').eq('channel_id', ch.id).order('created_at', { ascending: true }).limit(5000); if (error) throw error; const mem = new Map((state.serverMembers || []).map((m) => [m.profile_id || m.id, m.name || m.handle || 'Участник'])); const lines = (data || []).map((m) => '[' + new Date(m.created_at).toLocaleString() + '] ' + (mem.get(m.sender_id) || 'Участник') + ': ' + (m.text || '') + (m.attachment_name ? ' [вложение: ' + m.attachment_name + ']' : '')); const txt = 'Voxly — сервер «' + (state.server.name || '') + '», ветка «' + ch.name + '»\nЭкспорт: ' + new Date().toLocaleString() + '\nСообщений: ' + lines.length + '\n\n' + lines.join('\n') + '\n'; const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'voxly-server-' + String(ch.name || 'channel').replace(/[^\w\-]+/g, '_') + '-' + new Date().toISOString().slice(0, 10) + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); vxTkToast('Ветка экспортирована'); } catch (e) { vxTkToast(e && e.message || 'Ошибка экспорта', 'error'); }
}

