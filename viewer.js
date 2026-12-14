/* The owner's view-only computer: linking it from the first setup screen, the «view only» line in the
   status bar, refresh now, and unlinking. The copies come from main/viewer.js. */
'use strict';
const isViewer = () => !!(APP.info && APP.info.mode === 'viewer');
// pages that only make changes are hidden on the view-only computer
const VIEW_HIDE = new Set(['pos', 'ui.simple']);

const agoTxt = (iso) => {
  const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (!iso || isNaN(m)) return '';
  if (m < 1) return 'الآن';
  if (m < 60) return `قبل ${m} دقيقة`;
  const h = Math.floor(m / 60); return h < 24 ? `قبل ${h} ساعة` : `قبل ${Math.floor(h / 24)} يوم`;
};
async function viewerLoad() { try { APP.viewer = (await window.salon.viewer.status()).data || { on: false }; } catch (_) { APP.viewer = { on: false }; } return APP.viewer; }

/* status bar: the time of the shop's copy, always in sight, so old data is never read as live */
function viewerStatusHtml() {
  const v = APP.viewer || {};
  const late = v.at && Date.now() - Date.parse(v.at) > 40 * 60000;
  return `<span class="vw-pill ${v.error || late ? 'late' : ''}">${svg('eye')}<b>عرض فقط</b></span>
    <span>بيانات المحل حتى <b class="num">${v.at ? whenTxt(v.at) : '—'}</b> <span class="faint">(${esc(agoTxt(v.at))})</span></span>
    <button class="btn sm ghost" data-act="vwrefresh" style="height:20px">${svg('refresh')}تحديث</button>
    <button class="btn sm ghost" data-act="vwinfo" style="height:20px">التفاصيل</button>`;
}
function viewerLoginHtml() {
  const v = APP.viewer || {};
  return `<div class="faint small login-dev">${svg('eye')}جهاز عرض فقط · الرموز نفسها التي في جهاز المحل · بيانات المحل حتى <span class="num">${v.at ? whenTxt(v.at) : '—'}</span>${v.error ? `<div class="err show" style="margin-top:6px">${esc(v.error.message)}</div>` : ''}</div>`;
}

/* ---------- first setup: link this computer to the shop's copies ---------- */
function viewerSetup() {
  $('#login .login-form').innerHTML = `<h2>جهاز عرض فقط</h2>
    <p class="faint small">يعرض هذا الجهاز بيانات المحل كلها من النسخ السحابية: المبيعات والفواتير والتقارير والموظفات والسجل. لا يبيع ولا يعدّل شيئاً، ولا يرفع أي ملف. تصل البيانات بعد البيع في المحل بدقيقتين إلى ثلاث تقريباً.</p>
    <div id="vw-conn"><div class="field"><label>رمز العرض أو رمز الاسترجاع</label><textarea class="input mono" dir="ltr" rows="3" name="code" spellcheck="false">${esc(APP.info.prefill || '')}</textarea></div>
    <details class="small" style="margin:6px 0" ${APP.info.prefill ? '' : 'open'}><summary class="faint">أو أدخل بيانات التخزين (يُفضّل مفتاح للقراءة فقط)</summary><div class="form-grid" style="margin-top:8px">
      <div class="field span4"><label>عنوان التخزين</label><input class="input" dir="ltr" name="endpoint" value="https://oss-me-central-1.aliyuncs.com"><input type="hidden" name="provider" value="oss"></div>
      <div class="field span2"><label>الحاوية</label><input class="input" dir="ltr" name="bucket"></div><div class="field span2"><label>المنطقة (اختياري)</label><input class="input" dir="ltr" name="region"></div>
      <div class="field span2"><label>AccessKey ID</label><input class="input" dir="ltr" name="accessKeyId" autocomplete="off"></div><div class="field span2"><label>AccessKey Secret</label><input class="input" dir="ltr" type="password" name="secret" autocomplete="off"></div></div></details>
    <div class="field"><label>كلمة سر التشفير</label><input class="input" dir="ltr" type="password" name="passphrase" autocomplete="off"></div>
    ${APP.info.web ? '<label class="check small" style="margin-top:6px"><input type="checkbox" name="remember" checked> تذكّر على هذا الجوال (لا تُطلب كلمة السر في كل مرة؛ رمز المالك يبقى مطلوباً)</label>' : ''}</div>
    <div class="err" id="vw-err"></div>
    <div class="setup-go"><button class="btn ink" data-act="vwlink">${svg('eye')}ربط للعرض</button><button class="btn ghost" data-act="setupback">رجوع</button></div>`;
}

