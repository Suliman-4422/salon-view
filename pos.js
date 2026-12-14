/* Sale screen (1.3, owner's notes of 27 Nov 2026): coloured tiles per section, each stylist's
   waiting load visible before the invoice, then one numbered invoice printed in several copies. */
'use strict';
const POS = { cat: 'الكل', pick: null, lines: [], phone: '', name: '', home: false, pay: 'cash', split: { cash: '', card: '', transfer: '', gift: '' }, giftId: '', offerId: '', lastEmp: null, data: null, load: null, lastInv: null };

/* One colour and icon per section, the same everywhere. */
const CAT_STYLE = { 'الكل': [0, 'grid'], 'شعر': [1, 'scissors'], 'صبغة': [7, 'drop'], 'مكياج': [3, 'brush'], 'أظافر': [4, 'hand'], 'بشرة': [6, 'face'], 'أخرى': [8, 'star'], 'منتجات': [5, 'box'] };
function catStyle(c) {
  if (CAT_STYLE[c]) return CAT_STYLE[c];
  let h = 0; for (const ch of String(c)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [(h % 8) + 1, 'star'];
}
const catVar = (c) => { const [n] = catStyle(c); return n ? `var(--c${n})` : 'var(--ink)'; };

PAGES.pos = async () => {
  const [services, employees, products, offers, gifts, load] = await Promise.all([call('listServices'), call('listEmployees'), call('listProducts'), can('offers') ? call('listOffers') : [], call('listGiftAccounts'), call('queueToday').catch(() => null)]);
  // products used up by services (price 0) are not sold at the counter
  POS.data = { services, stylists: employees.filter((e) => e.is_stylist), staff: employees, products: products.filter((p) => p.qty >= 1 && p.price > 0), offers, gifts: gifts.filter((g) => g.balance > 0) };
  POS.load = load;
  if (POS.offerId && !offers.find((o) => o.id === +POS.offerId)) POS.offerId = '';
  return simpleMode() ? '<div id="pos-root"></div>'
    : `<div class="head"><div><h1>نقطة البيع</h1><p>اختاري الخدمة ثم الكوافيرة، واكتبي اسم العميلة، ثم أصدري الفاتورة.</p></div>
    <div class="actions"><button class="btn ghost" data-act="posclear">${svg('trash')}تفريغ</button></div></div><div id="pos-root"></div>`;
};
AFTER.pos = () => {
  paintPos();
  clearInterval(APP.posTimer);
  APP.posTimer = setInterval(() => { if (current() === 'pos' && APP.me) posRefreshLoad(); else clearInterval(APP.posTimer); }, 60000);
};

function posPrice(sv, attrs) {
  if (!sv.dims.length) return sv.price;
  const k = sv.dims.map((d) => attrs[d]).join('|');
  return sv.dims.every((d) => attrs[d]) ? (sv.prices[k] ?? null) : null;
}
const fromPrice = (sv) => { if (!sv.dims.length) return { v: sv.price, from: false }; const v = Object.values(sv.prices); return { v: v.length ? Math.min(...v) : null, from: v.length > 1 }; };
const DIMS_UI = { length: ['الطول', ['طويل', 'وسط', 'قصير']], color: ['اللون', ['لون واحد', 'مزج ألوان']], density: ['الكثافة', ['كثيف', 'عادي']], texture: ['نوع الشعر', ['خشن', 'وسط', 'ناعم']], type: ['النوع', []] };
const dimVals = (d, sv) => (d === 'type' ? sv.typeValues || [] : DIMS_UI[d][1]);
const posOffer = () => (POS.data && POS.offerId ? POS.data.offers.find((o) => o.id === +POS.offerId) : null);
const ZERO = { net: 0, vat: 0, total: 0, discount: 0, fee: 0, before: 0, uplift: 0, feeLines: [] };
const posReq = () => ({ lines: POS.lines.map((l) => ({ kind: l.kind, refId: l.refId, attrs: l.attrs, employeeId: l.employeeId, qty: l.qty })), home: POS.home, offerId: POS.offerId ? +POS.offerId : null });

/* Each stylist today: customers, finished, waiting, and minutes until she is free (owner's note 6). */
const loadOf = (id) => (POS.load && POS.load.stylists.find((s) => s.id === id)) || null;
function loadText(st) {
  if (!st) return '';
  if (st.absent) return 'غائبة اليوم';
  const parts = [];
  if (st.total) parts.push(`اليوم ${st.total} · انتهت ${st.done}`);
  parts.push(st.waitMin ? `انتظار ~${st.waitMin} د` : 'متاحة الآن');
  return parts.join(' · ');
}
const loadLevel = (st) => (!st ? '' : st.absent ? 'off' : !st.waitMin ? 'free' : st.waitMin <= 30 ? 'soon' : 'busy');
function loadStrip() {
  const L = POS.load; if (!L || !L.stylists.length) return '';
  return `<div class="pos-load" id="pos-load"><span class="pl-t">${svg('bell')}الكوافيرات الآن</span>${L.stylists.map((st) => `<div class="pl ${loadLevel(st)}" title="${esc(loadText(st))}">
    <b>${esc(st.name)}</b><small>${st.absent ? 'غائبة' : st.waitMin ? `<span class="num">${st.waiting + st.serving}</span> أمامها · <span class="num">~${st.waitMin}</span> د` : 'متاحة'}</small></div>`).join('')}</div>`;
}
async function posRefreshLoad() {
  try { POS.load = await call('queueToday'); } catch (_) { return; }
  const el = $('#pos-load'); if (el) el.outerHTML = loadStrip();
}

/* Totals come from the same code that issues the invoice (home percent, minimum, offer). */
let posSeq = 0;
async function paintPos() {
  const root = $('#pos-root'); if (!root || !POS.data) return;
  const seq = ++posSeq;
  let t = ZERO;
  if (POS.lines.length) { try { t = await call('quoteInvoice', posReq()); } catch (e) { toast(e.message); } }
  if (seq !== posSeq || !$('#pos-root')) return;
  POS.total = t.total;
  const { services, products, offers, gifts } = POS.data, s = APP.settings;
  const cats = ['الكل', ...new Set(services.map((x) => x.cat)), ...(products.length ? ['منتجات'] : [])];
  if (!cats.includes(POS.cat)) POS.cat = 'الكل';
  const list = POS.cat === 'منتجات' ? [] : services.filter((x) => POS.cat === 'الكل' || x.cat === POS.cat);
  const empName = (id) => (POS.data.staff.find((e) => e.id === id) || {}).name || '';
  const tiles = POS.cat === 'منتجات'
    ? products.map((pr) => `<button class="tile" style="--tc:${catVar('منتجات')}" data-act="posprod" data-arg="${pr.id}"><b>${esc(pr.name)}</b><span class="num">${fmt(pr.price, 0)}</span></button>`)
    : list.map((x) => { const f = fromPrice(x); return `<button class="tile" style="--tc:${catVar(x.cat)}" data-act="possvc" data-arg="${x.id}"><b>${esc(x.name)}</b><span>${f.v == null ? '' : `${f.from ? 'من ' : ''}<span class="num">${fmt(f.v, 0)}</span>`}</span></button>`; });
  const PAY = [['cash', 'كاش', 'cash'], ['card', 'شبكة', 'pos'], ['transfer', 'تحويل', 'in'], ...(gifts.length ? [['gift', 'هدية', 'gift']] : []), ['split', 'تقسيم', 'split']];
  const giftSel = `<div class="field"><label>جهة الهدية</label><select class="input" id="pos-gift"><option value="">اختاري الجهة</option>${gifts.map((g) => `<option value="${g.id}" ${+POS.giftId === g.id ? 'selected' : ''}>${esc(g.name)} · الرصيد ${fmt(g.balance)}</option>`).join('')}</select></div>`;
  const homeNote = s.homeMode === 'fee' ? `رسوم ${fmt(s.homeFee, 0)}` : 'زيادة حسب الخدمة';
  root.innerHTML = `<div class="pos2"><section class="pos-main">
    ${loadStrip()}
    <div class="pos-cats">${cats.map((c) => { const [, ic] = catStyle(c); return `<button class="${c === POS.cat ? 'on' : ''}" style="--tc:${catVar(c)}" data-act="poscat" data-arg="${esc(c)}">${svg(ic)}<span>${esc(c)}</span></button>`; }).join('')}</div>
    <div class="tiles">${tiles.join('') || '<div class="empty">لا يوجد شيء في هذا القسم</div>'}</div>
  </section>
  <aside class="pos-cart">
    <div class="pc-h"><h2>فاتورة جديدة</h2><span class="faint">${POS.lines.length ? `${POS.lines.length} ${POS.lines.length === 1 ? 'بند' : 'بنود'}` : ''}</span>
      <span class="spacer"></span>${POS.lastInv ? `<button class="btn sm ghost" data-act="poslast" title="آخر فاتورة">${svg('print')}آخر فاتورة</button>` : ''}${POS.lines.length ? `<button class="btn sm ghost" data-act="posclear" title="تفريغ">${svg('trash')}تفريغ</button>` : ''}</div>
    <div class="pc-cust"><div class="field"><label>اسم العميلة${s.requireCustomerName ? ' <span class="req">*</span>' : ''}</label><input class="input" id="pos-name" value="${esc(POS.name)}" autocomplete="off"></div>
      <div class="field"><label>الجوال <span class="faint">(اختياري)</span></label><input class="input num" dir="ltr" id="pos-phone" value="${esc(POS.phone)}" placeholder="05xxxxxxxx" inputmode="numeric"></div></div>
    <div class="lines">${POS.lines.length ? POS.lines.map((l, i) => { const st = l.employeeId ? loadOf(l.employeeId) : null; return `<div class="ln" style="--tc:${catVar(l.cat || 'منتجات')}"><div><span class="ln-name">${esc(l.name)}</span><small>${l.employeeId ? 'الكوافيرة: ' + esc(empName(l.employeeId)) + (st && st.waitMin ? ` · انتظار ~<span class="num">${st.waitMin}</span> د` : '') : 'منتج'}${l.qty > 1 ? ` · ×${l.qty}` : ''}</small></div>
      <span class="num">${fmt(l.price * (l.qty || 1))}</span><button class="icon-btn" style="width:28px;height:28px" data-act="posrm" data-arg="${i}" aria-label="حذف">${svg('x')}</button></div>`; }).join('') : `<div class="empty pc-empty">${svg('pos')}<span>اضغطي على خدمة لإضافتها</span></div>`}</div>
    <div class="pc-opts">${offers.length ? `<select class="input" id="pos-offer"><option value="">بدون عرض</option>${offers.map((o) => `<option value="${o.id}" ${+POS.offerId === o.id ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select>` : ''}
      <label class="chip-check ${POS.home ? 'on' : ''}"><input type="checkbox" id="pos-home" ${POS.home ? 'checked' : ''}>${svg('home')}<span>خدمة في البيت</span></label>
      ${POS.home ? `<span class="faint small">${homeNote}، والحد الأدنى <span class="num">${fmt(s.homeMin, 0)}</span></span>` : ''}</div>
    <div class="tot">${t.uplift ? `<div><span class="muted">زيادة الخدمة في البيت</span><span class="num">${fmt(t.uplift)}</span></div>` : ''}${t.discount ? `<div><span class="muted">المجموع</span><span class="num">${fmt(t.before)}</span></div><div><span class="muted">خصم: ${esc((posOffer() || {}).name || '')}</span><span class="num">−${fmt(t.discount)}</span></div>` : ''}
      ${t.feeLines.map((f) => `<div><span class="muted">${esc(f.name)}</span><span class="num">${fmt(f.gross)}</span></div>`).join('')}
      <div><span class="muted">قبل الضريبة</span><span class="num">${fmt(t.net)}</span></div><div><span class="muted">الضريبة ${Math.round(s.vatRate * 100)}%</span><span class="num">${fmt(t.vat)}</span></div></div>
    <div class="pc-pay"><div class="paym">${PAY.map(([k, l, ic]) => `<button class="${POS.pay === k ? 'on' : ''}" data-act="pospay" data-arg="${k}">${svg(ic)}<span>${l}</span></button>`).join('')}</div>
      ${POS.pay === 'gift' ? giftSel : ''}
      ${POS.pay === 'split' ? `<div class="grid ${gifts.length ? 'g2' : 'g3'}">${[['cash', 'كاش'], ['card', 'شبكة'], ['transfer', 'تحويل'], ...(gifts.length ? [['gift', 'هدية']] : [])].map(([k, l]) => `<div class="field"><label>${l}</label><input class="input num" dir="ltr" data-split="${k}" value="${esc(POS.split[k])}" inputmode="decimal"></div>`).join('')}</div>${gifts.length ? giftSel : ''}` : ''}</div>
    <button class="paybtn" data-act="posissue" ${POS.lines.length ? '' : 'disabled'}><span>${svg('print')}إصدار وطباعة${s.invoiceCopies > 1 ? ` <small>(${s.invoiceCopies} نسخ)</small>` : ''}</span><b class="num">${fmt(t.total)}</b></button>
  </aside></div>`;
  $('#pos-phone').oninput = async (e) => {
    POS.phone = e.target.value.trim();
    if (/^05\d{8}$/.test(POS.phone)) { const c = await call('findCustomer', { phone: POS.phone }); if (c && c.name && !POS.name) { POS.name = c.name; $('#pos-name').value = c.name; } }
  };
  $('#pos-name').oninput = (e) => { POS.name = e.target.value; };
  if ($('#pos-offer')) $('#pos-offer').onchange = (e) => { POS.offerId = e.target.value; paintPos(); };
  if ($('#pos-gift')) $('#pos-gift').onchange = (e) => { POS.giftId = e.target.value; };
  $('#pos-home').onchange = (e) => { POS.home = e.target.checked; paintPos(); };
  $$('[data-split]').forEach((el) => { el.oninput = () => { POS.split[el.dataset.split] = el.value; }; });
}

function posAddPick() {
  const p = POS.pick, sv = POS.data.services.find((s) => s.id === p.svcId), price = posPrice(sv, p.attrs);
  if (price == null || !p.emp) return false;
  const at = sv.dims.map((d) => p.attrs[d]).join(' · ');
  POS.lines.push({ kind: 'service', refId: sv.id, cat: sv.cat, attrs: { ...p.attrs }, employeeId: p.emp, qty: 1, price, name: sv.name + (at ? ` (${at})` : '') });
  POS.lastEmp = p.emp; POS.pick = null; return true;
}
/* Options and stylist for one service. Each stylist shows her next call number and the wait. */
function paintPicker() {
  const p = POS.pick; if (!p) return;
  const sv = POS.data.services.find((x) => x.id === p.svcId), price = posPrice(sv, p.attrs);
  openDialog(esc(sv.name), `<div class="picker in-dlg" style="--tc:${catVar(sv.cat)}">
    ${sv.dims.map((d) => `<div class="row"><label>${DIMS_UI[d][0]}</label><div class="seg big">${dimVals(d, sv).map((v) => `<button class="${p.attrs[d] === v ? 'on' : ''}" data-act="posattr" data-dim="${d}" data-arg="${esc(v)}">${v}</button>`).join('')}</div></div>`).join('')}
    <div class="row top"><label>الكوافيرة</label><div class="staff-pick">${POS.data.stylists.map((e) => { const st = loadOf(e.id); return `<button class="${p.emp === e.id ? 'on' : ''} ${loadLevel(st)}" data-act="posemp" data-arg="${e.id}">
      <b>${esc(e.name)}</b>${st ? `<small>${st.absent ? 'غائبة اليوم' : `رقمها التالي <span class="num">${st.nextNo}</span>`}</small><small>${st.absent ? '' : st.waitMin ? `${st.waiting + st.serving} أمامها · ~<span class="num">${st.waitMin}</span> د` : 'متاحة الآن'}</small>` : ''}</button>`; }).join('')}</div></div>
    <div class="spread pk-price"><span class="faint">${price == null ? 'اختاري الخيارات لمعرفة السعر' : 'اضغطي اسم الكوافيرة لإضافة الخدمة'}</span><span class="price num">${price == null ? '' : fmt(price)}</span></div></div>`,
  `<button class="btn ghost" data-act="closedlg">إلغاء</button>`, 'wide');
}
const resetPos = () => Object.assign(POS, { pick: null, lines: [], phone: '', name: '', home: false, pay: 'cash', offerId: '', giftId: '', reqId: null, reqFor: null });

function pickerStep() {
  if (posAddPick()) { closeDialog(); paintPos(); toast('أُضيفت الخدمة'); } else paintPicker();
}
const callText = (inv) => (inv.queue || []).map((q) => `${q.name} ${q.no}`).join(' · ');
Object.assign(ACTIONS, {
  poscat: (el) => { POS.cat = el.dataset.arg; paintPos(); },
  possvc: (el) => {
    const sv = POS.data.services.find((s) => s.id === +el.dataset.arg);
    POS.pick = { svcId: sv.id, attrs: {}, emp: null };
    sv.dims.forEach((d) => { POS.pick.attrs[d] = d === 'density' ? 'عادي' : d === 'texture' ? 'وسط' : d === 'color' ? 'لون واحد' : null; });
    paintPicker();
    dlg.addEventListener('close', () => { POS.pick = null; }, { once: true });
  },
  posattr: (el) => { POS.pick.attrs[el.dataset.dim] = el.dataset.arg; pickerStep(); },
  // choosing the stylist adds the service straight away once its price is known
  posemp: (el) => { POS.pick.emp = +el.dataset.arg; pickerStep(); },
  posprod: (el) => {
    const pr = POS.data.products.find((x) => x.id === +el.dataset.arg);
    const ex = POS.lines.find((l) => l.kind === 'product' && l.refId === pr.id);
    if (ex) { if (ex.qty < pr.qty) ex.qty += 1; else toast(`المتوفر من ${pr.name} ${pr.qty} فقط`); } else POS.lines.push({ kind: 'product', refId: pr.id, qty: 1, price: pr.price, name: pr.name, employeeId: null, cat: 'منتجات' });
    paintPos();
  },
  posrm: (el) => { POS.lines.splice(+el.dataset.arg, 1); paintPos(); },
  pospay: (el) => { POS.pay = el.dataset.arg; if (POS.pay === 'split') POS.split = { cash: '', card: String(POS.total || 0), transfer: '', gift: '' }; if (POS.pay === 'gift' && POS.data.gifts.length === 1) POS.giftId = String(POS.data.gifts[0].id); paintPos(); },
  posclear: () => { resetPos(); paintPos(); },
  poslast: () => { if (POS.lastInv) showInvoice(POS.lastInv); },
  posissue: async () => {
    if (!POS.lines.length || POS.issuing) return;
    if (APP.settings.requireCustomerName && !POS.name.trim()) { toast('اكتبي اسم العميلة'); $('#pos-name') && $('#pos-name').focus(); return; }
    if (POS.phone && !/^05\d{8}$/.test(POS.phone)) { toast('رقم الجوال يبدأ بـ 05 ويتكون من 10 أرقام'); return; }
    const pay = POS.pay === 'split' ? { method: 'split', cash: +POS.split.cash || 0, card: +POS.split.card || 0, transfer: +POS.split.transfer || 0, gift: +POS.split.gift || 0 } : { method: POS.pay };
    if (POS.pay === 'gift' || pay.gift) { if (!POS.giftId) { toast('اختاري جهة الهدية'); return; } pay.giftAccountId = +POS.giftId; }
    const req = { ...posReq(), customer: { phone: POS.phone, name: POS.name.trim() }, pay };
    // the same sale pressed again after a dropped connection keeps its id, so it is issued once
    const key = JSON.stringify(req);
    if (POS.reqFor !== key || !POS.reqId) { POS.reqId = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()); POS.reqFor = key; }
    POS.issuing = true;
    let inv;
    try { inv = await tryCall('createInvoice', { ...req, reqId: POS.reqId }); } finally { POS.issuing = false; }
    if (!inv) return;
    resetPos(); POS.lastInv = inv.id; render(); refreshCash();
    toast(inv.queue && inv.queue.length ? `رقم النداء: ${callText(inv)}` : `صدرت الفاتورة ${inv.no}`);
    showInvoice(inv, { fresh: true });
  },
});
document.addEventListener('keydown', (e) => { if (e.key === 'F9' && current() === 'pos' && APP.me && !dlg.open) { e.preventDefault(); ACTIONS.posissue(); } });

/* Print jobs: the invoice (one copy for the customer by default, or N labelled copies), then a service ticket per beautician. */
async function invoiceJobs(inv) {
  const s = APP.settings, qr = await window.salon.qr(inv.qr);
  const n = Math.max(1, Math.min(5, +s.invoiceCopies || 1)), labels = s.copyLabels || [];
  const jobs = Array.from({ length: n }, (_, i) => ({ name: n > 1 ? `${inv.no}-${i + 1}` : inv.no, label: labels[i] || `نسخة ${i + 1}`, html: Print.receipt(inv, s, qr, n > 1 ? (labels[i] || `نسخة ${i + 1}`) : '') }));
  if (s.printSlips && inv.type === 'invoice') {
    const groups = {};
    inv.lines.filter((l) => l.employee_id && l.kind === 'service').forEach((l) => { (groups[l.employee] = groups[l.employee] || []).push(l); });
    for (const [emp, lines] of Object.entries(groups)) jobs.push({ name: `${inv.no}-${emp}`, label: 'تذكرة ' + emp, html: Print.slip(inv, emp, lines, s) });
  }
  return jobs;
}
async function showInvoice(inv, { fresh } = {}) {
  if (typeof inv === 'number') inv = await call('getInvoice', { id: inv });
  const jobs = await invoiceJobs(inv);
  APP.lastJobs = jobs;
  const credit = inv.type === 'credit';
  openDialog(`${credit ? 'إشعار دائن' : 'فاتورة'} <span class="docno num">${esc(inv.no)}</span>`,
    `${fresh ? `<div class="spread"><b>صدرت الفاتورة رقم <span class="num">${esc(inv.no)}</span> بمبلغ <span class="num">${fmt(inv.total)}</span></b><span class="faint small">${jobs.map((j) => esc(j.label)).join(' · ')}</span></div>` : ''}
    <div class="receipt-prev">${jobs.map((j, i) => `<figure><figcaption>${esc(j.label)}</figcaption><iframe title="${esc(j.label)}" data-job="${i}"></iframe></figure>`).join('')}</div>
    <div class="faint small">${inv.queue && inv.queue.length ? `رقم النداء ${inv.queue.map((q) => `${esc(q.name)} <b class="num">${q.no}</b>`).join(' · ')} · ` : inv.queue_no ? `رقم النداء <b class="num">${inv.queue_no}</b> · ` : ''}الإرسال للهيئة: ${(Z_ST[inv.zatca_status] || Z_ST.pending)[0]} · ICV <span class="num">${inv.icv}</span></div>`,
    `<button class="btn ink" data-act="printlast">${svg('print')}طباعة ${jobs.length > 1 ? `الكل (${jobs.length})` : ''}</button>${jobs.length > 1 ? '<button class="btn" data-act="printlast" data-arg="0">الفاتورة فقط</button>' : ''}
     ${can('settings') ? `<button class="btn ghost" data-act="savexml" data-arg="${inv.id}">${svg('download')}ملف XML</button>` : ''}<span class="spacer"></span>
     ${!credit && !inv.refunded && can('refund') ? `<button class="btn ghost" data-act="refund" data-arg="${inv.id}">${svg('ret')}إشعار دائن (مرتجع)</button>` : ''}`, 'wide');
  $$('.receipt-prev iframe').forEach((fr) => {
    fr.srcdoc = jobs[+fr.dataset.job].html;
    fr.onload = () => { try { fr.style.height = (fr.contentDocument.body.scrollHeight + 6) + 'px'; } catch (_) { fr.style.height = '520px'; } };
  });
  if (fresh && APP.settings.silentPrint) printInvoice(jobs);
}
/* Direct printing needs the receipt printer's name; without it Windows asks once per paper and the service tickets got lost.
   So the first time, whoever sells picks the printer from a list; after that everything prints at once. */
async function receiptPrinterReady(jobs) {
  const s = APP.settings || {};
  let list = [];
  try { list = await window.salon.printers(); } catch (_) { list = []; }
  if (!list.length || (s.silentPrint && list.some((p) => p.name === s.printerName))) return true;
  return new Promise((resolve) => {
    const sorted = [...list].sort((a, b) => b.isDefault - a.isDefault);
    openDialog('اختاري طابعة الفواتير', `<p style="margin:0 0 12px">اختاري الطابعة الحرارية مرة واحدة. بعدها تُطبع الفاتورة وتذكرة كل كوافيرة معاً مباشرة، كل ورقة منفصلة.</p>
      <div style="display:flex;flex-direction:column;gap:8px">${sorted.map((p, i) => `<button class="btn" style="justify-content:space-between" data-pr="${i}"><span dir="ltr">${esc(p.name)}</span>${p.isDefault ? '<span class="faint small">الافتراضية</span>' : ''}</button>`).join('')}</div>`,
      '<button class="btn ghost" id="pr-win">طباعة عبر نافذة ويندوز هذه المرة</button><button class="btn ghost" data-act="closedlg">إلغاء</button>');
    let done = false; const finish = (v) => { if (!done) { done = true; resolve(v); } };
    $$('#dlg [data-pr]').forEach((b) => { b.onclick = async () => {
      const r = await call('setReceiptPrinter', { name: sorted[+b.dataset.pr].name }).catch((e) => ({ error: e.message }));
      if (r && r.error) return dlgErr(r.error);
      APP.settings = r; closeDialog(); finish(true);
    }; });
    $('#pr-win').onclick = () => { closeDialog(); finish(true); };
    dlg.addEventListener('close', () => finish(false), { once: true });
  });
}
/* Once everything is printed the invoice window closes by itself, back to the sale screen for the next customer.
   If printing failed or Cancel was pressed it stays open to print again. */
async function printInvoice(jobs) {
  if (!(await receiptPrinterReady(jobs))) return;
  const r = await printJobs(jobs);
  if (r.error || !Array.isArray(r.data) || !r.data.length || !r.data.every(Boolean)) return;
  if (!jobs.every((j) => (APP.lastJobs || []).includes(j))) return;
  if (dlg.open && $('#dlg .receipt-prev')) closeDialog();
  if (!dlg.open) toast('تمت الطباعة');
}
Object.assign(ACTIONS, {
  printlast: (el) => { const j = APP.lastJobs || []; printInvoice(el.dataset.arg != null && el.dataset.arg !== '' ? [j[+el.dataset.arg]] : j); },
  savexml: (el) => window.salon.saveXml(+el.dataset.arg),
  viewinv: (el) => showInvoice(+el.dataset.arg),
  refund: async (el) => {
    const id = +el.dataset.arg;
    openDialog('إشعار دائن (مرتجع)', `<p style="margin:0" class="muted">يُلغى أثر الفاتورة بالكامل بإشعار دائن مرسل للهيئة، ويُخصم مبلغ الكاش من الصندوق. لا يمكن حذف الفاتورة نفسها.</p>
      <div class="field"><label>سبب الإرجاع</label><input class="input" name="reason" placeholder="مثال: الخدمة لم تكتمل"></div>`,
    `<button class="btn ink" id="rf-ok">إصدار الإشعار</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    $('#rf-ok').onclick = async () => {
      try { const cn = await call('refundInvoice', { id, reason: formData().reason }); toast('صدر ' + cn.no); refreshCash(); showInvoice(cn); if (current() === 'invoices') render(); } catch (e) { dlgErr(e.message); }
    };
  },
});
