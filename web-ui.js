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
