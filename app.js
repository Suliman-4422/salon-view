/* نظام الصالون: window shell, login, navigation, dialogs and shared helpers. */
'use strict';

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r2 = (n) => Math.round((+n + Number.EPSILON) * 100) / 100;
const fmt = (n, d = 2) => (+n || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (n, cls = '') => `<span class="num ${cls} ${n < 0 ? 'neg' : ''}">${n < 0 ? '−' : ''}${fmt(Math.abs(n))}</span>`;
const int = (n) => `<span class="num">${(+n || 0).toLocaleString('en-US')}</span>`;
const fmtDate = (iso) => { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
const fmtTime = (iso) => (iso ? iso.slice(11, 16) : '');
const LOC = () => (I18N.lang === 'en' ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn');
const dayName = (iso) => new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString(LOC(), { weekday: 'long' });
const monthName = (ym) => new Date(ym + '-15T12:00:00').toLocaleDateString(LOC(), { month: 'long', year: 'numeric' });
const monthEn = (ym) => new Date(ym + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const thisMonth = () => todayISO().slice(0, 7);
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const addMonth = (ym, n) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + n, 15)).toISOString().slice(0, 7); };
const LEVEL = { expired: 'منتهية', red: 'أقل من شهر', yellow: 'أقل من شهرين', ok: 'سارية' };

async function call(name, args) {
  const r = await window.salon.call(name, args);
  if (r.error) {
    // the main device restarted and forgot who is signed in here: sign in again
    if (APP.me && /يجب تسجيل الدخول/.test(r.error) && name !== 'logout') { APP.me = null; closeDialog(); showLogin(); }
    if (r.versionMismatch) { window.salon.update.check(); }
    if (r.unpaired && APP.info && APP.info.mode === 'client') showNet({ ok: false, unpaired: true, error: r.error });
    throw new Error(r.error);
  }
  return r.data;
}
async function tryCall(name, args, okMsg) {
  try { const d = await call(name, args); if (okMsg) toast(okMsg); return d; } catch (e) { toast(e.message); return undefined; }
}

/* ---------- icons ---------- */
const I = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  pos: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4M7 8h4M7 11h7"/>',
  sale: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
  out: '<path d="M12 15V3m0 0 4 4m-4-4L8 7"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  in: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  day: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
  grid: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.5h17M3.5 15h17M9.5 3.5v17M15 3.5v17"/>',
  pct: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  scale: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z"/>',
  tax: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M9.5 17l5-5M10 12.5h.01M14 16.5h.01"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  loan: '<path d="M3 10h18M5 10V7l7-4 7 4v3M6 10v7M10 10v7M14 10v7M18 10v7M3 20h18"/>',
  payroll: '<path d="M7 3h10v18H7z"/><path d="M10 7h4M10 11h4M10 15h2"/>',
  split: '<path d="M12 3v18M4 7h5M4 12h5M4 17h5M15 7h5M15 12h5M15 17h5"/>',
  scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5 20 17M8 16.5 20 7"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  qr: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v6h-6M17 20.5v-1"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  share: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M4 17l5-4 4 3 3-3 4 4"/>',
  pdf: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ret: '<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="m8 5-4 4 4 4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>',
  remote: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 10h6M13 8l2 2-2 2"/>',
  swap: '<path d="M7 4 3 8l4 4M3 8h13M17 20l4-4-4-4M21 16H8"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zm0 0c1.5-3 5-3.5 5-1.5S14 8 12 8z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
  brush: '<path d="M14.5 3.5 20.5 9.5 11 19a3 3 0 0 1-4.2 0L5 17.2a3 3 0 0 1 0-4.2z"/><path d="m9 9 6 6M4 20.5c1-.2 2-.8 2.5-1.7"/>',
  drop: '<path d="M12 3.5s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 4 16.5L2.8 13a1.5 1.5 0 0 1 2.7-1.2L8 15"/>',
  face: '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M9 15c1.7 1.3 4.3 1.3 6 0"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  wifi: '<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
};
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;

/* ---------- app state ---------- */
const APP = { me: null, settings: null, info: null, update: { state: 'idle' }, rtab: 'home', cash: 0 };

/* ---------- navigation ---------- */
const NAV = [
  { label: 'عام', items: [['home', 'لوحة المعلومات', 'home', 'view.home'], ['pos', 'نقطة البيع', 'pos', 'pos'], ['queue', 'الطابور والنداء', 'bell', 'pos'], ['invoices', 'الفواتير', 'sale', 'invoices'], ['customers', 'العملاء', 'people', 'pos']] },
  { label: 'الصندوق', items: [['cash', 'مجموع الكاش', 'cash', 'view.cash'], ['expenses', 'المصروفات', 'out', 'expenses'], ['vouchers', 'سندات القبض والصرف', 'in', 'expenses'], ['gifts', 'أرصدة الهدايا', 'gift', 'gifts']] },
  { label: 'التقارير', items: [['daily', 'التقرير اليومي', 'day', 'reports.daily'], ['monthly', 'التقرير الشهري', 'grid', 'reports.monthly'], ['nesbah', 'دخل البنات والنسبة', 'pct', 'reports.commission'],
    ['income', 'الدخل الشهري', 'chart', 'reports.income'], ['deduction', 'الخصومات والمصروفات', 'split', 'reports.income'], ['pnl', 'الربح والخسارة', 'scale', 'reports.pnl'],
    ['vat', 'تقرير الضريبة', 'tax', 'reports.vat'], ['sales', 'تقارير المبيعات', 'chart', 'reports.sales'], ['analytics', 'تحليل الأداء', 'chart', 'reports.sales']] },
  { label: 'الموظفات', items: [['staff', 'الموظفات والوثائق والإجازات', 'people', 'hr|staff.names'], ['attendance', 'الحضور والانصراف', 'clock', 'attendance'], ['advances', 'السلف', 'loan', 'hr'],
    ['payroll', 'مسير الرواتب', 'payroll', 'payroll'], ['paylists', 'رواتب البنك والكاش', 'split', 'payroll']] },
  { label: 'الخدمات والمخزون', items: [['services', 'الخدمات والأسعار', 'scissors', 'services|propose'], ['offers', 'العروض', 'tag', 'services'], ['stock', 'المنتجات والمشتريات', 'box', 'stock']] },
  { label: 'النظام', items: [['alerts', 'التنبيهات', 'bell', 'view.home|reminders|staff.names'], ['zatca', 'الفوترة الإلكترونية', 'qr', 'settings'], ['approvals', 'طلبات الاعتماد', 'check', 'approve|propose'], ['users', 'المستخدمون والسجل', 'lock', '*'], ['perms', 'الصلاحيات', 'shield', '*'], ['settings', 'الإعدادات والتحديث', 'gear', 'settings']] },
];
/* One colour per screen, the same everywhere (owner and cashier): the cashier knows where she is at a glance. */
const ROUTE_COLOR = { home: 8, pos: 1, queue: 4, invoices: 9, cash: 5, gifts: 5, expenses: 6, vouchers: 6,
  daily: 2, monthly: 2, nesbah: 2, income: 2, deduction: 2, pnl: 2, vat: 2, sales: 2, analytics: 2,
  staff: 10, attendance: 10, advances: 10, payroll: 10, paylists: 10, services: 3, offers: 3, stock: 3,
  alerts: 8, zatca: 8, approvals: 8, users: 8, perms: 8, settings: 8 };
