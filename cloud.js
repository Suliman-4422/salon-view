/* Encrypted cloud backup: the settings card (main device, owner) and restoring from the cloud
   (first run on a new computer, or from the settings). The work itself is in main/cloud.js. */
'use strict';
I.cloud = '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.75 4.75 0 0 1-.5 9.5z"/><path d="M12 11v5m0-5-2 2m2-2 2 2"/>';

const localIso = (d) => { const t = new Date(d); return isNaN(t) ? '' : new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString(); };
const whenTxt = (d) => { const s = localIso(d); return s ? `${fmtDate(s)} ${fmtTime(s)}` : '—'; };
const sizeTxt = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
const usd = (n) => '$' + (+n || 0).toFixed(2);
const cloudErr = (id, m) => { const e = $('#' + id); if (e) { e.textContent = m || ''; e.classList.toggle('show', !!m); } else if (m) toast(m); };

/* ---------- settings card ---------- */
async function paintCloud() {
  const box = $('#cloud-box'); if (!box) return;
  const r = await window.salon.cloud.status(), st = r && r.data;
  if (r && r.locked) return devLockScreen(r.error);
  if (!st) { box.innerHTML = `<p class="faint small" style="margin:0">${esc((r && r.error) || '')}</p>`; return; }
  if (st.client) { box.innerHTML = '<p class="faint small" style="margin:0">النسخ السحابي يُدار من الجهاز الرئيسي، وهو يرفع البيانات كلها بما فيها مبيعات هذا الجهاز.</p>'; return; }
  if (!st.on) {
    box.innerHTML = `<div class="grid" style="gap:10px"><div class="spread"><span>غير مفعّل</span><span class="st off">متوقف</span></div>
      <p class="faint small" style="margin:0">بعد كل بيع يرفع البرنامج نسخة مشفرة من البيانات كلها إلى حاوية تخزين يملكها المحل. التشفير يتم على هذا الجهاز بكلمة سر يختارها المالك، فلا تستطيع شركة التخزين ولا غيرها قراءتها. إذا تعطل الجهاز تُسترجع البيانات على جهاز جديد من شاشة الإعداد الأولى.</p>
      <div><button class="btn ink" data-act="cloudsetup">${svg('cloud')}إعداد النسخ السحابي</button></div></div>`;
    return;
  }
  const lim = st.limits || {}, warn = st.blocked || st.lastErr;
  box.innerHTML = `<div class="grid" style="gap:10px">
    <div class="spread"><span>آخر نسخة: <b class="num">${st.lastOkAt ? whenTxt(st.lastOkAt) : 'لم تُرفع بعد'}</b>${st.pending ? ' <span class="faint small">(نسخة جديدة خلال دقائق)</span>' : ''}</span><span class="st ${st.blocked ? 'warn' : st.lastErr ? 'bad' : 'ok'}">${st.blocked ? 'موقوف بالحد' : st.lastErr ? 'تعذّر الرفع' : 'يعمل'}</span></div>
    ${warn ? `<div class="err show">${esc(warn)}${st.lastErrAt && !st.blocked ? ` <span class="num faint">(${whenTxt(st.lastErrAt)})</span>` : ''}</div>` : ''}
    <div class="faint small">الحاوية <b dir="ltr" class="mono">${esc(st.bucket)}</b> · <span dir="ltr" class="mono">${esc(String(st.endpoint).replace(/^https?:\/\//, ''))}</span></div>
    <div class="faint small">نسخ اليوم <b class="num">${st.uploadsToday}</b> من <span class="num">${lim.maxPerDay}</span> · المحفوظ في السحابة <b class="num">${st.copies || 0}</b> نسخة (<span class="num" dir="ltr">${sizeTxt(st.storedBytes || 0)}</span>)</div>
    <div class="faint small">التكلفة المقدّرة هذا الشهر <b class="num" dir="ltr">${usd(st.estimate)}</b> · حد البرنامج <b class="num" dir="ltr">${usd(lim.monthlyCapUsd)}</b> شهرياً: عند بلوغه يتوقف الرفع ويظهر تنبيه هنا.</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="cloudnow">${svg('cloud')}نسخ الآن</button><button class="btn ghost" data-act="cloudcode">${svg('shield')}رمز الاسترجاع</button><button class="btn ghost" data-act="cloudlimits">الحدود</button><button class="btn ghost" data-act="cloudrestore">${svg('download')}استرجاع من السحابة</button><button class="btn ghost" data-act="cloudsetup">تغيير الإعداد</button><button class="btn ghost" data-act="cloudoff">إيقاف</button></div></div>`;
}