Object.assign(ACTIONS, {
  setupviewer: () => viewerSetup(),
  vwlink: async (el) => {
    const f = formData($('#vw-conn'));
    if (!String(f.code || '').trim() && (!f.bucket || !f.accessKeyId || !f.secret)) return cloudErr('vw-err', 'الصق الرمز، أو اكتب الحاوية والمفتاحين');
    if (!f.passphrase) return cloudErr('vw-err', 'اكتب كلمة سر التشفير');
    el.disabled = true; cloudErr('vw-err', 'جارٍ الاتصال وفتح آخر نسخة…');
    const r = await window.salon.setup.viewer(f);
    if (r.error) { el.disabled = false; return cloudErr('vw-err', r.error); }
    const m = r.data.meta || {};
    cloudErr('vw-err', `تم الربط بـ ${m.shop || 'المحل'}: آخر نسخة ${whenTxt(m.at)}. ${APP.info.web ? 'تُفتح البيانات…' : 'يُعاد تشغيل البرنامج…'}`);
  },
  vwrefresh: async (el) => {
    if (el) el.disabled = true;
    const r = await window.salon.viewer.refresh();
    if (el) el.disabled = false;
    if (r.data) APP.viewer = r.data;
    if (r.error) toast(r.error);
    else if (r.data.tooSoon) toast('تم التحديث قبل لحظات');
    else toast(r.data.changed ? 'وصلت بيانات جديدة من المحل' : 'لا توجد نسخة أحدث من المحل بعد');
    if (APP.me) renderStatus();
    if (dlg.open && $('#vw-box')) ACTIONS.vwinfo();
  },
  vwinfo: async () => {
    const v = await viewerLoad();
    openDialog('جهاز عرض فقط', `<div class="grid" id="vw-box" style="gap:6px">
      <div class="spread"><span>المحل</span><b>${esc(v.shop || '—')}</b></div>
      <div class="spread"><span>وقت آخر نسخة من المحل</span><b class="num">${whenTxt(v.at)}</b></div>
      <div class="spread"><span>آخر فحص</span><b class="num">${whenTxt(v.checkedAt)}</b></div>
      <div class="spread"><span>الفحص التلقائي</span><b>${(v.everyMin || 1) === 1 ? 'كل دقيقة' : `كل <span class="num">${v.everyMin}</span> دقائق`}</b></div>
      <div class="spread"><span>عدد الفواتير في النسخة</span><b class="num">${v.invoices || 0}</b></div>
      <div class="spread"><span>جهاز المحل</span><b class="num" dir="ltr">${esc(v.computer || '')} · v${esc(v.version || '')}</b></div>
      <div class="spread"><span>الحاوية</span><b class="num" dir="ltr">${esc(v.bucket || '')}</b></div>
      ${v.error ? `<div class="err show">${esc(v.error.message)}</div>` : ''}
      ${v.version && typeof verNewer === 'function' && verNewer(v.version, APP.info.version) ? `<div class="err show">جهاز المحل على إصدار أحدث (${esc(v.version)}). حدّث البرنامج هنا ليعرض كل شيء.</div>` : ''}</div>
      <p class="faint small">يرفع جهاز المحل نسخة بعد البيع بدقيقة أو دقيقتين (مرة كل دقيقتين على الأكثر)، وهذا الجهاز يفحص كل دقيقة وينزّل الجديدة فقط. البيع والتعديل من جهاز المحل.</p>`,
    `<button class="btn ink" data-act="vwrefresh">${svg('refresh')}تحديث الآن</button><button class="btn ghost" data-act="vwforget">إلغاء الربط</button><button class="btn ghost" data-act="closedlg">إغلاق</button>`);
  },
  vwforget: async () => {
    if (!await confirmBox('إلغاء ربط جهاز العرض', 'يُحذف المفتاح والنسخة المحفوظة من هذا الجهاز ويعود لشاشة الإعداد. بيانات المحل والنسخ السحابية لا تتأثر.', 'إلغاء الربط')) return;
    const r = await window.salon.viewer.forget(); if (r && r.error) toast(r.error);
  },
});

/* buttons that only change data: hidden on the view-only computer (the main process refuses them anyway) */
const VIEW_WRITE_ACTS = ['qset', 'qnext', 'newvoucher', 'newprod', 'newemp', 'newcat', 'markall', 'handover', 'golive', 'giftacc', 'decide', 'weekoff', 'tpdel', 'tpadd', 'setpin',
  'savesettings', 'saveperms', 'resetperms', 'refund', 'payapproveall', 'payadj', 'newuser', 'newrem', 'newpurch', 'newexp', 'newadv', 'giftdep', 'endcashtemp', 'editcr',
  'delusage', 'delrem', 'delexp', 'delcat', 'closepay', 'attset', 'attout', 'attcell', 'hol', 'devrevoke', 'devcode'];
document.addEventListener('DOMContentLoaded', () => {
  const st = document.createElement('style');
  st.textContent = VIEW_WRITE_ACTS.map((a) => `body.viewer [data-act="${a}"]`).join(',') + ',body.viewer [data-act="go"][data-arg="pos"],body.viewer .statusbar .hide-sm:has(kbd){display:none!important}';
  document.head.appendChild(st);
});
document.addEventListener('click', (e) => {
  if (!isViewer()) return;
  const el = e.target.closest('[data-act]');
  if (el && (VIEW_WRITE_ACTS.includes(el.dataset.act) || (el.dataset.act === 'go' && el.dataset.arg === 'pos'))) { e.preventDefault(); e.stopImmediatePropagation(); toast('هذا الجهاز للعرض فقط: التعديل والبيع من جهاز المحل'); }
}, true);
document.addEventListener('keydown', (e) => { if (isViewer() && APP.me && (e.key === 'F2' || e.key === 'F4')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