const GROUP_COLOR = [1, 5, 2, 10, 3, 8], RIBBON_COLOR = { home: 1, cash: 5, staff: 10, reports: 2, sys: 8, help: 8 };
const rc = (r) => `var(--c${ROUTE_COLOR[r] || 8})`;
const ROUTES = {}; NAV.forEach((g) => g.items.forEach(([r, t, ic, perm]) => { ROUTES[r] = { t, ic, perm, g: g.label }; }));
function can(perm) {
  if (!perm || !APP.me) return !!APP.me;
  if (typeof isViewer === 'function' && isViewer() && VIEW_HIDE.has(perm)) return false;
  if (perm.includes('|')) return perm.split('|').some((x) => can(x));
  const p = APP.me.perms;
  return p.includes('*') || p.includes(perm) || (perm.startsWith('reports.') && p.includes('reports'));
}
function current() { return (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0]; }
function qs() { return new URLSearchParams((location.hash.split('?')[1]) || ''); }
function go(route, params) { location.hash = '#/' + route + (params ? '?' + new URLSearchParams(params) : ''); }

const RIBBON = [
  { id: 'home', t: 'الرئيسية', groups: [
    { l: 'البيع', c: [['go', 'pos', 'pos', 'نقطة البيع (F2)'], ['go', 'queue', 'bell', 'الطابور'], ['go', 'invoices', 'sale', 'الفواتير']] },
    { l: 'اليوم', c: [['go', 'daily', 'day', 'التقرير اليومي'], ['go', 'cash', 'cash', 'مجموع الكاش'], ['daysum', '', 'print', 'ملخص المبيعات'], ['newexp', '', 'out', 'مصروف (F4)']] },
    { l: 'متابعة', c: [['go', 'alerts', 'bell', 'التنبيهات'], ['go', 'home', 'home', 'لوحة المعلومات']] },
  ] },
  { id: 'cash', t: 'الصندوق', groups: [
    { l: 'تسجيل', c: [['newexp', '', 'out', 'مصروف'], ['newvoucher', 'receipt', 'in', 'سند قبض'], ['newvoucher', 'payment', 'out', 'سند صرف']] },
    { l: 'الكاش', c: [['go', 'cash', 'cash', 'مجموع الكاش'], ['handover', '', 'download', 'استلام وتصفير']] },
    { l: 'السجلات', c: [['go', 'expenses', 'out', 'المصروفات'], ['go', 'vouchers', 'in', 'السندات'], ['go', 'gifts', 'gift', 'الهدايا']] },
  ] },
  { id: 'staff', t: 'الموظفات', groups: [
    { l: 'الموظفات', c: [['go', 'staff', 'people', 'الموظفات'], ['newemp', '', 'plus', 'موظفة جديدة']] },
    { l: 'الدوام', c: [['go', 'attendance', 'clock', 'الحضور'], ['go', 'advances', 'loan', 'السلف']] },
    { l: 'الرواتب', c: [['go', 'payroll', 'payroll', 'مسير الرواتب'], ['go', 'paylists', 'split', 'بنك / كاش'], ['go', 'nesbah', 'pct', 'النسبة']] },
  ] },
  { id: 'reports', t: 'التقارير', groups: [
    { l: 'الموظفات', c: [['go', 'daily', 'day', 'اليومي'], ['go', 'monthly', 'grid', 'الشهري'], ['go', 'nesbah', 'pct', 'دخل ونسبة']] },
    { l: 'المالية', c: [['go', 'income', 'chart', 'الدخل'], ['go', 'deduction', 'split', 'الخصومات'], ['go', 'pnl', 'scale', 'الربح والخسارة'], ['go', 'vat', 'tax', 'الضريبة']] },
    { l: 'تحليل', c: [['go', 'sales', 'chart', 'المبيعات'], ['go', 'analytics', 'chart', 'تحليل الأداء']] },
  ] },
  { id: 'sys', t: 'النظام', groups: [
    { l: 'الإعداد', c: [['go', 'services', 'scissors', 'الخدمات والأسعار'], ['go', 'offers', 'tag', 'العروض'], ['go', 'stock', 'box', 'المنتجات'], ['go', 'settings', 'gear', 'الإعدادات']] },
    { l: 'الحماية', c: [['go', 'approvals', 'check', 'طلبات الاعتماد'], ['go', 'users', 'lock', 'المستخدمون'], ['go', 'perms', 'shield', 'الصلاحيات'], ['go', 'zatca', 'qr', 'فاتورة'], ['backup', '', 'download', 'نسخة احتياطية']] },
    { l: 'المظهر', c: [['theme', 'auto', 'gear', 'حسب الجهاز'], ['theme', 'dark', 'moon', 'داكن'], ['theme', 'light', 'sun', 'فاتح']] },
    { l: 'الجلسة', c: [['logout', '', 'swap', 'تبديل المستخدم'], ['help', '', 'help', 'المساعدة']] },
  ] },
  { id: 'help', t: 'مساعدة', groups: [
    { l: 'البيع', c: [['helptopic', '0', 'pos', 'إصدار فاتورة'], ['helptopic', '1', 'bell', 'الطابور'], ['helptopic', '7', 'gift', 'الهدايا']] },
    { l: 'الخدمات', c: [['helptopic', '2', 'scissors', 'تغيير الأسعار'], ['helptopic', '3', 'plus', 'إضافة خدمة'], ['helptopic', '4', 'home', 'في البيت'], ['helptopic', '10', 'tag', 'العروض']] },
    { l: 'الموظفات', c: [['helptopic', '5', 'people', 'إضافة كوافيرة'], ['helptopic', '6', 'clock', 'الحضور']] },
    { l: 'الإدارة', c: [['helptopic', '8', 'out', 'المصروفات'], ['helptopic', '9', 'box', 'المنتجات'], ['helptopic', '11', 'check', 'الاعتماد'], ['helptopic', '12', 'swap', 'المستخدمون'], ['helptopic', '13', 'shield', 'الصلاحيات'], ['helptopic', '14', 'print', 'الطباعة']] },
  ] },
];
const ROUTE_RTAB = { home: 'home', pos: 'home', invoices: 'home', alerts: 'home', cash: 'cash', expenses: 'cash', vouchers: 'cash', staff: 'staff', attendance: 'staff', advances: 'staff', payroll: 'staff', paylists: 'staff',
  daily: 'reports', monthly: 'reports', nesbah: 'reports', income: 'reports', deduction: 'reports', pnl: 'reports', vat: 'reports', sales: 'reports', services: 'sys', offers: 'sys', stock: 'sys', zatca: 'sys', users: 'sys', perms: 'sys', settings: 'sys', queue: 'home', gifts: 'cash', analytics: 'reports', approvals: 'sys' };

