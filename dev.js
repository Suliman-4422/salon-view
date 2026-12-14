/* Hidden maintenance panel for the programmer. Nothing on screen leads to it: Ctrl+Alt+Shift+D, or
   7 quick clicks on the version number (also on the sign-in screen), then the maintenance code.
   Holds the cloud backup, the update address, every setting, the internal counters and the log. */
'use strict';
const DEV = { open: false, unlocked: false, tab: 'system', info: null };
const DEV_LABELS = {
  offerDefaultAmount: 'خصم العرض الجديد (ريال)', receiptWidth: 'عرض طباعة الفاتورة (72 أو 48 مم)', shopName: 'اسم المحل', shopNameEn: 'اسم المحل بالإنجليزي', branch: 'الفرع', vatNo: 'الرقم الضريبي', crNo: 'السجل التجاري', address: 'العنوان',
  vatRate: 'نسبة الضريبة', pricesIncludeVat: 'الأسعار شاملة الضريبة', monthDays: 'أيام الشهر في المعادلة', workHours: 'ساعات اليوم', otFactor: 'معامل الإضافي',
  shiftStart: 'بداية الدوام', shiftEnd: 'نهاية الدوام', targetMultiplier: 'مضاعف الهدف', commissionRate: 'نسبة العمولة', minAdvanceMonths: 'أقل أشهر للسلفة',
  leaveDaysPerYear: 'أيام الإجازة السنوية', alertYellowMonths: 'تنبيه أصفر قبل (أشهر)', alertRedMonths: 'تنبيه أحمر قبل (أشهر)', alarmDays: 'نافذة تنبيه قبل الانتهاء (أيام)', homeMode: 'طريقة الخدمة في البيت (pct أو fee)',
  homeFee: 'رسوم الخروج', homePct: 'نسبة البيت الافتراضية %', homeMin: 'أقل فاتورة في البيت', weeklyOff: 'الإجازة الأسبوعية (0 = الأحد)', labelBankSalary: 'مسمى الجزء البنكي',
  labelCashSalary: 'مسمى الجزء الكاش', pinLength: 'طول الرمز السري', printerName: 'اسم الطابعة الحرارية', silentPrint: 'طباعة مباشرة', printSlips: 'تذكرة خدمة لكل كوافيرة',
  invoiceCopies: 'عدد نسخ الفاتورة', copyLabels: 'أسماء النسخ', requireCustomerName: 'اسم العميلة إلزامي', lockMinutes: 'قفل الشاشة بعد (دقائق)',
  defaultDuration: 'مدة الخدمة الافتراضية (دقائق)', updateUrl: 'رابط التحديثات (فارغ = مستودع البرنامج)',
};
const DEV_TABS = [['system', 'النظام'], ['cloud', 'النسخ السحابي'], ['settings', 'كل الإعدادات'], ['pins', 'رموز الدخول'], ['data', 'البيانات الداخلية'], ['log', 'سجل التشغيل'], ['code', 'رمز الصيانة']];