function cloudSetupDialog(st) {
  const on = st && st.on, fld = (n, l, v = '', t = 'text', extra = '') => `<div class="field ${extra}"><label>${l}</label><input class="input" dir="ltr" name="${n}" type="${t}" value="${esc(v)}" autocomplete="off" spellcheck="false"></div>`;
  openDialog('إعداد النسخ السحابي', `<div class="form-grid">
      <div class="field span4"><label>نوع التخزين</label><select class="input" name="provider"><option value="oss" ${!on || st.provider === 'oss' ? 'selected' : ''}>Alibaba Cloud OSS</option><option value="s3" ${on && st.provider === 's3' ? 'selected' : ''}>متوافق مع S3 (Oracle وغيرها)</option></select></div>
      ${fld('endpoint', 'عنوان التخزين (Endpoint)', on ? st.endpoint : 'https://oss-me-central-1.aliyuncs.com', 'text', 'span4')}
      ${fld('bucket', 'اسم الحاوية (Bucket)', on ? st.bucket : '', 'text', 'span2')}${fld('region', 'المنطقة (تُعرف من العنوان في Alibaba)', on ? st.region : '', 'text', 'span2')}
      ${fld('accessKeyId', 'AccessKey ID', '', 'text', 'span2')}${fld('secret', 'AccessKey Secret', '', 'password', 'span2')}
      ${on ? '<div class="field span4"><label class="check"><input type="checkbox" name="newPassphrase"> تغيير كلمة سر التشفير (النسخ القديمة تبقى بكلمتها القديمة)</label></div>' : ''}
      ${fld('passphrase', 'كلمة سر التشفير', '', 'password', 'span2')}${fld('passphrase2', 'تأكيدها', '', 'password', 'span2')}
      ${fld('maxPerDay', 'أقصى عدد نسخ في اليوم', on ? st.limits.maxPerDay : 400, 'text', 'span2')}${fld('monthlyCapUsd', 'حد التكلفة الشهري (دولار)', on ? st.limits.monthlyCapUsd : 1.5, 'text', 'span2')}
    </div>
    <p class="faint small">المفتاح يُحفظ مشفّراً بتشفير ويندوز على هذا الجهاز فقط، ولا يدخل في قاعدة البيانات ولا ينتقل للجهاز الفرعي. كلمة سر التشفير يختارها المالك ويحفظها مكتوبة خارج الجهاز: بدونها لا تُفتح أي نسخة، ولا يستطيع أحد استرجاعها له.</p>
    <p class="faint small">عند الحفظ يرفع البرنامج ملف اختبار صغيراً ويقرؤه ويحذفه، ثم يرفع أول نسخة ويتأكد أنها تُفتح.</p>`,
    `<button class="btn ink" data-act="cloudsave">${svg('cloud')}حفظ واختبار</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
}

Object.assign(ACTIONS, {
  cloudsetup: async () => { const r = await window.salon.cloud.status(); cloudSetupDialog(r && r.data); },
  cloudsave: async (el) => {
    const f = formData();
    const configured = !!$('[name="newPassphrase"]', dlg);
    if (!configured || f.newPassphrase) {
      if (String(f.passphrase).length < 8) return dlgErr('كلمة سر التشفير 8 أحرف على الأقل');
      if (f.passphrase !== f.passphrase2) return dlgErr('تأكيد كلمة سر التشفير غير مطابق');
    }
    el.disabled = true; dlgErr('جارٍ الاختبار ورفع أول نسخة…');
    const r = await window.salon.cloud.configure(f);
    el.disabled = false;
    if (r.error) return dlgErr(r.error);
    closeDialog(); toast('تم: النسخ السحابي يعمل، ورُفعت أول نسخة وتم التأكد منها'); paintCloud();
  },
  cloudnow: async (el) => {
    el.disabled = true; const r = await window.salon.cloud.now(); el.disabled = false;
    if (r.error) toast(r.error); else toast('رُفعت نسخة جديدة'); paintCloud();
  },
  cloudlimits: async () => {
    const st = (await window.salon.cloud.status()).data || {}, l = st.limits || {};
    openDialog('حدود الاستخدام', `<div class="form-grid">
      <div class="field span2"><label>أقصى عدد نسخ في اليوم</label><input class="input num" dir="ltr" name="maxPerDay" value="${esc(l.maxPerDay)}"></div>
      <div class="field span2"><label>حد التكلفة الشهري (دولار)</label><input class="input num" dir="ltr" name="monthlyCapUsd" value="${esc(l.monthlyCapUsd)}"></div></div>
      <p class="faint small">يحسب البرنامج تكلفة ما يرفعه بأسعار أعلى من أسعار الشركة احتياطاً، ويتوقف عن الرفع قبل بلوغ الحد. هذا الحد يضبط البرنامج فقط، وليس سقفاً في حساب الشركة نفسه.</p>`,
      `<button class="btn ink" data-act="cloudlimitsave">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  },
  cloudlimitsave: async () => { const r = await window.salon.cloud.limits(formData()); if (r.error) return dlgErr(r.error); closeDialog(); toast('حُفظت الحدود'); paintCloud(); },
  cloudcode: () => openDialog('رمز الاسترجاع', `<p class="faint small">الرمز يحمل عنوان التخزين والمفتاح، ويُكتب في الجهاز الجديد عند «استرجاع من السحابة». لا يفتح النسخ وحده: تلزم معه كلمة سر التشفير.</p>
      <div class="field"><label>كلمة سر التشفير</label><input class="input" dir="ltr" type="password" name="pass" autocomplete="off"></div><div id="code-out"></div>`,
    `<button class="btn ink" data-act="cloudcodeshow">عرض الرمز</button><button class="btn ghost" data-act="closedlg">إغلاق</button>`),
  cloudcodeshow: async () => {
    const r = await window.salon.cloud.code(formData().pass); if (r.error) return dlgErr(r.error);
    cloudErr('dlg-err', '');
    $('#code-out').innerHTML = `<div class="field"><label>رمز الاسترجاع</label><textarea class="input mono" dir="ltr" rows="4" readonly id="code-txt">${esc(r.data)}</textarea></div>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-act="cloudcodecopy">نسخ</button></div>
      <p class="faint small">احفظه في مكان آمن مع كلمة سر التشفير (ورقة عند المالك، أو مدير كلمات مرور). لا ترسله في محادثة أو بريد.</p>`;
  },
  cloudcodecopy: async () => { const t = $('#code-txt'); t.select(); try { await navigator.clipboard.writeText(t.value); toast('نُسخ الرمز'); } catch (_) { document.execCommand('copy'); toast('نُسخ الرمز'); } },
  cloudoff: async () => {
    if (!await confirmBox('إيقاف النسخ السحابي', 'يتوقف الرفع ويُحذف المفتاح من هذا الجهاز. النسخ الموجودة في السحابة تبقى كما هي، ويمكن إعادة التفعيل لاحقاً.', 'إيقاف')) return;
    const r = await window.salon.cloud.disable(); if (r.error) toast(r.error); else { toast('أُوقف النسخ السحابي'); paintCloud(); }
  },
  cloudrestore: () => crStart('host'),
});