function themePref() { try { return localStorage.getItem('salon.theme') || 'auto'; } catch (e) { return 'auto'; } }
function setTheme(v) {
  try { localStorage.setItem('salon.theme', v); } catch (e) { /* ignore */ }
  if (v === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v;
  renderRibbon();
}

function renderNav(route) {
  $('#nav').innerHTML = NAV.map((g, gi) => {
    const items = g.items.filter(([, , , perm]) => can(perm));
    if (!items.length) return '';
    return `<div class="nav-group" style="--c:var(--c${GROUP_COLOR[gi] || 8})"><div class="nav-label">${g.label}</div>${items.map(([r, t, ic]) => `<a href="#/${r}" class="${r === route ? 'on' : ''}" style="--c:${rc(r)}">${svg(ic)}<span>${t}</span>${r === 'alerts' && APP.alertCount ? `<span class="count num">${APP.alertCount}</span>` : ''}${r === 'approvals' && APP.pending ? `<span class="count num">${APP.pending}</span>` : ''}</a>`).join('')}</div>`;
  }).join('');
}
function renderRibbon() {
  const rt = APP.rtab, route = current(), pref = themePref();
  $('#rb-tabs').innerHTML = RIBBON.map((r) => `<button role="tab" aria-selected="${r.id === rt}" class="${r.id === rt ? 'on' : ''}" style="--c:var(--c${RIBBON_COLOR[r.id] || 8})" data-act="rtab" data-id="${r.id}">${r.t}</button>`).join('');
  const R = RIBBON.find((r) => r.id === rt) || RIBBON[0];
  $('#rb-body').innerHTML = R.groups.map((g, gi) => {
    const cmds = g.c.filter(([act, arg]) => act !== 'go' || can(ROUTES[arg].perm));
    if (!cmds.length) return '';
    return `<div class="rb-group" style="--c:var(--c${((RIBBON.indexOf(R) + gi) % 8) + 1})"><div class="rb-cmds">${cmds.map(([act, arg, ic, t]) => {
      const on = (act === 'go' && arg === route) || (act === 'theme' && arg === pref);
      return `<button class="rb-btn ${on ? 'on' : ''}" data-act="${act}" data-arg="${arg}" title="${t}">${svg(ic)}<span>${t.replace(/ \(F\d\)$/, '')}</span></button>`;
    }).join('')}</div><div class="rb-label">${g.l}</div></div>`;
  }).join('');
}

let tabs = ['home'];
try { const t = JSON.parse(localStorage.getItem('salon.tabs') || 'null'); if (Array.isArray(t)) tabs = t.filter((r) => ROUTES[r]); } catch (e) { /* ignore */ }
if (!tabs.includes('home')) tabs.unshift('home');
function saveTabs() { try { localStorage.setItem('salon.tabs', JSON.stringify(tabs)); } catch (e) { /* ignore */ } }
function renderTabs(route) {
  tabs = tabs.filter((r) => can(ROUTES[r].perm));
  if (!tabs.includes(route)) { tabs.push(route); saveTabs(); }
  $('#doc-tabs').innerHTML = tabs.map((r) => `<div class="doc-tab ${r === route ? 'on' : ''}" style="--c:${rc(r)}" role="tab" tabindex="0" data-act="go" data-arg="${r}">${svg(ROUTES[r].ic)}<span>${ROUTES[r].t}</span>${r === 'home' ? '' : `<button class="x" data-act="closetab" data-arg="${r}" aria-label="إغلاق">${svg('x')}</button>`}</div>`).join('');
  const bar = $('#doc-tabs'), on = bar.querySelector('.doc-tab.on');
  if (on) { const b = bar.getBoundingClientRect(), r = on.getBoundingClientRect(); if (r.left < b.left) bar.scrollLeft -= (b.left - r.left) + 16; else if (r.right > b.right) bar.scrollLeft += (r.right - b.right) + 16; }
}
function renderStatus() {
  const u = APP.update, upd = u.state === 'ready' ? `<span><b>تحديث ${esc(u.next)} جاهز</b> <button class="btn sm ghost" data-act="installupd" style="height:20px">إعادة التشغيل</button></span>`
    : u.state === 'downloading' ? `<span>تنزيل التحديث <span class="num">${u.percent || 0}%</span></span>` : '';
  $('#statusbar').innerHTML = `<span><i class="dot"></i>جاهز</span><span>${svg('user')}${esc(APP.me.name)} · ${esc(APP.me.roleLabel)}</span>
    ${can('view.cash') ? `<span>الكاش في المحل <b class="num">${fmt(APP.cash)}</b></span>` : ''}${upd}<span class="grow"></span>
    <span class="hide-sm"><kbd>F2</kbd> بيع ${can('expenses') ? '<kbd>F4</kbd> مصروف ' : ''}<kbd>F9</kbd> إصدار</span>
    ${APP.info.mode === 'viewer' ? viewerStatusHtml() : ''}${APP.info.mode === 'client' ? `<span class="hide-sm">${svg('link')}متصل بالجهاز الرئيسي</span>` : APP.net && APP.net.share ? `<span class="hide-sm">${svg('wifi')}الجهاز الرئيسي · أجهزة متصلة <b class="num">${APP.net.clients || 0}</b></span>` : ''}
    <span class="hide-sm">الإصدار <span class="num">${esc(APP.info.version)}</span></span>`;
}

let renderSeq = 0;
/* Simple mode: the sale screen only, without ribbon, explorer or document tabs. */
const simpleMode = () => !!APP.me && APP.me.role !== 'owner' && can('ui.simple') && can('pos');
const SIMPLE_ROUTES = ['pos', 'queue', 'customers', 'attendance', 'invoices', 'expenses', 'services', 'offers', 'stock', 'staff', 'alerts', 'gifts', 'approvals', 'daily', 'monthly', 'cash'];
const SIMPLE_LABEL = { pos: 'البيع', queue: 'الطابور', attendance: 'الحضور', services: 'الخدمات والأسعار', offers: 'العروض', stock: 'المنتجات', staff: 'الموظفات', customers: 'العملاء', alerts: 'التنبيهات والتصاريح', approvals: 'طلبات الاعتماد' };
function simpleNav(route) {
  const items = SIMPLE_ROUTES.filter((r) => ROUTES[r] && can(ROUTES[r].perm));
  const sum = can('pos') ? `<button class="simple-sum" data-act="daysum">${svg('print')}<span>ملخص المبيعات</span></button>` : '';
  return items.length > 1 ? `<nav class="simple-nav">${sum}${items.map((r) => `<a href="#/${r}" class="${r === route ? 'on' : ''}" style="--c:${rc(r)}">${svg(ROUTES[r].ic)}<span>${SIMPLE_LABEL[r] || ROUTES[r].t}</span>${r === 'approvals' && APP.pending ? `<span class="count num">${APP.pending}</span>` : ''}</a>`).join('')}</nav>` : '';
}
function firstRoute() {
  if (simpleMode() || (!can('view.home') && can('pos'))) return 'pos';
  if (can('view.home')) return 'home';
  for (const g of NAV) for (const [r, , , perm] of g.items) if (can(perm)) return r;
  return 'pos';
}
async function render() {
  if (!APP.me) return;
  let route = current();
  if (!ROUTES[route] || !can(ROUTES[route].perm) || (simpleMode() && !SIMPLE_ROUTES.includes(route))) route = firstRoute();
  $('.app').classList.toggle('simple', simpleMode());
  $('.app').style.setProperty('--rc', rc(route));
  renderTools();
  if (ROUTE_RTAB[route] && APP.rtabFromRoute !== route) { APP.rtab = ROUTE_RTAB[route]; APP.rtabFromRoute = route; }
  const seq = ++renderSeq;
  renderNav(route); renderTabs(route); renderRibbon();
  const t = ROUTES[route].t, s = APP.settings;
  $('#brand-name').textContent = s.shopName;
  $('#brand-mark').textContent = (s.shopName.replace(/^(صالون|مشغل|محل)\s*/, '').replace(/^ال/, '').trim()[0] || 'ص');
  $('#tb-title').innerHTML = `<span data-keep-lang>${esc(s.shopName)}</span>  ·  ${esc(s.branch)}  ·  ${esc(t)}`;
  $('#side-date').textContent = fmtDate(todayISO());
  document.title = `${s.shopName} | ${t}`;
  let html;
  try { html = await (PAGES[route] || PAGES.home)(); } catch (e) { html = `<div class="head"><div><h1>${t}</h1></div></div><div class="card"><div class="empty">${esc(e.message)}</div></div>`; }
  if (seq !== renderSeq) return;
  $('#page').innerHTML = (simpleMode() ? simpleNav(route) : '') + tempBand() + (APP.me.demo && route !== 'pos' && !simpleMode() ? `<div class="demo-band"><span>بيانات تجريبية: الأسماء والأرقام وهمية للعرض فقط.</span>${APP.me.role === 'owner' ? '<button class="btn" data-act="golive">بدء التشغيل الفعلي</button>' : ''}</div>` : '') + html;
  $$('#page .head p').forEach((p) => { p.title = p.textContent; });
  if (AFTER[route]) AFTER[route]();
  APP.dirty = false;
  refreshCash();
}
async function refreshCash() {
  if (!can('view.cash')) { APP.cash = 0; renderStatus(); return; }
  try { APP.cash = (await call('cashStatus')).balance; } catch (_) { /* ignore */ }
  renderStatus();
}
window.addEventListener('hashchange', () => { render(); $('#view').scrollTop = 0; });

/* ---------- dialogs and toast ---------- */
const dlg = $('#dlg');
function openDialog(title, body, foot, cls = '') {
  dlg.className = cls;
  dlg.innerHTML = `<div class="dlg"><div class="dlg-h"><div class="dlg-t"><h3>${title}</h3></div><button class="icon-btn" data-act="closedlg" aria-label="إغلاق">${svg('x')}</button></div>
    <div class="dlg-b">${body}<div class="err" id="dlg-err"></div></div>${foot ? `<div class="dlg-f">${foot}</div>` : ''}</div>`;
  if (!dlg.open) dlg.showModal();
  const f = dlg.querySelector('input:not([type=checkbox]):not([readonly]),select'); if (f) f.focus();
}
function closeDialog() { if (dlg.open) dlg.close(); }
function dlgErr(msg) { const e = $('#dlg-err'); if (e) { e.textContent = msg; e.classList.add('show'); } else toast(msg); }
function formData(root = dlg) {
  const o = {};
  $$('[name]', root).forEach((el) => { o[el.name] = el.type === 'checkbox' ? el.checked : el.value; });
  return o;
}
let tt; function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800); }
function confirmBox(title, text, okLabel = 'تأكيد') {
  return new Promise((resolve) => {
    openDialog(title, `<p style="margin:0">${text}</p>`, `<button class="btn ink" id="cf-ok">${okLabel}</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    $('#cf-ok').onclick = () => { closeDialog(); resolve(true); };
    dlg.addEventListener('close', () => resolve(false), { once: true });
  });
}

/* ---------- login ---------- */
let loginSel = null, pin = '';
async function showLogin() {
  APP.me = null; clearTimeout(idleT);
  $('.app').classList.add('locked'); $('#login').hidden = false; renderTools();
  const users = await call('loginUsers');
  if (!loginSel || !users.find((u) => u.id === loginSel)) loginSel = users[0] && users[0].id;
  const s = APP.settings, ROLE = { owner: 'المالك', manager: 'المدير', cashier: 'الكاشير' };
  $('#login').innerHTML = `<div class="login-card">
    <div class="login-hero"><div><h1>${esc(s.shopName)}</h1><p>${esc(s.branch)}</p></div>
      <div class="meta"><span>نقطة البيع والفوترة الإلكترونية والموارد البشرية</span><span>الإصدار <span class="num">${esc(APP.info.version)}</span> · <span class="num">${fmtDate(todayISO())}</span></span></div></div>
    <div class="login-form"><h2>تسجيل الدخول</h2>
      <div class="users">${users.map((u) => `<button data-act="pickuser" data-arg="${u.id}" class="${u.id === loginSel ? 'on' : ''}"><b>${esc(u.name)}</b>${u.name !== ROLE[u.role] ? `<small>${ROLE[u.role]}</small>` : ''}</button>`).join('')}</div>
      <div class="pin" id="pin">${'<i></i>'.repeat(6)}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '←'].map((k) => `<button data-act="key" data-arg="${k}">${k === '←' ? svg('chevL') : k === 'C' ? 'مسح' : k}</button>`).join('')}</div>
      <button class="btn ink login-go" data-act="loginsubmit">دخول</button>
      <div class="err" id="login-err"></div>
      ${APP.info.mode === 'viewer' ? viewerLoginHtml() : ''}${APP.info.mode === 'client' ? `<div class="faint small login-dev">${svg('link')}جهاز فرعي متصل بالجهاز الرئيسي <span class="num" dir="ltr">${esc(APP.info.host || '')}</span></div>` : ''}</div></div>`;
  paintPin();
}
const PIN_LEN = 6;
function paintPin() { const el = $('#pin'); if (!el) return; const n = Math.max(PIN_LEN, pin.length); el.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < pin.length ? 'f' : ''}"></i>`).join(''); }
/* A 6-digit PIN signs in on the sixth digit. An old 4-digit PIN signs in by itself after a short pause
   (owner's note, 27 Nov: he typed 0000 and thought it was refused). A failed pause-attempt says nothing
   and keeps the digits, so a 6-digit user who stops after four is not disturbed. */