function devRoot() {
  let el = $('#devpanel');
  if (!el) { el = document.createElement('div'); el.id = 'devpanel'; el.className = 'devp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'الصيانة'); document.body.appendChild(el); }
  return el;
}
function devShow() { DEV.open = true; document.body.classList.add('devp-open'); const el = devRoot(); el.hidden = false; DEV.unlocked ? devPaint() : devLockScreen(); }
function devClose() { DEV.open = false; document.body.classList.remove('devp-open'); const el = $('#devpanel'); if (el) { el.hidden = true; el.innerHTML = ''; } }
function devLockScreen(msg) {
  DEV.unlocked = false;
  devRoot().innerHTML = `<div class="devp-lock"><h2>الصيانة</h2><div class="field"><label>الرمز</label><input class="input num" dir="ltr" type="password" id="dev-code" inputmode="numeric" autocomplete="off"></div>
    <div class="err ${msg ? 'show' : ''}" id="dev-err">${esc(msg || '')}</div><div class="setup-go"><button class="btn ink" data-act="devunlock">دخول</button><button class="btn ghost" data-act="devclose">إغلاق</button></div></div>`;
  setTimeout(() => { const i = $('#dev-code'); if (i) i.focus(); }, 30);
}
async function devLoad() {
  const r = await window.salon.dev.info();
  if (r.error) { if (r.locked) devLockScreen(r.error); else toast(r.error); return null; }
  return (DEV.info = r.data);
}
async function devPaint() {
  const i = await devLoad(); if (!i) return;
  const host = i.mode === 'host';
  const body = {
    system: () => `<div class="grid g2">
      <div class="card"><div class="card-h"><h2>الجهاز</h2></div><div class="card-b devkv">${[
        ['الإصدار', i.version], ['نوع الجهاز', i.mode === 'host' ? 'رئيسي' : i.mode === 'client' ? 'فرعي ← ' + (i.host || '') : 'غير مُعدّ'], ['اسم الكمبيوتر', i.computer],
        ['مجلد البيانات', i.dataDir], ['حجم قاعدة البيانات', i.dbSize ? sizeTxt(i.dbSize) : '—'], ['نسخ محلية في backups', i.backups ?? '—'],
        ['Electron / Node', `${i.electron} / ${i.node}`], ['النظام', i.platform], ['نسخة مثبتة', i.packaged ? 'نعم' : 'لا (تطوير)']].map(([k, v]) => `<div><span>${k}</span><b dir="ltr" class="mono">${esc(v)}</b></div>`).join('')}</div></div>
      <div class="card"><div class="card-h"><h2>إجراءات</h2></div><div class="card-b" style="display:flex;flex-direction:column;gap:10px;align-items:flex-start">
        <button class="btn" data-act="devopendata">فتح مجلد البيانات</button><button class="btn" data-act="devrelaunch">إعادة تشغيل البرنامج</button>
        <p class="faint small" style="margin:0">ملف إعداد الجهاز (device.json):</p><pre class="devpre" dir="ltr">${esc(JSON.stringify(i.cfg, null, 2))}</pre></div></div></div>`,
    cloud: () => (host ? '<div class="card"><div class="card-h"><h2>النسخ السحابي</h2><span class="faint small">نسخة مشفّرة خارج المحل</span></div><div class="card-b" id="cloud-box"><div class="faint small">…</div></div></div>'
      : '<p class="faint">النسخ السحابي يُدار من الجهاز الرئيسي.</p>'),
    settings: () => (host ? devSettingsHtml(i) : '<p class="faint">الإعدادات تُعدَّل من الجهاز الرئيسي.</p>'),
    pins: () => (host ? devPinsHtml(i) : '<p class="faint">الرموز تُعدَّل من الجهاز الرئيسي.</p>'),
    data: () => (host ? `<div class="grid g2"><div class="card"><div class="card-h"><h2>العدّادات الداخلية</h2><span class="faint small">للقراءة فقط: تعديلها يكسر تسلسل فواتير الهيئة</span></div>
        <div class="card-b">${tbl([['المفتاح'], ['القيمة']], i.meta.map((m) => `<tr><td class="mono" dir="ltr">${esc(m.k)}</td><td class="mono" dir="ltr" style="word-break:break-all">${esc(m.v)}</td></tr>`))}</div></div>
      <div class="card"><div class="card-h"><h2>الجداول</h2></div><div class="card-b">${tbl([['الجدول'], ['عدد السجلات', 'n']], i.tables.map((t) => `<tr><td class="mono" dir="ltr">${esc(t.name)}</td><td class="num">${t.rows}</td></tr>`))}</div></div></div>`
      : '<p class="faint">البيانات على الجهاز الرئيسي.</p>'),
    log: () => `<div class="card"><div class="card-h"><h2>سجل التشغيل</h2><span class="faint small">آخر 250 سطراً من startup.log</span><button class="btn sm ghost" data-act="devtab" data-arg="log">تحديث</button></div><div class="card-b"><pre class="devpre devlog" dir="ltr">${esc(i.log || '(فارغ)')}</pre></div></div>`,
    code: () => `<div class="card" style="max-width:480px"><div class="card-h"><h2>تغيير رمز الصيانة</h2></div><div class="card-b form-grid" id="dev-code-form">
      <div class="field span4"><label>الرمز الحالي</label><input class="input num" dir="ltr" type="password" name="oldCode" autocomplete="off"></div>
      <div class="field span2"><label>الرمز الجديد (6 إلى 12 رقماً)</label><input class="input num" dir="ltr" type="password" name="newCode" autocomplete="off"></div>
      <div class="field span2"><label>تأكيده</label><input class="input num" dir="ltr" type="password" name="newCode2" autocomplete="off"></div>
      <div class="span4"><button class="btn ink" data-act="devchangecode">حفظ الرمز</button></div>
      <p class="faint small span4" style="margin:0">الرمز يُحفظ على هذا الجهاز فقط (مشفّراً بدالة hash)، ولكل جهاز رمزه.</p></div></div>`,
  };
  devRoot().innerHTML = `<div class="devp-h"><h2>الصيانة</h2><nav class="devp-tabs">${DEV_TABS.map(([k, t]) => `<button class="${DEV.tab === k ? 'on' : ''}" data-act="devtab" data-arg="${k}">${t}</button>`).join('')}</nav>
    <div style="display:flex;gap:8px"><button class="btn sm ghost" data-act="devlock">قفل</button><button class="icon-btn" data-act="devclose" aria-label="إغلاق">${svg('x')}</button></div></div>
    <div class="devp-b">${(body[DEV.tab] || body.system)()}</div>`;
  if (DEV.tab === 'cloud' && host) paintCloud();
  if (DEV.tab === 'log') { const l = $('.devlog'); if (l) l.scrollTop = l.scrollHeight; }
}
/* a new PIN for any account, when the old one is forgotten */
function devPinsHtml(i) {
  const n = +i.settings.pinLength || 6;
  return `<p class="faint" style="margin:0 0 12px">اكتب رمزاً جديداً من ${n} أرقام لأي حساب. الرمز القديم يتوقف فوراً، وتُسجَّل العملية في سجل العمليات عند المالك.</p>
    <div class="grid g3">${i.users.map((u) => `<form class="card" data-pinform="${u.id}"><div class="card-h"><h2>${esc(u.name)}</h2></div><div class="card-b form-grid">
      <div class="field span4"><label>الرمز الجديد</label><input class="input num" dir="ltr" type="password" inputmode="numeric" maxlength="${n}" name="pin" autocomplete="off"></div>
      <div class="field span4"><label>تأكيده</label><input class="input num" dir="ltr" type="password" inputmode="numeric" maxlength="${n}" name="pin2" autocomplete="off"></div>
      <div class="err span4" id="dev-pin-err-${u.id}"></div>
      <div class="span4"><button type="submit" class="btn ink">حفظ الرمز الجديد</button></div></div></form>`).join('')}</div>`;
}
document.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-pinform]'); if (!f) return;
  e.preventDefault();
  const id = +f.dataset.pinform, pin = f.elements.pin.value, errId = 'dev-pin-err-' + id, name = f.querySelector('h2').textContent;
  if (pin !== f.elements.pin2.value) return cloudErr(errId, 'الرمزان غير متطابقين');
  const r = await window.salon.dev.resetPin(id, pin);
  if (r.error) return r.locked ? devLockScreen(r.error) : cloudErr(errId, r.error);
  await devPaint(); toast('حُفظ الرمز الجديد: ' + name);
});
function devSettingsHtml(i) {
  const rows = Object.keys(i.defaults).filter((k) => k !== 'rolePerms' && k !== 'tempPerms').map((k) => {
    const d = i.defaults[k], v = i.settings[k], lab = `<label>${esc(DEV_LABELS[k] || k)} <span class="mono faint" dir="ltr">${esc(k)}</span></label>`;
    if (typeof d === 'boolean') return `<div class="field span2" style="justify-content:flex-end"><label class="check"><input type="checkbox" data-dk="${k}" data-dt="bool" ${v ? 'checked' : ''}> ${esc(DEV_LABELS[k] || k)} <span class="mono faint" dir="ltr">${esc(k)}</span></label></div>`;
    if (typeof d === 'number') return `<div class="field span2">${lab}<input class="input num" dir="ltr" data-dk="${k}" data-dt="num" value="${esc(v)}"></div>`;
    if (typeof d === 'string') return `<div class="field span2">${lab}<input class="input" dir="auto" data-dk="${k}" data-dt="str" value="${esc(v)}"></div>`;
    return `<div class="field span4">${lab}<textarea class="input mono" dir="ltr" rows="2" data-dk="${k}" data-dt="json">${esc(JSON.stringify(v))}</textarea></div>`;
  }).join('');
  return `<div class="card"><div class="card-h"><h2>كل الإعدادات</h2><span class="faint small">الصلاحيات تُعدَّل من المستخدمين ← الصلاحيات</span><button class="btn ink" data-act="devsavesettings">حفظ التغييرات</button></div>
    <div class="card-b form-grid" id="dev-settings">${rows}</div><div class="err" id="dev-set-err" style="margin:0 16px 16px"></div></div>`;
}

