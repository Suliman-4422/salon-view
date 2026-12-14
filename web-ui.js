/* The phone page: the first screen links the phone (no other device types), and the parts of the
   window that only make sense in the installed program are hidden. Loaded after viewer.js. */
'use strict';
document.documentElement.classList.add('web');
showSetup = function webSetup() { // eslint-disable-line no-global-assign
  document.body.classList.add('web');
  $('.app').classList.add('locked'); $('#login').hidden = false; renderTools();
  $('#login').innerHTML = `<div class="login-card setup"><div class="login-hero"><div><h1>بيانات المحل</h1><p>عرض المالك من الجوال</p></div>
    <div class="meta"><span>الإصدار <span class="num">${esc(APP.info.version)}</span></span><span>${langBtn().replace('tb-btn', 'btn ghost')}</span></div></div><div class="login-form"></div></div>`;
  viewerSetup();
  const back = $('#login [data-act="setupback"]'); if (back) back.remove();
  // opened from another device's QR or link: the key is already here, only the passphrase is asked for (once)
  if (APP.info.prefill) {
    const ta = $('#vw-conn textarea[name="code"]'), det = $('#vw-conn details');
    ta.closest('.field').hidden = true; det.hidden = true;
    det.insertAdjacentHTML('beforebegin', '<p class="web-ready" id="web-ready">المفتاح وصل من الجهاز الآخر. اكتب كلمة سر التشفير مرة واحدة فقط.</p>');
  }
  if (APP.info.linked && APP.info.error) {
    cloudErr('vw-err', APP.info.error);
    $('#login .setup-go').insertAdjacentHTML('beforeend', `<button class="btn" data-act="webretry">${svg('refresh')}إعادة المحاولة</button><button class="btn ghost" data-act="vwforget">إلغاء الربط</button>`);
  }
};
ACTIONS.webretry = () => location.reload();
document.addEventListener('DOMContentLoaded', () => document.body.classList.add('web'));

/* phone: the explorer list (all pages) opens from a menu button in place of the desktop ribbon */
const webMenu = (open) => {
  const side = $('#side'); if (!side) return;
  const on = open === undefined ? !side.classList.contains('open') : open;
  side.classList.toggle('open', on); document.body.classList.toggle('web-menu', on);
  const b = $('#web-menu'); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
};
document.addEventListener('DOMContentLoaded', () => {
  $('.tb-app').insertAdjacentHTML('afterbegin', '<button class="web-menu-btn" id="web-menu" type="button" aria-controls="side" aria-expanded="false" title="الصفحات"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>');
  $('#web-menu').addEventListener('click', () => webMenu());
  document.body.insertAdjacentHTML('beforeend', '<div class="web-scrim" id="web-scrim"></div>');
  $('#web-scrim').addEventListener('click', () => webMenu(false));
  window.addEventListener('hashchange', () => webMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') webMenu(false); });
});

/* ---------- one more device: scan this code (or open the link) there; the storage key is never typed again ---------- */
const vwInfoBase = ACTIONS.vwinfo;
ACTIONS.vwinfo = async (el) => {
  await vwInfoBase(el);
  const f = $('#dlg [data-act="vwforget"]');
  if (f && !$('#dlg [data-act="weblink"]')) f.insertAdjacentHTML('beforebegin', `<button class="btn" data-act="weblink">${svg('link')}ربط جهاز آخر</button>`);
};
ACTIONS.weblink = async () => {
  const r = await window.salon.viewer.link(); if (r.error) return toast(r.error);
  openDialog('ربط جهاز آخر', `<ol class="setup-steps"><li>افتح كاميرا الجهاز الآخر وصوّر هذا الرمز.</li><li>اكتب كلمة سر التشفير (مرة واحدة على كل جهاز).</li><li>بعدها الدخول برمز المالك فقط.</li></ol>
    <div class="web-qr" id="web-qr" dir="ltr">${await window.salon.qr(r.data.url)}</div>
    <p class="faint small">الرمز يحتوي مفتاح القراءة. لا ترسله لغيرك ولا تحفظ له صورة.</p>`,
  `<button class="btn ink" id="wl-copy">نسخ الرابط</button><button class="btn ghost" data-act="closedlg">إغلاق</button>`);
  $('#wl-copy').onclick = async () => { try { await navigator.clipboard.writeText(r.data.url); toast('نُسخ الرابط. افتحه في الجهاز الآخر'); } catch (_) { toast('تعذّر النسخ. استخدم الرمز المصوّر'); } };
};
I18N.add({ 'ربط جهاز آخر': 'Link another device', 'المفتاح وصل من الجهاز الآخر. اكتب كلمة سر التشفير مرة واحدة فقط.': 'The key came from the other device. Type the encryption passphrase, just once.',
  'افتح كاميرا الجهاز الآخر وصوّر هذا الرمز.': "Open the other device's camera and scan this code.", 'اكتب كلمة سر التشفير (مرة واحدة على كل جهاز).': 'Type the encryption passphrase (once on each device).', 'بعدها الدخول برمز المالك فقط.': 'After that, only the owner PIN is needed.',
  'الرمز يحتوي مفتاح القراءة. لا ترسله لغيرك ولا تحفظ له صورة.': 'This code holds the read key. Do not send it to others or keep a photo of it.', 'نسخ الرابط': 'Copy link', 'نُسخ الرابط. افتحه في الجهاز الآخر': 'Link copied. Open it on the other device', 'تعذّر النسخ. استخدم الرمز المصوّر': 'Could not copy. Use the QR code' });