let pinPause = null;
function pinTyped() {
  paintPin(); clearTimeout(pinPause);
  if (pin.length >= PIN_LEN) { tryLogin(); return; }
  if (pin.length === 4) { const at = pin; pinPause = setTimeout(() => { if (pin === at && !APP.me) tryLogin({ quiet: true }); }, 900); }
}
let loginBusy = false;
async function tryLogin({ quiet } = {}) {
  if (loginBusy) return; loginBusy = true;
  const typed = pin;
  try {
    APP.me = await call('login', { id: loginSel, pin: typed });
    pin = ''; $('#login').hidden = true; $('.app').classList.remove('locked');
    APP.settings = await call('getSettings');
    if (APP.me.weakPin) await forcePinChange();
    APP.pending = await call('pendingCount').catch(() => 0);
    registerData();
    if (!ROUTES[current()] || !can(ROUTES[current()].perm) || simpleMode()) location.hash = '#/' + firstRoute();
    await refreshAlerts(); render(); idleReset();
    setTimeout(expiryAlarm, 1500);
  } catch (e) {
    if (quiet && !/انتظر/.test(e.message)) return; // keep the digits: maybe she is still typing a 6-digit PIN
    pin = ''; paintPin(); if ($('#login-err')) $('#login-err').textContent = e.message;
  } finally { loginBusy = false; }
}
/* A PIN shorter than 6 digits must be replaced before working. */
function forcePinChange() {
  return new Promise((resolve) => {
    openDialog('اختر رمزاً سرياً جديداً', `<p style="margin:0">دخلتَ برمزك القديم من 4 أرقام. لحماية حسابك أصبح الرمز السري <b>6 أرقام</b>، فاختر رمزاً جديداً لا يتكرر ولا يتسلسل (مثل 111111 أو 123456). بعدها تدخل بالرمز الجديد دائماً.</p>
      <div class="form-grid"><div class="field span2"><label>الرمز الجديد</label><input class="input num" dir="ltr" type="password" inputmode="numeric" maxlength="6" id="np1" autocomplete="off"></div><div class="field span2"><label>أعد كتابته</label><input class="input num" dir="ltr" type="password" inputmode="numeric" maxlength="6" id="np2" autocomplete="off"></div></div>`,
    `<button class="btn ink" id="np-ok">حفظ الرمز</button>`);
    dlg.querySelector('[data-act="closedlg"]').remove();
    const block = (e) => e.preventDefault(); dlg.addEventListener('cancel', block);
    $('#np-ok').onclick = async () => {
      const a = $('#np1').value, b = $('#np2').value;
      if (a !== b) { dlgErr('الرمزان غير متطابقين'); return; }
      try { await call('changePin', { userId: APP.me.id, pin: a }); dlg.removeEventListener('cancel', block); closeDialog(); APP.me.weakPin = false; toast('حُفظ الرمز الجديد'); resolve(); } catch (e) { dlgErr(e.message); }
    };
  });
}
/* Expiry alarm: iqama, health and work cards, passports, the commercial registration and every licence.
   From N days before (3 by default) it pops up once a day for whoever signs in, until the new date is entered. */