Object.assign(ACTIONS, {
  devclose: () => devClose(),
  devunlock: async () => {
    const code = ($('#dev-code') || {}).value || '';
    const r = await window.salon.dev.unlock(code);
    if (r.error) { cloudErr('dev-err', r.error); const i = $('#dev-code'); if (i) { i.value = ''; i.focus(); } return; }
    DEV.unlocked = true; DEV.tab = 'system'; devPaint();
  },
  devlock: async () => { await window.salon.dev.lock(); devLockScreen(); },
  devtab: (el) => { DEV.tab = el.dataset.arg; devPaint(); },
  devopendata: () => window.salon.dev.openData(),
  devrelaunch: async () => { if (await confirmBox('إعادة التشغيل', 'يُغلق البرنامج ويفتح من جديد.', 'إعادة التشغيل')) window.salon.dev.relaunch(); },
  devsavesettings: async () => {
    const s = DEV.info.settings, patch = {};
    for (const el of $$('[data-dk]', $('#dev-settings'))) {
      const k = el.dataset.dk, t = el.dataset.dt;
      let v;
      if (t === 'bool') v = el.checked;
      else if (t === 'num') { v = +String(el.value).trim(); if (String(el.value).trim() === '' || !Number.isFinite(v)) return cloudErr('dev-set-err', `قيمة «${DEV_LABELS[k] || k}» يجب أن تكون رقماً`); }
      else if (t === 'json') { try { v = JSON.parse(el.value); } catch (_) { return cloudErr('dev-set-err', `صيغة «${DEV_LABELS[k] || k}» غير صحيحة (JSON)`); } }
      else v = el.value;
      if (JSON.stringify(v) !== JSON.stringify(s[k])) patch[k] = v;
    }
    if (!Object.keys(patch).length) return toast('لا توجد تغييرات');
    const r = await window.salon.dev.saveSettings(patch);
    if (r.error) { if (r.locked) return devLockScreen(r.error); return cloudErr('dev-set-err', r.error); }
    if (APP.me) APP.settings = r.data;
    toast('حُفظت ' + Object.keys(patch).length + ' إعدادات'); devPaint();
  },
  devchangecode: async () => {
    const f = formData($('#dev-code-form'));
    if (f.newCode !== f.newCode2) return toast('تأكيد الرمز الجديد غير مطابق');
    const r = await window.salon.dev.changeCode(f.oldCode, f.newCode);
    if (r.error) return toast(r.error);
    toast('تغيّر رمز الصيانة على هذا الجهاز'); devPaint();
  },
});

/* the hidden ways in */
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.altKey && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); e.stopPropagation(); DEV.open ? devClose() : devShow(); return; }
  if (!DEV.open) return;
  e.stopPropagation(); // the sign-in screen must not read the code as a PIN
  if (e.key === 'Escape' && !dlg.open) devClose();
  if (e.key === 'Enter' && e.target.id === 'dev-code') ACTIONS.devunlock();
}, true);
let devClicks = [];
document.addEventListener('click', (e) => {
  const t = e.target; if (!t || !APP.info || (t.textContent || '').trim() !== String(APP.info.version)) return;
  const now = Date.now(); devClicks = devClicks.filter((x) => now - x < 4000); devClicks.push(now);
  if (devClicks.length >= 7) { devClicks = []; devShow(); }
}, true);