/* ---------- restore: connection → list → passphrase → check → replace ---------- */
const CR = { mode: 'setup', form: {}, list: [], picked: null, meta: null };
const crApi = () => (CR.mode === 'setup'
  ? { list: () => window.salon.setup.cloudList(CR.form), preview: (k, p) => window.salon.setup.cloudPreview({ ...CR.form, passphrase: p }, k), apply: () => window.salon.setup.cloudApply() }
  : { list: () => window.salon.cloud.list(), preview: (k, p) => window.salon.cloud.preview(k, p), apply: () => window.salon.cloud.apply() });
function crShow(body, buttons) {
  const html = `${body}<div class="err" id="cr-err"></div><div class="setup-go">${buttons}</div>`;
  if (CR.mode === 'setup') $('#login .login-form').innerHTML = `<h2>استرجاع من السحابة</h2>${html}`;
  else openDialog('استرجاع من السحابة', html, '');
}
function crStart(mode) {
  Object.assign(CR, { mode, form: {}, list: [], picked: null, meta: null });
  if (mode === 'host') return crList();
  crShow(`<p class="faint">الصق «رمز الاسترجاع» من إعدادات الجهاز السابق (الإعدادات ← النسخ السحابي ← رمز الاسترجاع).</p>
    <div id="cr-conn"><div class="field"><label>رمز الاسترجاع</label><textarea class="input mono" dir="ltr" rows="3" name="code" spellcheck="false"></textarea></div>
    <details class="small" style="margin:6px 0"><summary class="faint">لا يوجد رمز؟ أدخل بيانات التخزين</summary><div class="form-grid" style="margin-top:8px">
      <div class="field span4"><label>نوع التخزين</label><select class="input" name="provider"><option value="oss">Alibaba Cloud OSS</option><option value="s3">متوافق مع S3</option></select></div>
      <div class="field span4"><label>عنوان التخزين</label><input class="input" dir="ltr" name="endpoint" value="https://oss-me-central-1.aliyuncs.com"></div>
      <div class="field span2"><label>الحاوية</label><input class="input" dir="ltr" name="bucket"></div><div class="field span2"><label>المنطقة (اختياري)</label><input class="input" dir="ltr" name="region"></div>
      <div class="field span2"><label>AccessKey ID</label><input class="input" dir="ltr" name="accessKeyId" autocomplete="off"></div><div class="field span2"><label>AccessKey Secret</label><input class="input" dir="ltr" type="password" name="secret" autocomplete="off"></div></div></details></div>`,
    `<button class="btn ink" data-act="crlist">${svg('cloud')}عرض النسخ</button><button class="btn ghost" data-act="setupback">رجوع</button>`);
}
async function crList() {
  if (CR.mode === 'setup') CR.form = formData($('#cr-conn'));
  if (CR.mode === 'setup') cloudErr('cr-err', 'جارٍ الاتصال…'); else crShow('<p class="faint">جارٍ جلب قائمة النسخ…</p>', '');
  const r = await crApi().list();
  if (r.error) { if (CR.mode !== 'setup') crShow('', '<button class="btn ghost" data-act="closedlg">إغلاق</button>'); return cloudErr('cr-err', r.error); }
  // the same upload is kept as "after sale", "daily" and "monthly": show each moment once
  const seen = new Set(); CR.list = r.data.filter((o) => { const m = String(o.modified).slice(0, 19); if (seen.has(m)) return false; seen.add(m); return true; });
  if (!CR.list.length) return CR.mode === 'setup' ? cloudErr('cr-err', 'تم الاتصال، لكن لا توجد نسخ في هذه الحاوية بعد') : (crShow('<p>لا توجد نسخ في الحاوية بعد.</p>', '<button class="btn ghost" data-act="closedlg">إغلاق</button>'));
  const K = { sale: 'بعد البيع', daily: 'يومية', monthly: 'شهرية' };
  crShow(`<p class="faint">اختر النسخة (الأحدث أولاً)، واكتب كلمة سر التشفير.</p>
    <div class="setup-found" style="max-height:260px;overflow:auto">${CR.list.map((o, i) => `<label class="check"><input type="radio" name="crkey" value="${esc(o.key)}" ${i === 0 ? 'checked' : ''}> <b class="num">${whenTxt(o.modified)}</b> <span class="faint small">${K[o.kind] || ''} · <span class="num" dir="ltr">${sizeTxt(o.size)}</span></span></label>`).join('')}</div>
    <div class="field"><label>كلمة سر التشفير</label><input class="input" dir="ltr" type="password" id="cr-pass" autocomplete="off"></div>`,
    `<button class="btn ink" data-act="crpreview">فتح النسخة</button>${CR.mode === 'setup' ? '<button class="btn ghost" data-act="setupcloud">رجوع</button>' : '<button class="btn ghost" data-act="closedlg">إلغاء</button>'}`);
}
const verNewer = (a, b) => { const p = (v) => String(v || '0').split('.').map((x) => +x || 0); const x = p(a), y = p(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
Object.assign(ACTIONS, {
  setupcloud: () => crStart('setup'),
  crlist: () => crList(),
  crpreview: async (el) => {
    const picked = $$('[name="crkey"]').find((i) => i.checked), pass = $('#cr-pass').value;
    if (!picked) return cloudErr('cr-err', 'اختر نسخة');
    if (!pass) return cloudErr('cr-err', 'اكتب كلمة سر التشفير');
    el.disabled = true; cloudErr('cr-err', 'جارٍ التنزيل وفك التشفير…');
    const r = await crApi().preview(picked.value, pass); el.disabled = false;
    if (r.error) return cloudErr('cr-err', r.error);
    const m = CR.meta = r.data.meta;
    crShow(`<div class="grid" style="gap:6px">
      <div class="spread"><span>المحل</span><b>${esc(m.shop || '—')}</b></div>
      <div class="spread"><span>وقت النسخة</span><b class="num">${whenTxt(m.at)}</b></div>
      <div class="spread"><span>عدد الفواتير</span><b class="num">${m.invoices}</b></div>
      <div class="spread"><span>آخر فاتورة</span><b class="num" dir="ltr">${esc(m.lastNo || '—')}${m.lastAt ? ' · ' + whenTxt(m.lastAt) : ''}</b></div>
      <div class="spread"><span>من جهاز</span><b class="num" dir="ltr">${esc(m.computer || '')} · v${esc(m.version || '')}</b></div>
      ${m.demo ? '<div class="err show">هذه النسخة ما زالت على البيانات التجريبية.</div>' : ''}
      ${verNewer(m.version, APP.info.version) ? `<div class="err show">النسخة من إصدار أحدث (${esc(m.version)}). حدّث البرنامج أولاً ثم استرجع.</div>` : ''}</div>
      <p class="faint small">${CR.mode === 'setup' ? 'يصبح هذا الجهاز هو الجهاز الرئيسي بهذه البيانات، ويكمل النسخ السحابي لنفس الحاوية بنفس كلمة السر. يُعاد تشغيل البرنامج بعدها.' : 'تُستبدل بيانات هذا الجهاز بهذه النسخة. البيانات الحالية تُحفظ أولاً في مجلد backups باسم pre-restore. يُعاد تشغيل البرنامج بعدها.'}</p>`,
      `${verNewer(m.version, APP.info.version) ? '' : `<button class="btn ink" data-act="crapply">${svg('download')}استرجاع الآن</button>`}<button class="btn ghost" data-act="crlist">رجوع</button>`);
  },
  crapply: async (el) => {
    el.disabled = true; cloudErr('cr-err', 'جارٍ الاسترجاع…');
    const r = await crApi().apply();
    if (r.error) { el.disabled = false; return cloudErr('cr-err', r.error); }
    cloudErr('cr-err', 'تم الاسترجاع. يُعاد تشغيل البرنامج…');
  },
});