function localDay() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function beep() {
  try { const a = new AudioContext(); [0, 0.35].forEach((t) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + 0.2); }); setTimeout(() => a.close(), 1200); } catch (_) { /* no sound device */ }
}
async function expiryAlarm() {
  if (!APP.me || dlg.open || document.querySelector('#login:not([hidden])')) return;
  const key = `salon.alarm.${localDay()}.${APP.me.id}`;
  try { if (localStorage.getItem(key)) return; } catch (_) { return; }
  const n = Math.max(0, +(APP.settings || {}).alarmDays || 3);
  let list = [];
  try { list = (await call('alerts')).filter((a) => (a.kind === 'doc' || a.kind === 'reminder') && a.days != null && a.days <= n); } catch (_) { return; }
  if (!list.length || dlg.open) return;
  try { localStorage.setItem(key, '1'); } catch (_) { /* ignore */ }
  const left = (d) => (d < 0 ? 'منتهية' : d === 0 ? 'تنتهي اليوم' : `${d} يوم`);
  openDialog('تنبيه: وثائق تنتهي قريباً', `<p style="margin:0 0 10px">هذه الوثائق انتهت أو تنتهي خلال ${n} أيام. جدّديها ثم اكتبي التاريخ الجديد.</p>
    ${tbl([['البند'], ['الموظفة'], ['التاريخ'], ['المتبقي', 'n']], list.map((a) => `<tr><td><b>${esc(a.what)}</b>${a.ref ? ` <span class="faint num" dir="ltr">${esc(a.ref)}</span>` : ''}</td><td>${esc(a.who)}</td><td class="num">${fmtDate(a.date)}</td><td class="n"><span class="lv ${a.days < 0 ? 'expired' : 'red'}">${left(a.days)}</span></td></tr>`))}`,
    `${can('view.home|reminders|staff.names') ? '<button class="btn ink" id="al-go">فتح التنبيهات</button>' : ''}<button class="btn ghost" data-act="closedlg">تم</button>`);
  const go = $('#al-go'); if (go) go.onclick = () => { closeDialog(); location.hash = '#/alerts'; };
  beep();
}
setInterval(() => { expiryAlarm(); }, 30 * 60000);
async function refreshAlerts() { try { APP.alertCount = (await call('alerts')).filter((a) => a.level !== 'ok').length; } catch (_) { APP.alertCount = 0; } }

/* ---------- printing ---------- */
async function printJobs(jobs, opts) {
  const r = await window.salon.print(jobs, opts);
  if (r.error) toast('تعذّرت الطباعة: ' + r.error); else if (opts && opts.pdf !== undefined) toast('حُفظ الملف');
  return r;
}
function printReport(title, sub, bodyHtml, name, pdf) {
  return printJobs([{ width: 'a4', name: name || title, html: Print.a4(title, sub, bodyHtml, APP.settings) }], pdf ? { pdf: '' } : undefined);
}
/* The report as a picture, for WhatsApp. */
async function imageReport(title, sub, bodyHtml) {
  const r = await window.salon.print([{ width: 'a4', name: `${title} ${sub || ''}`.trim(), html: Print.a4(title, sub, bodyHtml, APP.settings) }], { image: true });
  if (r.error) toast('تعذّر تجهيز الصورة: ' + r.error);
  else toast(r.data && r.data[0] && r.data[0].file ? 'حُفظت الصورة ونُسخت. افتح واتساب واضغط Ctrl+V' : 'نُسخت الصورة. افتح واتساب واضغط Ctrl+V');
  return r;
}
/* Windows' own dialog cannot preview this app's pages, so every report opens here first. */
function previewReport(title, sub, bodyHtml, name) {
  const html = Print.a4(title, sub, bodyHtml, APP.settings);
  openDialog(`معاينة الطباعة · ${esc(title)}`, `<div class="a4-prev"><iframe title="معاينة" id="a4-frame"></iframe></div>`,
    `<button class="btn ink" id="pv-print">${svg('print')}طباعة</button><button class="btn" id="pv-pdf">${svg('pdf')}حفظ PDF</button><button class="btn" id="pv-img">${svg('share')}صورة للواتساب</button><span class="spacer"></span><button class="btn ghost" data-act="closedlg">إغلاق</button>`, 'wide preview');
  const fr = $('#a4-frame'); fr.srcdoc = html;
  fr.onload = () => { try { fr.style.height = (fr.contentDocument.documentElement.scrollHeight + 10) + 'px'; } catch (_) { /* ignore */ } };
  $('#pv-print').onclick = () => printReport(title, sub, bodyHtml, name, false);
  $('#pv-pdf').onclick = () => printReport(title, sub, bodyHtml, name, true);
  $('#pv-img').onclick = () => imageReport(title, sub, bodyHtml);
}

/* ---------- actions ---------- */
const ACTIONS = {
  go: (el) => go(el.dataset.arg),
  rtab: (el) => { APP.rtab = el.dataset.id; renderRibbon(); },
  closetab: (el, e) => { e.stopPropagation(); const r = el.dataset.arg; tabs = tabs.filter((x) => x !== r); saveTabs(); if (current() === r) go(tabs[tabs.length - 1] || 'home'); else renderTabs(current()); },
  theme: (el) => setTheme(el.dataset.arg),
  closedlg: () => closeDialog(),
  pickuser: (el) => { loginSel = +el.dataset.arg; pin = ''; $$('.users button').forEach((b) => b.classList.toggle('on', b === el)); paintPin(); $('#login-err').textContent = ''; },
  key: (el) => {
    const k = el.dataset.arg;
    if (k === 'C') pin = ''; else if (k === '←') pin = pin.slice(0, -1); else if (pin.length < 8) pin += k;
    pinTyped();
  },
  lang: () => setLang(I18N.lang === 'en' ? 'ar' : 'en'),
  loginsubmit: () => { if (pin.length >= 4) tryLogin(); else $('#login-err').textContent = 'اكتب الرمز السري'; },
  helptopic: (el) => showHelp(+el.dataset.arg),
  /* updates window: checks at once, shows progress, and installs when ready (any signed-in user) */
  updates: () => {
    openDialog('التحديثات', `<div class="spread"><span>الإصدار الحالي</span><b class="num">${esc(APP.info.version)}</b></div><div class="upd-box" style="margin-top:12px;display:flex;flex-direction:column;gap:10px"></div>
      <p class="faint small" style="margin:12px 0 0">البرنامج يفحص التحديثات وينزّلها بنفسه عند التشغيل وكل 6 ساعات. عند الجاهزية اضغطي «تثبيت الآن وإعادة التشغيل»، أو أغلقي البرنامج وافتحيه من جديد. البيانات لا تتأثر بالتحديث.</p>`,
      `<button class="btn" data-act="checkupd">${svg('refresh')}التحقق من التحديثات</button><button class="btn ghost" data-act="closedlg">إغلاق</button>`);
    if (AFTER.settingsUpdate) AFTER.settingsUpdate();
    if (!['downloading', 'ready', 'checking'].includes((APP.update || {}).state)) ACTIONS.checkupd();
  },
  logout: async () => { await call('logout').catch(() => {}); APP.me = null; closeLock(); dlg.open && closeDialog(); $('.app').classList.remove('simple'); $('#tb-tools').innerHTML = ''; showLogin(); },
  help: () => showHelp(),
  backup: async () => { if (await window.salon.backup()) toast('حُفظت النسخة الاحتياطية'); },
  installupd: async () => { const r = await window.salon.update.install(); if (r && r.error) toast(r.error); },
  golive: async () => {
    if (!await confirmBox('بدء التشغيل الفعلي', 'سيُحذف كل ما في البيانات التجريبية من فواتير ومصروفات وحضور وسلف ورواتب، ويبدأ ترقيم الفواتير وسلسلة الهيئة من جديد. تبقى الخدمات والأسعار والموظفات والإعدادات. هل تريد المتابعة؟', 'ابدأ التشغيل الفعلي')) return;
    if (await tryCall('startLive', { keepStaff: true }, 'بدأ التشغيل الفعلي')) { APP.me = await call('me'); render(); }
  },
};
document.addEventListener('click', (e) => {
  const w = e.target.closest('[data-win]'); if (w) { window.salon.win(w.dataset.win); return; }
  const el = e.target.closest('[data-act]');
  if (el && ACTIONS[el.dataset.act]) { e.preventDefault(); ACTIONS[el.dataset.act](el, e); }
});
document.addEventListener('keydown', (e) => {
  if (lockDlg.open) return; // the lock window has its own keys
  if (!APP.me) {
    if (!$('#login') || $('#login').hidden) return;
    if (/^\d$/.test(e.key) && pin.length < 8) { pin += e.key; pinTyped(); }
    else if (e.key === 'Backspace') { pin = pin.slice(0, -1); paintPin(); }
    else if (e.key === 'Enter' && pin.length >= 4) tryLogin();
    return;
  }
  if (e.key === 'F2') { e.preventDefault(); go('pos'); }
  if (e.key === 'F4' && can('expenses')) { e.preventDefault(); ACTIONS.newexp(); }
  if (e.key === 'Enter' && e.target.closest('.doc-tab')) e.target.click();
});
document.addEventListener('dblclick', (e) => { if (e.target.closest('.titlebar') && !e.target.closest('button')) window.salon.win('max'); });

/* ---------- titlebar tools: live day, date and time; help; switch user ---------- */
function clockText() {
  const d = new Date(), iso = todayISO();
  return `${dayName(iso)} <span class="num">${fmtDate(iso)}</span> <span class="num">${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</span>`;
}
const langBtn = () => `<button class="tb-btn tb-lang" data-act="lang" title="${I18N.lang === 'en' ? 'العربية' : 'English'}" data-keep-lang>${svg('globe')}<span>${I18N.lang === 'en' ? 'عربي' : 'English'}</span></button>`;
function updBtn() {
  const u = APP.update || {}, ready = u.state === 'ready';
  const t = ready ? `تحديث ${esc(u.next || '')} جاهز` : u.state === 'downloading' ? `تنزيل التحديث ${u.percent || 0}%` : 'التحديثات';
  return `<button class="tb-btn${ready ? ' tb-upd' : ''}" data-act="updates" title="التحديثات">${svg('refresh')}<span>${t}</span></button>`;
}
function renderTools() {
  const sup = `<button class="tb-btn" data-act="support" title="الدعم عن بُعد">${svg('remote')}<span>الدعم عن بُعد</span></button>`;
  if (!APP.me) { $('#tb-tools').innerHTML = langBtn() + sup; return; }
  $('#tb-tools').innerHTML = `${langBtn()}<span class="tb-clock" id="tb-clock">${clockText()}</span>
    <span class="tb-user">${svg('user')}${esc(APP.me.name)}</span>
    <button class="tb-btn" data-act="logout" title="تبديل المستخدم">${svg('swap')}<span>تبديل المستخدم</span></button>
    ${sup}${updBtn()}
    <button class="tb-btn" data-act="help" title="المساعدة">${svg('help')}<span>مساعدة</span></button>`;
}
setInterval(() => { const c = $('#tb-clock'); if (c) c.innerHTML = clockText(); $$('[data-clock]').forEach((el) => { el.innerHTML = clockText(); }); }, 10000);

/* ---------- boot ---------- */
const PAGES = {}, AFTER = {};
async function boot() {
  I18N.start();
  APP.info = await window.salon.info();
  window.salon.update.on((s) => { const was = (APP.update || {}).state; APP.update = s; if (APP.me) { renderStatus(); if (was !== s.state || s.state === 'downloading') renderTools(); } if (AFTER.settingsUpdate) AFTER.settingsUpdate(); });
  APP.update = await window.salon.update.state();
  if (!APP.info.mode) { showSetup(); return; }
  if (APP.info.mode === 'viewer') {
    document.body.classList.add('viewer');
    await viewerLoad();
    window.salon.viewer.on((st) => { APP.viewer = st; if (APP.me) renderStatus(); });
    setInterval(async () => { await viewerLoad(); if (APP.me) renderStatus(); }, 60000); // keeps «قبل N دقيقة» true
  }
  window.salon.onLive(onLive);
  window.salon.onNet(showNet);
  try { APP.settings = await call('getSettings'); } catch (e) { APP.settings = { shopName: 'نظام الصالون', branch: '', vatRate: 0.15 }; showNet({ ok: false, error: e.message }); }
  try { APP.net = (await window.salon.net.status()).data; } catch (_) { /* ignore */ }
  registerData();
  showLogin();
}

/* ---------- language ---------- */
function setLang(l) {
  I18N.set(l);
  if (lockDlg.open) paintLock();
  if (APP.me) { render(); renderStatus(); } else if (APP.info && APP.info.mode) showLogin(); else showSetup();
  renderTools();
}
/* Names that come from the data (services, categories, options) get their English name when there is one. */
async function registerData() {
  try {
    const sv = await call('listServices', true);
    sv.forEach((x) => { if (x.name_en) I18N.phrase(x.name, x.name_en); });
  } catch (_) { /* not signed in yet: done again after login */ }
}

/* ---------- live changes from the other device ---------- */
const LIVE_ROUTES = new Set(['pos', 'queue', 'approvals', 'attendance', 'home', 'invoices', 'cash', 'expenses', 'daily', 'gifts', 'alerts', 'zatca']);
let liveT = null;
function onLive(evt) {
  if (!APP.me) return;
  clearTimeout(liveT);
  liveT = setTimeout(async () => {
    APP.pending = await call('pendingCount').catch(() => APP.pending);
    if (evt && /Service|Settings|Permissions|TempPerm/.test(evt.name)) { APP.settings = await call('getSettings').catch(() => APP.settings); registerData(); }
    if (evt && evt.name === 'viewerRefresh') { await viewerLoad(); APP.settings = await call('getSettings').catch(() => APP.settings); renderStatus(); APP.dirty = true; if (!dlg.open && !lockDlg.open) { render(); return; } }
    APP.dirty = true; liveRefresh();
  }, 350);
}
/* Never redraw under someone's hands: wait for the window to close and the typing to stop. */
function liveRefresh() {
  if (!APP.dirty || !APP.me || lockDlg.open) return;
  const a = document.activeElement;
  if (dlg.open || (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))) { setTimeout(liveRefresh, 1500); return; }
  if (current() === 'pos' && typeof paintPos === 'function') { APP.dirty = false; posRefreshLoad(); renderNav(current()); return; }
  if (LIVE_ROUTES.has(current())) render(); else { APP.dirty = false; renderNav(current()); if (simpleMode()) render(); }
}

/* ---------- link to the main device (second device only) ---------- */
function showNet(st) {
  let bar = $('#netbar');
  if (!bar) { bar = document.createElement('div'); bar.id = 'netbar'; bar.className = 'netbar'; document.body.appendChild(bar); }
  if (st && st.ok) { if (!bar.hidden) toast('عاد الاتصال بالجهاز الرئيسي'); bar.hidden = true; if (APP.me) { APP.dirty = true; liveRefresh(); } return; }
  bar.hidden = false;
  bar.innerHTML = `${svg('wifi')}<span>${esc((st && st.error) || 'انقطع الاتصال بالجهاز الرئيسي. يعاد الاتصال تلقائياً كل ثوانٍ.')}</span>${st && st.unpaired ? '<button class="btn sm" data-act="netforget">ربط من جديد</button>' : ''}`;
}

/* ---------- idle lock (owner's note, 27 Nov: the cashier leaves the counter) ---------- */
const lockDlg = document.createElement('dialog'); lockDlg.id = 'lockdlg'; lockDlg.className = 'lockdlg';
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(lockDlg));
lockDlg.addEventListener('cancel', (e) => e.preventDefault());
let idleT = null, lockPin = '';
function idleReset() {
  clearTimeout(idleT);
  const m = +((APP.settings || {}).lockMinutes ?? 5);
  if (!APP.me || !(m > 0) || lockDlg.open) return;
  idleT = setTimeout(lockNow, m * 60000);
}
['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'].forEach((ev) => document.addEventListener(ev, () => { if (!lockDlg.open) idleReset(); }, { passive: true, capture: true }));
function lockNow() {
  if (!APP.me || lockDlg.open) return;
  lockPin = ''; paintLock();
  lockDlg.showModal(); // a second modal window sits above any open window
}
function paintLock() {
  lockDlg.innerHTML = `<div class="lock-card">${svg('lock')}<h2>الشاشة مقفلة</h2><p class="faint">${esc(APP.me ? APP.me.name : '')} · اكتب رمزك السري للمتابعة</p>
    <div class="pin" id="lpin">${Array.from({ length: Math.max(6, lockPin.length) }, (_, i) => `<i class="${i < lockPin.length ? 'f' : ''}"></i>`).join('')}</div>
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '←'].map((k) => `<button data-lk="${k}">${k === '←' ? svg('chevL') : k === 'C' ? 'مسح' : k}</button>`).join('')}</div>
    <div class="err" id="lock-err"></div>
    <div class="lock-foot"><button class="btn ghost" data-lk="switch">${svg('swap')}تبديل المستخدم</button>${langBtn().replace('tb-btn', 'btn ghost')}</div></div>`;
}
async function lockTry({ quiet } = {}) {
  const typed = lockPin;
  try { await call('verifyPin', { pin: typed }); closeLock(); if (APP.dirty) liveRefresh(); }
  catch (e) { if (quiet && !/انتظر/.test(e.message)) return; lockPin = ''; paintLock(); $('#lock-err', lockDlg).textContent = e.message; }
}
let lockPause = null;
function lockTyped() {
  paintLock(); clearTimeout(lockPause);
  if (lockPin.length >= 6) lockTry();
  else if (lockPin.length === 4) { const at = lockPin; lockPause = setTimeout(() => { if (lockPin === at) lockTry({ quiet: true }); }, 900); }
}
function closeLock() { if (lockDlg.open) lockDlg.close(); lockPin = ''; idleReset(); }
lockDlg.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lk],[data-act="lang"]'); if (!b) return;
  if (b.dataset.act === 'lang') { ACTIONS.lang(); return; }
  const k = b.dataset.lk;
  if (k === 'switch') { closeLock(); ACTIONS.logout(); return; }
  if (k === 'C') lockPin = ''; else if (k === '←') lockPin = lockPin.slice(0, -1); else if (lockPin.length < 8) lockPin += k;
  lockTyped();
});
// on the whole document: each key repaints the card, so focus does not stay inside the lock window
document.addEventListener('keydown', (e) => {
  if (!lockDlg.open) return;
  e.stopPropagation();
  if (/^\d$/.test(e.key) && lockPin.length < 8) { lockPin += e.key; lockTyped(); e.preventDefault(); }
  else if (e.key === 'Backspace') { lockPin = lockPin.slice(0, -1); paintLock(); e.preventDefault(); }
  else if (e.key === 'Enter' && lockPin.length >= 4) { lockTry(); e.preventDefault(); }
  else if (e.key !== 'Tab') e.preventDefault();
}, true);

/* ---------- first run on a computer without data ---------- */
async function showSetup(step = 'choose', found) {
  $('.app').classList.add('locked'); $('#login').hidden = false; renderTools();
  const card = (act, ic, t, d) => `<button class="setup-opt" data-act="${act}">${svg(ic)}<b>${t}</b><span>${d}</span></button>`;
  let body;
  if (step === 'choose') {
    body = `<h2>إعداد هذا الجهاز</h2><p class="faint">اختر مرة واحدة فقط. يمكن تغييرها لاحقاً من الإعدادات.</p>
      <div class="setup-opts">${card('setupconnect', 'link', 'جهاز فرعي (المدير أو كاشير ثانٍ)', 'يعمل على بيانات الجهاز الرئيسي في المحل نفسها، عبر شبكة المحل.')}
      ${card('setuphost', 'home', 'الجهاز الرئيسي (جديد)', 'تُحفظ البيانات على هذا الجهاز، ويبدأ ببيانات تجريبية.')}
      ${card('setupcloud', 'cloud', 'استرجاع من السحابة', 'برمز الاسترجاع وكلمة سر التشفير من الجهاز السابق: يصبح هذا الجهاز هو الرئيسي ببياناته.')}
      ${card('setuprestore', 'download', 'استعادة من ملف نسخة احتياطية', 'ملف salon-backup.db من جهاز سابق: يصبح هذا الجهاز هو الرئيسي ببياناته.')}
      ${card('setupviewer', 'eye', 'جهاز عرض فقط (المالك أو المدير)', 'يعرض بيانات المحل من النسخ السحابية من أي مكان، وبنفس رموز الدخول. لا يبيع ولا يعدّل.')}</div>`;
  } else {
    const list = found || [];
    body = `<h2>الربط بالجهاز الرئيسي</h2>
      <ol class="setup-steps"><li>على الجهاز الرئيسي: النظام ← الإعدادات ← «الأجهزة»، فعّل «السماح بجهاز آخر» ثم اضغط «رمز ربط جديد».</li><li>اختر الجهاز الرئيسي هنا، واكتب رمز الربط المكوّن من 6 أرقام.</li></ol>
      <div class="field"><label>الجهاز الرئيسي</label>${list.length ? `<div class="setup-found">${list.map((h, i) => `<label class="check"><input type="radio" name="host" value="${esc(h.host)}" ${i === 0 ? 'checked' : ''}> <b>${esc(h.shop || '')}</b> <span class="faint num" dir="ltr">${esc(h.name || '')} · ${esc(h.host)}</span></label>`).join('')}</div>` : '<div class="faint small">لم يُعثر على جهاز رئيسي تلقائياً. اكتب عنوانه كما يظهر في إعداداته.</div>'}
        <input class="input num" dir="ltr" id="setup-host" placeholder="192.168.1.10" ${list.length ? 'hidden' : ''}></div>
      <div class="field"><label>رمز الربط</label><input class="input num" dir="ltr" id="setup-code" inputmode="numeric" maxlength="6" autocomplete="off"></div>
      <div class="err" id="setup-err"></div>
      <div class="setup-go"><button class="btn ink" data-act="setuppair">${svg('link')}ربط</button><button class="btn" data-act="setupconnect">${svg('refresh')}بحث مرة أخرى</button>${list.length ? '<button class="btn ghost" data-act="setupmanual">كتابة العنوان</button>' : ''}<button class="btn ghost" data-act="setupback">رجوع</button></div>`;
  }
  $('#login').innerHTML = `<div class="login-card setup"><div class="login-hero"><div><h1>نظام الصالون</h1><p>الإصدار <span class="num">${esc(APP.info.version)}</span></p></div>
    <div class="meta"><span>جهاز: <span class="num" dir="ltr">${esc(APP.info.computer || '')}</span></span><span>${langBtn().replace('tb-btn', 'btn ghost')}</span></div></div><div class="login-form">${body}</div></div>`;
}
Object.assign(ACTIONS, {
  setupconnect: async () => { $('#login .login-form').innerHTML = `<p class="faint">${svg('wifi')} جارٍ البحث عن الجهاز الرئيسي في شبكة المحل…</p>`; const r = await window.salon.setup.discover(); showSetup('connect', (r && r.data) || []); },
  setupmanual: () => { $('#setup-host').hidden = false; $$('[name="host"]').forEach((i) => { i.checked = false; }); $('#setup-host').focus(); },
  setupback: () => showSetup('choose'),
  setuppair: async () => {
    const picked = $$('[name="host"]').find((i) => i.checked), host = (picked ? picked.value : $('#setup-host').value).trim(), code = $('#setup-code').value.trim();
    const err = (m) => { $('#setup-err').textContent = m; };
    if (!host) return err('اختر الجهاز الرئيسي أو اكتب عنوانه');
    if (!/^\d{6}$/.test(code)) return err('رمز الربط 6 أرقام');
    err('جارٍ الربط…');
    const r = await window.salon.setup.connect(host, code);
    if (r.error) err(r.error); else err('تم الربط. يُعاد تشغيل البرنامج…');
  },
  setuphost: async () => { if (await confirmBox('الجهاز الرئيسي', 'سيحفظ هذا الجهاز بيانات المحل ويبدأ ببيانات تجريبية. إذا كان في المحل جهاز رئيسي يعمل فاختر «جهاز فرعي» بدلاً من ذلك.', 'متابعة')) { const r = await window.salon.setup.host(); if (r.error) toast(r.error); } },
  setuprestore: async () => { const r = await window.salon.setup.restore(); if (r && r.error) toast(r.error); },
  netforget: async () => {
    if (!await confirmBox('ربط من جديد', 'سيُلغى ربط هذا الجهاز بالجهاز الرئيسي ويعود لشاشة الإعداد. البيانات على الجهاز الرئيسي لا تتأثر.', 'إلغاء الربط')) return;
    const r = await window.salon.net.forget(); if (r && r.error) toast(r.error);
  },
});
window.addEventListener('DOMContentLoaded', boot);

/* ---------- remote support (AnyDesk): for everyone, also before sign-in ---------- */
function supportDialog() {
  openDialog('الدعم عن بُعد', `<p style="margin:0 0 8px">يفتح برنامج AnyDesk ليتصل المبرمج بهذا الجهاز ويساعدك.</p>
    <ol class="sup-steps"><li>اضغط «تشغيل».</li><li>تظهر نافذة AnyDesk وفيها رقم هذا الجهاز. اقرأ الرقم للمبرمج.</li>
    <li>عندما يظهر طلب الاتصال اضغط «قبول». ينتهي الاتصال متى أغلقت نافذة AnyDesk.</li></ol>
    <p class="faint small">أول مرة يُنزَّل البرنامج من موقع AnyDesk (حوالي 9 ميجابايت) ويحتاج اتصال إنترنت، ويُتحقق من توقيعه قبل كل تشغيل.</p>
    <div id="sup-st" class="sup-st" aria-live="polite"></div>`,
  `<button class="btn ink" id="sup-go" data-act="supportgo">${svg('remote')}تشغيل</button><button class="btn ghost" id="sup-site" data-act="supportsite" hidden>فتح موقع AnyDesk</button><button class="btn ghost" data-act="closedlg">إغلاق</button>`);
}
let supBusy = false;
window.salon.support.onProgress((pct) => { const st = $('#sup-st'); if (st && supBusy) st.textContent = `جارٍ تنزيل AnyDesk ${pct}%`; });
Object.assign(ACTIONS, {
  support: () => supportDialog(),
  supportsite: () => window.salon.support.site(),
  supportgo: async () => {
    if (supBusy) return; supBusy = true;
    const go = $('#sup-go'), st = $('#sup-st'); if (go) go.disabled = true; if (st) st.textContent = 'جارٍ التجهيز…';
    let r; try { r = await window.salon.support.start(); } finally { supBusy = false; }
    if (go) go.disabled = false;
    if (r && r.started) { if ($('#sup-st')) $('#sup-st').textContent = 'فُتح AnyDesk. اقرأ رقم هذا الجهاز للمبرمج، ثم اضغط «قبول» عند طلب الاتصال.'; return; }
    if ($('#sup-st')) $('#sup-st').textContent = '';
    dlgErr((r && r.error) || 'تعذّر تشغيل برنامج الدعم');
    if (r && r.site && $('#sup-site')) $('#sup-site').hidden = false;
  },
});

/* ---------- owner: the cashier's temporary rights stay visible on every screen until he stops them ---------- */
const TEMP_LABEL = { services: 'الخدمات والأسعار والعروض', stock: 'المنتجات', 'staff.names': 'الموظفات ووثائقهن', reminders: 'تذكيرات التصاريح' };
function tempBand() {
  const t = APP.me && APP.me.role === 'owner' ? (APP.me.cashierTemp || []) : [];
  if (!t.length) return '';
  const until = t.map((x) => x.until).sort().pop();
  const what = [...new Set(t.map((x) => TEMP_LABEL[x.perm] || x.perm))].join('، ');
  return `<div class="temp-band"><span>${svg('shield')}الكاشير يستطيع الآن إضافة وتعديل: ${esc(what)}، حتى <span class="num">${fmtDate(until)}</span></span><button class="btn" data-act="endcashtemp">إيقاف الآن</button></div>`;
}
ACTIONS.endcashtemp = async () => {
  if (!await confirmBox('إيقاف صلاحية الكاشير المؤقتة', 'لن يستطيع الكاشير بعد الآن إضافة أو تعديل الخدمات والعروض والمنتجات والموظفات ووثائقهن والتصاريح بنفسه، وتعود تعديلاته طلبات تحتاج اعتمادك. يمكنك منحها من جديد من «الصلاحيات».', 'إيقاف الآن')) return;
  const me = await tryCall('endTempPerms', { role: 'cashier' }, 'أُوقفت صلاحية الكاشير المؤقتة');
  if (me) { APP.me = me; render(); }
};
