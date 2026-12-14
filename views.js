/* Screens. Each page returns HTML; AFTER[page] wires inputs after it is on screen. */
'use strict';

const head = (title, sub, actions = '') => `<div class="head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="actions">${actions}</div></div>`;
const printBtns = () => `<button class="btn" data-act="printrep">${svg('print')}طباعة</button><button class="btn ghost" data-act="printrep" data-arg="pdf">${svg('pdf')}PDF</button><button class="btn ghost" data-act="imgrep">${svg('share')}صورة</button>`;
function monthNav(m) {
  return `<div class="seg"><button data-act="navq" data-k="m" data-arg="${addMonth(m, -1)}" aria-label="السابق">${svg('chevR')}</button><button class="on" style="min-width:120px;text-align:center">${monthName(m)}</button><button data-act="navq" data-k="m" data-arg="${addMonth(m, 1)}" aria-label="التالي">${svg('chevL')}</button></div>`;
}
function dateNav(d) {
  return `<div class="seg"><button data-act="navq" data-k="d" data-arg="${addDays(d, -1)}" aria-label="السابق">${svg('chevR')}</button><button class="on" style="min-width:150px;text-align:center">${dayName(d)} <span class="num">${fmtDate(d)}</span></button><button data-act="navq" data-k="d" data-arg="${addDays(d, 1)}" aria-label="التالي">${svg('chevL')}</button></div>`;
}
const qM = () => qs().get('m') || thisMonth();
const qD = () => qs().get('d') || todayISO();
function tbl(cols, rows, foot, cls = '') {
  return `<div class="tbl-wrap"><table class="tbl ${cls}"><thead><tr>${cols.map((c) => `<th class="${c[1] || ''}">${c[0]}</th>`).join('')}</tr></thead>
    <tbody>${rows.length ? rows.join('') : `<tr><td colspan="${cols.length}"><div class="empty">لا توجد بيانات</div></td></tr>`}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>`;
}
function setPrint(title, sub, body) { APP.print = { title, sub, body }; }
const pcell = (n) => `<td class="n">${fmt(n)}</td>`;
function ptable(cols, rows, foot) {
  return `<table><thead><tr>${cols.map((c) => `<th class="${c[1] || ''}">${c[0]}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table>`;
}

Object.assign(ACTIONS, {
  navq: (el) => { const p = qs(); p.set(el.dataset.k, el.dataset.arg); location.hash = '#/' + current() + '?' + p; },
  imgrep: () => { if (APP.print) imageReport(APP.print.title, APP.print.sub, APP.print.body); },
  printrep: (el) => { if (!APP.print) return; if (el.dataset.arg === 'pdf') printReport(APP.print.title, APP.print.sub, APP.print.body, APP.print.title, true); else previewReport(APP.print.title, APP.print.sub, APP.print.body, APP.print.title); },
});

/* ---------- home ---------- */
PAGES.home = async () => {
  const d = await call('dashboard'), t = d.today;
  const max = Math.max(1, ...d.week.map((w) => w.total));
  const top = [...t.staff].filter((s) => s.revenue).sort((a, b) => b.revenue - a.revenue).slice(0, 6);
  const tmax = Math.max(1, ...top.map((s) => s.revenue));
  return head('لوحة المعلومات', `${dayName(t.date)} ${fmtDate(t.date)} · كل الأرقام من الفواتير المسجلة`, `<button class="btn ink" data-act="go" data-arg="pos">${svg('pos')}فاتورة جديدة</button>`) + `
  <div class="kpis"><div class="kpi hero"><span class="l">مبيعات اليوم</span><span class="v num">${fmt(t.total)}<small>ر.س</small></span>
    <div class="split"><div>كاش<b class="num">${fmt(t.cash)}</b></div><div>شبكة وتحويل<b class="num">${fmt(t.bank)}</b></div><div>فواتير<b class="num">${t.count}</b></div></div></div>
    <div class="kpi"><span class="l">الكاش في المحل</span><span class="v num">${fmt(t.cashInShop)}</span><span class="s">يتراكم حتى يستلمه المالك</span></div>
    <div class="kpi"><span class="l">مصروفات اليوم</span><span class="v num">${fmt(t.expenses)}</span><span class="s">صافي اليوم <span class="num">${fmt(t.net)}</span></span></div>
    <div class="kpi"><span class="l">مبيعات الشهر</span><span class="v num">${fmt(d.monthTotal)}</span><span class="s">${monthName(thisMonth())}</span></div></div>
  <div class="grid g-dash"><div class="grid">
    <div class="card"><div class="card-h"><h2>آخر 7 أيام</h2><span class="faint">إجمالي المبيعات اليومية</span></div><div class="card-b"><div class="week">${d.week.map((w) => `<div class="col"><span class="num small faint">${fmt(w.total, 0)}</span><div class="pair"><i style="height:${Math.round(w.total / max * 100)}%"></i></div><span class="d">${dayName(w.date).replace('ال', '')}</span></div>`).join('')}</div></div></div>
    <div class="card"><div class="card-h"><h2>أعلى الموظفات اليوم</h2><a class="faint" href="#/daily">التقرير اليومي</a></div><div class="card-b"><div class="bars">${top.length ? top.map((s) => `<div class="bar-row"><span>${esc(s.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(s.revenue / tmax * 100)}%"></div></div><span class="num" style="text-align:left">${fmt(s.revenue)}</span></div>`).join('') : '<div class="empty">لا مبيعات بعد</div>'}</div></div></div>
  </div><div class="grid">
    <div class="card"><div class="card-h"><h2>التنبيهات</h2><a class="faint" href="#/alerts">الكل</a></div>${d.alerts.length ? `<div class="tbl-wrap"><table class="tbl"><tbody>${d.alerts.map((a) => `<tr><td>${esc(a.who ? a.who + ' · ' : '')}${esc(a.what)}</td><td class="n">${a.level ? `<span class="lv ${a.level}">${a.days != null ? (a.days < 0 ? 'منتهية' : `${a.days} يوم`) : 'تنبيه'}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">لا تنبيهات</div>'}</div>
    <div class="card"><div class="card-h"><h2>آخر الفواتير</h2><a class="faint" href="#/invoices">الكل</a></div><div class="tbl-wrap"><table class="tbl"><tbody>${d.recent.map((r) => `<tr class="click" data-act="viewinv" data-arg="${r.id}"><td><span class="docno num">${esc(r.no)}</span></td><td class="faint">${fmtTime(r.issued_at)}</td><td>${esc(r.customer_name || '')}</td><td class="n">${money(r.total)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><div class="card-h"><h2>الفوترة الإلكترونية</h2><a class="faint" href="#/zatca">التفاصيل</a></div><div class="card-b small"><div class="spread"><span>بانتظار الإرسال للهيئة</span><b class="num">${d.zatca.onboarded ? d.zatca.pending : 0}</b></div><div class="spread"><span>عداد الفواتير ICV</span><b class="num">${d.zatca.icv}</b></div><div class="spread"><span>الربط مع فاتورة</span><b>${d.zatca.onboarded ? 'مربوط' : 'بانتظار رمز OTP'}</b></div></div></div>
  </div></div>`;
};

/* ---------- invoices ---------- */
PAGES.invoices = async () => {
  const p = qs(), from = p.get('from') || addDays(todayISO(), -6), to = p.get('to') || todayISO(), q = p.get('q') || '';
  const rows = await call('listInvoices', { from, to, q });
  const sum = rows.reduce((a, r) => a + r.total, 0);
  return head('الفواتير', 'كل الفواتير محفوظة ويمكن إعادة طباعتها. التصحيح يكون بإشعار دائن فقط.') + `<div class="card"><div class="filters">
    <div class="field"><label>من</label><input class="input num" type="date" lang="en-GB" id="f-from" value="${from}"></div><div class="field"><label>إلى</label><input class="input num" type="date" lang="en-GB" id="f-to" value="${to}"></div>
    <div class="field" style="flex:1;min-width:220px"><label>بحث برقم الفاتورة أو الجوال أو الاسم أو الموظفة</label><input class="input" id="f-q" value="${esc(q)}"></div>
    <button class="btn" data-act="invfilter">عرض</button><button class="btn" data-act="daysum">${svg('print')}ملخص المبيعات</button></div>
    <div class="strip"><div><div class="l">عدد المستندات</div><div class="v num">${rows.length}</div></div><div><div class="l">الإجمالي</div><div class="v num">${fmt(sum)}</div></div><div><div class="l">كاش</div><div class="v num">${fmt(rows.reduce((a, r) => a + r.pay_cash, 0))}</div></div><div><div class="l">شبكة وتحويل</div><div class="v num">${fmt(rows.reduce((a, r) => a + r.pay_card + r.pay_transfer, 0))}</div></div></div>
    ${tbl([['الرقم'], ['التاريخ'], ['العميلة'], ['الموظفات'], ['الدفع'], ['الضريبة', 'n'], ['الإجمالي', 'n'], ['الحالة']], rows.map((r) => `<tr class="click" data-act="viewinv" data-arg="${r.id}">
      <td><span class="docno num">${esc(r.no)}</span></td><td class="num">${fmtDate(r.date)} ${fmtTime(r.issued_at)}</td><td>${esc(r.customer_name || '—')}${r.home ? ' <span class="tag">في البيت</span>' : ''}</td><td class="small">${esc((r.staff || '').replace(/,/g, ' · '))}</td>
      <td class="small">${[r.pay_cash && 'كاش', r.pay_card && 'شبكة', r.pay_transfer && 'تحويل', r.pay_gift && 'هدية'].filter(Boolean).join(' + ')}${r.calls ? ` <span class="faint">· نداء ${esc(r.calls)}</span>` : r.queue_no ? ` <span class="faint">· نداء <span class="num">${r.queue_no}</span></span>` : ''}</td><td class="n">${money(r.vat)}</td><td class="n">${money(r.total)}</td>
      <td>${r.type === 'credit' ? `<span class="tag solid">إشعار دائن</span>${r.zatca_status === 'rejected' ? ' ' + zatcaTag('rejected') : ''}` : r.refunded ? '<span class="tag">مرتجعة</span>' : zatcaTag(r.zatca_status)}</td></tr>`))}</div>`;
};
/* Going to the same address does not reload the page, so the button always re-renders. */
function goQuery(route, params) { const h = '#/' + route + '?' + params; if (location.hash === h) render(); else location.hash = h; }
/* «ملخص المبيعات»: today by default; the dates in the window change the slip at once */
async function daySumLoad() {
  const from = $('#ds-from').value || todayISO(), to = $('#ds-to').value || from;
  let d; try { d = await call('daySummary', { from, to }); } catch (err) { toast(err.message || String(err)); return; }
  const job = { name: 'ملخص-' + d.from + (d.to !== d.from ? '_' + d.to : ''), label: 'ملخص المبيعات', html: Print.summary(d, APP.settings) };
  APP.lastJobs = [job];
  if (d.todayOnly) for (const id of ['ds-from', 'ds-to']) { $('#' + id).value = d.from; $('#' + id).disabled = true; }
  $('#ds-sum').innerHTML = `الإجمالي <b class="num">${fmt(d.total)}</b> · عدد الفواتير <b class="num">${d.count}</b>`;
  const fr = $('#ds-frame');
  fr.onload = () => { try { fr.style.height = (fr.contentDocument.body.scrollHeight + 6) + 'px'; } catch (_) { fr.style.height = '520px'; } };
  fr.srcdoc = job.html;
}
ACTIONS.daysum = async () => {
  const t = todayISO();
  openDialog('ملخص المبيعات', `<div class="filters" style="margin-bottom:8px"><div class="field"><label>من</label><input class="input num" type="date" lang="en-GB" id="ds-from" value="${t}"></div>
      <div class="field"><label>إلى</label><input class="input num" type="date" lang="en-GB" id="ds-to" value="${t}"></div><div class="faint" id="ds-sum" style="align-self:flex-end;padding-bottom:8px"></div></div>
    <div class="receipt-prev"><figure><iframe title="ملخص المبيعات" id="ds-frame"></iframe></figure></div>
    <div class="faint small">يُطبع على طابعة الفواتير. اليوم يظهر تلقائياً، ولأي يوم آخر غيّري «من» و«إلى».</div>`,
  `<button class="btn ink" data-act="printlast">${svg('print')}طباعة</button><span class="spacer"></span><button class="btn ghost" data-act="closedlg">إغلاق</button>`, 'wide');
  for (const id of ['ds-from', 'ds-to']) $('#' + id).addEventListener('change', () => { if ($('#ds-to').value < $('#ds-from').value) $('#ds-to').value = $('#ds-from').value; daySumLoad(); });
  await daySumLoad();
};
ACTIONS.invfilter = () => goQuery('invoices', new URLSearchParams({ from: $('#f-from').value, to: $('#f-to').value, q: $('#f-q').value }));

/* ---------- cash ---------- */
PAGES.cash = async () => {
  const c = await call('cashStatus');
  const TY = { sale: 'مبيعات كاش', expense: 'مصروف', receipt: 'سند قبض', payment: 'سند صرف', purchase: 'مشتريات', handover: 'استلام المالك' };
  return head('مجموع الكاش في المحل', 'الكاش الموجود فعلاً في الدرج. يتراكم يوماً بعد يوم، ويصبح صفراً عند استلام المالك فقط.', can('cash.reset') ? `<button class="btn ink" data-act="handover">${svg('download')}استلام وتصفير</button>` : '') + `
  <div class="kpis" style="grid-template-columns:1.4fr 1fr 1fr"><div class="kpi hero"><span class="l">الرصيد الحالي</span><span class="v num">${fmt(c.balance)}<small>ر.س</small></span><div class="split"><div>آخر استلام<b class="num">${c.handovers[0] ? fmtDate(c.handovers[0].date) : '—'}</b></div><div>مبلغه<b class="num">${c.handovers[0] ? fmt(c.handovers[0].amount) : '—'}</b></div></div></div>
    <div class="kpi"><span class="l">من يصفّر الرصيد</span><span class="v" style="font-size:1.1rem">المالك أو المدير</span><span class="s">الكاشير يرى الرصيد ولا يصفّره</span></div>
    <div class="kpi"><span class="l">يدخل في الرصيد</span><span class="v" style="font-size:1.1rem">كاش فقط</span><span class="s">الشبكة والتحويل خارج الدرج</span></div></div>
  <div class="grid g-dash"><div class="card"><div class="card-h"><h2>آخر الحركات</h2></div>${tbl([['الوقت'], ['النوع'], ['المرجع'], ['المبلغ', 'n'], ['الرصيد', 'n']], c.events.map((e) => `<tr ${e.type === 'handover' ? 'class="sub"' : ''}><td class="num">${fmtDate(e.date)} ${fmtTime(e.at)}</td><td>${TY[e.type] || e.type}</td><td class="small">${esc(e.ref || '')}</td><td class="n">${money(e.type === 'handover' ? -e.amount : e.amount)}</td><td class="n"><b>${money(e.balance)}</b></td></tr>`))}</div>
    <div class="card"><div class="card-h"><h2>سجل الاستلام</h2></div>${tbl([['التاريخ'], ['المستلم'], ['المبلغ', 'n']], c.handovers.map((h) => `<tr><td class="num">${fmtDate(h.date)} ${fmtTime(h.at)}</td><td>${esc(h.name || '')}</td><td class="n">${money(h.amount)}</td></tr>`))}</div></div>`;
};
ACTIONS.handover = async () => {
  const c = await call('cashStatus');
  if (!(c.balance > 0)) { toast('لا يوجد كاش لاستلامه'); return; }
  if (!await confirmBox('استلام الكاش', `سيُسجَّل استلام <b class="num">${fmt(c.balance)}</b> ر.س ويصبح مجموع الكاش في المحل صفراً.`, 'تأكيد الاستلام')) return;
  if (await tryCall('handover', { note: 'استلام المالك' }, 'سُجّل الاستلام وأصبح الرصيد صفراً')) render();
};

/* ---------- expenses and vouchers ---------- */
const GRP = { bank: 'بنك / إيجار / رسوم', cash: 'أغراض / أكل / سلف', draw: 'مسحوبات' };
PAGES.expenses = async () => {
  const m = qM(), [rows, cats] = await Promise.all([call('listExpenses', { from: m + '-01', to: m + '-31' }), call('expenseCats')]);
  const total = rows.reduce((a, r) => a + r.amount, 0);
  return head('المصروفات', 'كل مصروف كاش يُخصم من مجموع الكاش في المحل. التصنيفات مطابقة لورقة الخصومات.', `${monthNav(m)}<button class="btn ink" data-act="newexp">${svg('plus')}مصروف</button>`) + `
  <div class="card"><div class="strip">${['bank', 'cash', 'draw'].map((g) => `<div><div class="l">${GRP[g]}</div><div class="v num">${fmt(rows.filter((r) => r.grp === g).reduce((a, r) => a + r.amount, 0))}</div></div>`).join('')}<div><div class="l">الإجمالي</div><div class="v num">${fmt(total)}</div></div></div>
  ${tbl([['التاريخ'], ['التصنيف'], ['البيان'], ['الدفع'], ['المستخدم'], ['المبلغ', 'n'], ['']], rows.map((r) => `<tr><td class="num">${fmtDate(r.date)}</td><td>${esc(r.cat)}</td><td>${esc(r.note || '')}</td><td>${r.method === 'cash' ? 'كاش' : 'بنك'}</td><td class="small">${esc(r.user || '')}</td><td class="n">${money(r.amount)}</td>
    <td class="act">${can('settings') && !r.source ? `<button class="icon-btn" style="width:28px;height:28px" data-act="delexp" data-arg="${r.id}" aria-label="حذف">${svg('trash')}</button>` : ''}</td></tr>`))}</div>
  ${can('settings') || can('propose') ? `<div class="card mt"><div class="card-h"><h2>التصنيفات</h2><span class="faint small">${can('settings') ? '' : 'تعديلاتك تُرسل للمدير أو المالك للاعتماد'}</span><button class="btn sm" data-act="newcat">${svg('plus')}تصنيف</button></div>
    ${tbl([['التصنيف'], ['العمود في ورقة الخصومات'], ['']], cats.map((c) => `<tr><td>${esc(c.name)}</td><td>${GRP[c.grp]}</td><td class="act"><button class="btn sm ghost" data-act="newcat" data-arg='${esc(JSON.stringify(c))}'>تعديل</button><button class="icon-btn" style="width:28px;height:28px" data-act="delcat" data-arg="${c.id}" aria-label="حذف">${svg('trash')}</button></td></tr>`))}</div>` : ''}`;
};
ACTIONS.newexp = async () => {
  const cats = await call('expenseCats');
  openDialog('مصروف جديد', `<div class="form-grid"><div class="field span2"><label>التصنيف</label><select class="input" name="cat_id">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
    <div class="field"><label>المبلغ</label><input class="input num" dir="ltr" name="amount" inputmode="decimal"></div><div class="field"><label>الدفع</label><select class="input" name="method"><option value="cash">كاش من الدرج</option><option value="bank">بنك</option></select></div>
    <div class="field span3"><label>البيان</label><input class="input" name="note"></div><div class="field"><label>التاريخ</label><input class="input num" type="date" lang="en-GB" name="date" value="${todayISO()}" ${APP.me.role === 'cashier' ? 'readonly' : ''}></div></div>`,
  `<button class="btn ink" id="ex-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#ex-ok').onclick = async () => { try { await call('saveExpense', formData()); closeDialog(); toast('حُفظ المصروف'); render(); } catch (e) { dlgErr(e.message); } };
};
ACTIONS.delexp = async (el) => { if (await confirmBox('حذف المصروف', 'سيُحذف هذا المصروف نهائياً ويُسجّل ذلك في سجل العمليات.', 'حذف')) { await tryCall('deleteExpense', { id: +el.dataset.arg }, 'حُذف'); render(); } };
ACTIONS.newcat = (el) => {
  const c = el && el.dataset && el.dataset.arg ? JSON.parse(el.dataset.arg) : { name: '', grp: 'cash' };
  openDialog(c.id ? 'تعديل تصنيف' : 'تصنيف مصروف', `<div class="form-grid"><div class="field span2"><label>الاسم</label><input class="input" name="name" value="${esc(c.name)}"></div><div class="field span2"><label>العمود</label><select class="input" name="grp">${Object.entries(GRP).map(([k, v]) => `<option value="${k}" ${c.grp === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>`,
    `<button class="btn ink" id="ct-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#ct-ok').onclick = async () => { try { const r = await call('saveExpenseCat', { ...formData(), id: c.id }); closeDialog(); toast(r && r.pending ? 'أُرسل التعديل للاعتماد' : 'حُفظ التصنيف'); render(); } catch (e) { dlgErr(e.message); } };
};
ACTIONS.delcat = async (el) => {
  if (!await confirmBox('حذف التصنيف', 'إذا كان التصنيف مستخدماً في مصروفات سابقة يُخفى فقط وتبقى المصروفات باسمه.', 'حذف')) return;
  const r = await tryCall('deleteExpenseCat', { id: +el.dataset.arg }); if (r) { toast(r.pending ? 'أُرسل طلب الحذف للاعتماد' : 'حُذف التصنيف'); render(); }
};
PAGES.vouchers = async () => {
  const m = qM(), rows = await call('listVouchers', { from: m + '-01', to: m + '-31' });
  return head('سندات القبض والصرف', 'سند القبض لأي مبلغ يدخل غير المبيعات، وسند الصرف لأي مبلغ يخرج غير المصروفات المصنفة.', `${monthNav(m)}<button class="btn" data-act="newvoucher" data-arg="receipt">${svg('in')}سند قبض</button><button class="btn" data-act="newvoucher" data-arg="payment">${svg('out')}سند صرف</button>`) +
  `<div class="card">${tbl([['الرقم'], ['النوع'], ['التاريخ'], ['الطرف'], ['البيان'], ['الدفع'], ['المبلغ', 'n'], ['']], rows.map((v) => `<tr><td><span class="docno num">${esc(v.no)}</span></td><td><span class="dc ${v.kind === 'receipt' ? 'dr' : 'cr'}">${v.kind === 'receipt' ? 'قبض' : 'صرف'}</span></td><td class="num">${fmtDate(v.date)}</td><td>${esc(v.party)}</td><td>${esc(v.note)}</td><td>${v.method === 'cash' ? 'كاش' : 'بنك'}</td><td class="n">${money(v.amount)}</td><td class="act"><button class="icon-btn" style="width:28px;height:28px" data-act="printvoucher" data-arg='${esc(JSON.stringify(v))}' aria-label="طباعة">${svg('print')}</button></td></tr>`))}</div>`;
};
ACTIONS.newvoucher = (el) => {
  const k = el.dataset.arg;
  openDialog(k === 'receipt' ? 'سند قبض' : 'سند صرف', `<div class="form-grid"><div class="field span2"><label>${k === 'receipt' ? 'استلمنا من' : 'صرفنا إلى'}</label><input class="input" name="party"></div>
    <div class="field"><label>المبلغ</label><input class="input num" dir="ltr" name="amount" inputmode="decimal"></div><div class="field"><label>الدفع</label><select class="input" name="method"><option value="cash">كاش</option><option value="bank">بنك</option></select></div>
    <div class="field span3"><label>وذلك عن</label><input class="input" name="note"></div><div class="field"><label>التاريخ</label><input class="input num" type="date" lang="en-GB" name="date" value="${todayISO()}"></div></div>`,
  `<button class="btn ink" id="vc-ok">حفظ وطباعة</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#vc-ok').onclick = async () => { try { const v = await call('saveVoucher', { ...formData(), kind: k }); closeDialog(); render(); printVoucher(v); } catch (e) { dlgErr(e.message); } };
};
function printVoucher(v) {
  const words = tafqeetUI(v.amount);
  previewReport(v.kind === 'receipt' ? 'سند قبض' : 'سند صرف', `${v.no} · ${fmtDate(v.date)}`, `<div class="kv"><div>${v.kind === 'receipt' ? 'استلمنا من' : 'صرفنا إلى'}</div><div>${esc(v.party)}</div><div>مبلغ وقدره</div><div class="n">${fmt(v.amount)} ر.س</div><div>كتابةً</div><div>${words}</div><div>وذلك عن</div><div>${esc(v.note)}</div><div>طريقة الدفع</div><div>${v.method === 'cash' ? 'كاش' : 'بنك'}</div></div>
    <table style="margin-top:60px"><tr><td style="border:0;text-align:center">المستلم ............................</td><td style="border:0;text-align:center">المحاسب ............................</td><td style="border:0;text-align:center">المدير ............................</td></tr></table>`, v.no);
}
ACTIONS.printvoucher = (el) => printVoucher(JSON.parse(el.dataset.arg));
function tafqeetUI(amount) {
  const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
  const TENS = ['', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
  const H = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];
  const u = (n) => { const p = [], h = Math.floor(n / 100), r = n % 100; if (h) p.push(H[h]); if (r) p.push(r < 20 ? ONES[r] : (r % 10 ? `${ONES[r % 10]} و${TENS[Math.floor(r / 10)]}` : TENS[Math.floor(r / 10)])); return p.join(' و'); };
  const sc = (n, a, b, c, d) => (n === 1 ? a : n === 2 ? b : `${u(n)} ${n <= 10 ? c : d}`);
  const w = (n) => { if (!n) return 'صفر'; const p = [], m = Math.floor(n / 1e6), t = Math.floor((n % 1e6) / 1000), r = n % 1000; if (m) p.push(sc(m, 'مليون', 'مليونان', 'ملايين', 'مليون')); if (t) p.push(sc(t, 'ألف', 'ألفان', 'آلاف', 'ألف')); if (r) p.push(u(r)); return p.join(' و'); };
  const a = r2(amount), ri = Math.floor(a), ha = Math.round((a - ri) * 100);
  return `فقط ${w(ri)} ريال سعودي${ha ? ` و${w(ha)} هللة` : ''} لا غير`;
}

/* ---------- daily report (owner's daily employee report, improved) ---------- */
PAGES.daily = async () => {
  const d = qD(), r = await call('dailyReport', { date: d });
  // the target and the difference show the salary, so whoever does not see salaries gets the report without them
  const pay = can('reports.commission|payroll'), cash = r.cashInShop != null;
  const COLS = [['الموظفة'], ['عدد الخدمات', 'n'], ['الإيراد', 'n'], ...(pay ? [['الهدف اليومي', 'n'], ['الفرق', 'n']] : []), ['النسبة', 'n']], gap = pay ? '<td></td><td></td>' : '';
  const rows = r.staff.map((s) => `<tr><td><b>${esc(s.name)}</b></td><td class="n">${int(s.services)}</td><td class="n">${money(s.revenue)}</td>${pay ? `<td class="n faint">${s.target == null ? '—' : fmt(s.target)}</td><td class="n">${s.diff == null ? '—' : money(s.diff)}</td>` : ''}<td class="n">${s.nesbah == null ? '—' : money(s.nesbah, 'pos-n')}</td></tr>`);
  const sumBlock = [['مجموع الخدمات', int(r.totals.services)], ['مجموع الإيراد', money(r.total)], ['كاش', money(r.cash)], ['شبكة وتحويل', money(r.bank)], ['هدايا مدفوعة مسبقاً', money(r.gift)], ['المصروفات اليوم', money(-r.expenses)], ['صافي اليوم', money(r.net)]];
  setPrint('تقرير الموظفات اليومي', `${dayName(d)} ${fmtDate(d)}`, ptable(COLS,
    r.staff.map((s) => `<tr><td>${esc(s.name)}</td><td class="n">${s.services}</td>${pcell(s.revenue)}${pay ? `<td class="n">${s.target == null ? '—' : fmt(s.target)}</td><td class="n">${s.diff == null ? '—' : fmt(s.diff)}</td>` : ''}<td class="n">${s.nesbah == null ? '—' : fmt(s.nesbah)}</td></tr>`),
    `<td>المجموع</td><td class="n">${r.totals.services}</td>${pcell(r.totals.revenue)}${gap}${pcell(r.totals.nesbah)}`) +
    `<div class="kv">${sumBlock.map(([k]) => k).map((k, i) => `<div>${k}</div><div class="n">${[r.totals.services, fmt(r.total), fmt(r.cash), fmt(r.bank), fmt(r.gift), fmt(r.expenses), fmt(r.net)][i]}</div>`).join('')}${cash ? `<div class="t">مجموع الكاش في المحل</div><div class="t n">${fmt(r.cashInShop)}</div>` : ''}</div>`);
  return head('التقرير اليومي للموظفات', pay ? 'لكل موظفة: عدد الخدمات والإيراد والهدف اليومي والفرق والنسبة. الهدف اليومي = المستحق الشهري × 3 ÷ 30.' : 'لكل موظفة: عدد الخدمات والإيراد والنسبة.', `${dateNav(d)}${printBtns()}`) + `
  <div class="grid g-dash"><div class="card">${tbl(COLS, rows,
    `<td>المجموع</td><td class="n">${int(r.totals.services)}</td><td class="n">${money(r.totals.revenue)}</td>${gap}<td class="n">${money(r.totals.nesbah)}</td>`)}</div>
  <div class="grid" style="align-content:start"><div class="card"><div class="card-h"><h2>ملخص اليوم</h2><span class="faint num">${r.count} فاتورة</span></div><div class="inc" style="grid-template-columns:1fr"><div class="blk" style="border:0;border-radius:0">
    ${sumBlock.map(([k, v]) => `<div class="r"><span>${k}</span>${v}</div>`).join('')}${r.products ? `<div class="r"><span class="faint">منها منتجات</span>${money(r.products)}</div>` : ''}
    ${cash ? `<div class="r big"><span>مجموع الكاش في المحل</span><span class="num">${fmt(r.cashInShop)}</span></div>` : ''}</div></div>
    ${can('cash.reset') && d === todayISO() ? `<div class="card-b"><button class="btn" style="width:100%;justify-content:center" data-act="handover">${svg('download')}استلام وتصفير</button></div>` : ''}</div>
    ${r.expenseLines.length ? `<div class="card"><div class="card-h"><h2>مصروفات اليوم</h2></div>${tbl([['التصنيف'], ['البيان'], ['المبلغ', 'n']], r.expenseLines.map((e) => `<tr><td>${esc(e.cat)}</td><td>${esc(e.note)}</td><td class="n">${money(e.amount)}</td></tr>`))}</div>` : ''}</div></div>`;
};

/* ---------- monthly grid ---------- */
PAGES.monthly = async () => {
  const m = qM(), g = await call('monthlyGrid', { month: m });
  const cols = [['اليوم'], ...g.emps.map((e) => [esc(e.name), 'n']), ['المجموع', 'n']];
  const rows = g.grid.map((r, i) => `<tr><td class="num">${r.date.slice(8)} <span class="faint small">${dayName(r.date)}</span></td>${r.cells.map((c) => `<td class="n ${c ? '' : 'z'}">${c ? fmt(c, 0) : '·'}</td>`).join('')}<td class="n"><b>${fmt(g.dayTotals[i], 0)}</b></td></tr>`);
  const foot = (k, f) => `<tr class="sub"><td>${k}</td>${g.totals.map((t) => `<td class="n">${f(t)}</td>`).join('')}<td class="n">${k === 'الإيراد' ? fmt(g.totals.reduce((a, t) => a + t.revenue, 0), 0) : ''}</td></tr>`;
  setPrint('التقرير الشهري للموظفات', monthName(m), `<table class="grid"><thead><tr>${cols.map((c) => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${g.grid.map((r, i) => `<tr><td>${r.date.slice(8)}</td>${r.cells.map((c) => `<td class="n">${c ? fmt(c, 0) : ''}</td>`).join('')}<td class="n">${fmt(g.dayTotals[i], 0)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>الإيراد</td>${g.totals.map((t) => `<td class="n">${fmt(t.revenue, 0)}</td>`).join('')}<td class="n">${fmt(g.totals.reduce((a, t) => a + t.revenue, 0), 0)}</td></tr><tr><td>النسبة</td>${g.totals.map((t) => `<td class="n">${fmt(t.nesbah)}</td>`).join('')}<td></td></tr></tfoot></table>`);
  return head('التقرير الشهري للموظفات', 'الأيام من 1 إلى آخر الشهر في الصفوف، والموظفات في الأعمدة. في كل خانة إيراد ذلك اليوم.', `${monthNav(m)}${printBtns()}`) +
  `<div class="card">${tbl(cols, rows, null, 'mgrid').replace('</tbody>', `</tbody><tfoot>${foot('الإيراد', (t) => fmt(t.revenue, 0))}${foot('الخدمات', (t) => t.services)}${foot('النسبة', (t) => money(t.nesbah))}</tfoot>`)}</div>`;
};

/* ---------- BANAT INCOME AND NESBAH ---------- */
PAGES.nesbah = async () => {
  const m = qM(), rows = await call('commission', { month: m }), s = APP.settings;
  setPrint('BANAT INCOME AND NESBAH', monthEn(m), ptable([['NAME'], ['INCOME', 'n'], ['DAILY TARGET', 'n'], ['DAYS', 'n'], ['NESBAH', 'n'], ['PAYABLE', 'n']],
    rows.map((r) => `<tr><td>${esc(r.name)}</td>${pcell(r.revenue)}${pcell(r.target)}<td class="n">${r.rows.filter((x) => x.counted).length}</td>${pcell(r.total)}${pcell(r.payable)}</tr>`),
    `<td>TOTAL</td>${pcell(rows.reduce((a, r) => a + r.revenue, 0))}<td></td><td></td>${pcell(rows.reduce((a, r) => a + r.total, 0))}${pcell(rows.reduce((a, r) => a + r.payable, 0))}`));
  return head('دخل البنات والنسبة', `النسبة اليومية = (إيراد اليوم − الهدف اليومي) × ${Math.round(s.commissionRate * 100)}%، وتتراكم حتى آخر الشهر. السالب لا يُصرف.`, `${monthNav(m)}${printBtns()}`) +
  `<div class="card">${tbl([['الموظفة'], ['المستحق الشهري', 'n'], ['الهدف اليومي', 'n'], ['أيام محسوبة', 'n'], ['الإيراد', 'n'], ['النسبة التراكمية', 'n'], ['تُصرف', 'n'], ['']],
    rows.map((r) => `<tr class="click" data-act="nesbahday" data-arg="${r.id}"><td><b>${esc(r.name)}</b></td><td class="n">${money(r.due)}</td><td class="n">${money(r.target)}</td><td class="n">${int(r.rows.filter((x) => x.counted).length)}</td><td class="n">${money(r.revenue)}</td><td class="n">${money(r.total)}</td><td class="n"><b>${money(r.payable)}</b></td><td class="faint small">التفاصيل</td></tr>`),
    `<td>المجموع</td><td></td><td></td><td></td><td class="n">${money(rows.reduce((a, r) => a + r.revenue, 0))}</td><td class="n">${money(rows.reduce((a, r) => a + r.total, 0))}</td><td class="n">${money(rows.reduce((a, r) => a + r.payable, 0))}</td><td></td>`)}</div>`;
};
ACTIONS.nesbahday = async (el) => {
  const [r] = await call('commission', { month: qM(), empId: +el.dataset.arg });
  openDialog(`${esc(r.name)} · يوماً بيوم`, `<div class="strip" style="border:1px solid var(--line);border-radius:10px"><div><div class="l">الهدف اليومي</div><div class="v num">${fmt(r.target)}</div></div><div><div class="l">الإيراد</div><div class="v num">${fmt(r.revenue)}</div></div><div><div class="l">التراكمي</div><div class="v">${money(r.total)}</div></div><div><div class="l">يُصرف</div><div class="v num">${fmt(r.payable)}</div></div></div>
    ${tbl([['اليوم'], ['الإيراد', 'n'], ['الهدف', 'n'], ['الفرق', 'n'], ['النسبة', 'n'], ['التراكمي', 'n']], r.rows.map((x) => `<tr ${x.counted ? '' : 'class="sub"'}><td class="num">${fmtDate(x.date)} <span class="faint small">${x.counted ? dayName(x.date) : 'لم تعمل'}</span></td><td class="n">${money(x.revenue)}</td><td class="n faint">${x.counted ? fmt(x.target) : '—'}</td><td class="n">${money(x.diff)}</td><td class="n">${money(x.nesbah)}</td><td class="n"><b>${money(x.cum)}</b></td></tr>`))}`, '', 'wide');
};

/* ---------- monthly INCOME sheet ---------- */
PAGES.income = async () => {
  const m = qM(), r = await call('incomeSheet', { month: m });
  const blk1 = [['CASH · كاش', r.cash], ['BANK · بنك', r.bank], ['GIFTS · هدايا مدفوعة مسبقاً', r.gift], ['TOTAL · الإجمالي', r.total, 't'], ['DEDUCTION · الخصومات', -r.deduction], ['REMAINING INCOME · المتبقي', r.remaining, 'big']];
  const blk2 = [['CASH INCOME · دخل الكاش', r.cashIncome], ['CASH DEDUCTION · خصومات الكاش', -r.cashDeduction], ['REMAINING CASH · الكاش المتبقي', r.remainingCash, 'big']];
  const p = (b) => `<div class="kv">${b.map(([k, v, c]) => `<div class="${c ? 't' : ''}">${k}</div><div class="n ${c ? 't' : ''}">${fmt(v)}</div>`).join('')}</div>`;
  setPrint('INCOME', monthEn(m), p(blk1) + '<br>' + p(blk2) + `<p class="muted">استلم المالك خلال الشهر: ${fmt(r.handedOver)}</p>`);
  const b = (rows) => `<div class="blk">${rows.map(([k, v, c]) => `<div class="r ${c || ''}"><span>${k}</span>${c === 'big' ? `<span class="num">${fmt(v)}</span>` : money(v)}</div>`).join('')}</div>`;
  return head('الدخل الشهري', 'نفس ورقة INCOME: الكاش والبنك والإجمالي، ثم الخصومات والمتبقي. الخصومات = المصروفات والرواتب والمشتريات.', `${monthNav(m)}${printBtns()}`) +
  `<div class="sheet"><h2>INCOME · ${monthEn(m)}</h2><div class="sub">${monthName(m)}</div><div class="inc">${b(blk1)}${b(blk2)}</div><p class="faint small mt">استلم المالك من الدرج خلال الشهر <span class="num">${fmt(r.handedOver)}</span> ر.س. · إيداعات الهدايا هذا الشهر: كاش <span class="num">${fmt(r.giftDepCash)}</span> (داخلة في دخل الكاش) وبنك <span class="num">${fmt(r.giftDepBank)}</span>.</p></div>`;
};

/* ---------- DEDUCTION sheet ---------- */
PAGES.deduction = async () => {
  const m = qM(), r = await call('deductionSheet', { month: m });
  const H = { bank: 'BANK / RENTAL / FEES', cash: 'AGRAT / FOOD / SALAF', draw: 'PARTNER / SIR / MADAM' };
  setPrint('DEDUCTION', monthEn(m), `<div class="cols">${r.groups.map((g) => `<div><b>${H[g.grp]}</b>${ptable([['البند'], ['المبلغ', 'n']], g.rows.map((x) => `<tr><td>${esc(x.name)}</td>${pcell(x.amount)}</tr>`), `<td>المجموع</td>${pcell(g.total)}`)}</div>`).join('')}</div>
    <div class="kv"><div>المشتريات</div><div class="n">${fmt(r.purchases)}</div><div class="t">TOTAL</div><div class="t n">${fmt(r.total)}</div></div>`);
  return head('الخصومات والمصروفات', 'نفس ورقة DEDUCTION: ثلاثة أعمدة ثم الإجمالي. يمكن تغيير التصنيفات من شاشة المصروفات.', `${monthNav(m)}${printBtns()}`) +
  `<div class="sheet"><h2>DEDUCTION · ${monthEn(m)}</h2><div class="sub">${monthName(m)}</div><div class="ded">${r.groups.map((g) => `<div><h3>${H[g.grp]}<br><span class="faint small">${GRP[g.grp]}</span></h3>${g.rows.map((x) => `<div class="it"><span>${esc(x.name)}</span>${money(x.amount)}</div>`).join('')}<div class="ft"><span>المجموع</span>${money(g.total)}</div></div>`).join('')}
    <div class="tt" style="display:flex;flex-direction:column"><span class="faint">TOTAL</span><b class="num">${fmt(r.total)}</b>${r.purchases ? `<span class="faint small">منها مشتريات <span class="num">${fmt(r.purchases)}</span></span>` : ''}</div></div></div>`;
};

/* ---------- P&L with carry forward ---------- */
PAGES.pnl = async () => {
  const y = qs().get('y') || todayISO().slice(0, 4), r = await call('pnl', { year: y });
  const rows = r.months.map((x) => `<tr><td>${monthName(x.month)}</td><td class="n">${money(x.income)}</td><td class="n">${money(-x.expenses)}</td><td class="n">${x.carriedIn ? money(-x.carriedIn) : '<span class="faint">—</span>'}</td><td class="n"><b>${money(x.net)}</b></td><td class="n">${x.carryOut ? money(x.carryOut) : '<span class="faint">—</span>'}</td><td class="n faint">${money(x.actual)}</td><td class="n faint">${money(x.draws)}</td></tr>`);
  setPrint('الربح والخسارة', y, ptable([['الشهر'], ['الإيرادات', 'n'], ['المصروفات', 'n'], ['مُرحّل من السابق', 'n'], ['صافي الشهر', 'n'], ['يُرحّل للتالي', 'n']], r.months.map((x) => `<tr><td>${monthName(x.month)}</td>${pcell(x.income)}${pcell(x.expenses)}${pcell(x.carriedIn)}${pcell(x.net)}${pcell(x.carryOut)}</tr>`)));
  return head('الربح والخسارة', 'قاعدة المالك: صافي الشهر لا يظهر سالباً، والفرق يُرحّل مصروفاً على الشهر التالي. العمود الرمادي هو الصافي المحاسبي الفعلي للمحاسب والضريبة.',
    `<div class="seg"><button data-act="navq" data-k="y" data-arg="${+y - 1}">${svg('chevR')}</button><button class="on num">${y}</button><button data-act="navq" data-k="y" data-arg="${+y + 1}">${svg('chevL')}</button></div>${printBtns()}`) +
  `<div class="card">${tbl([['الشهر'], ['الإيرادات بدون ضريبة', 'n'], ['المصروفات والرواتب', 'n'], ['مُرحّل من السابق', 'n'], ['صافي الشهر', 'n'], ['يُرحّل للتالي', 'n'], ['الصافي الفعلي', 'n'], ['المسحوبات', 'n']], rows)}</div>`;
};

/* ---------- VAT ---------- */
PAGES.vat = async () => {
  const p = qs(), y = +(p.get('y') || todayISO().slice(0, 4)), per = p.get('p') || 'q' + Math.ceil(+todayISO().slice(5, 7) / 3);
  const R = { q1: [1, 3], q2: [4, 6], q3: [7, 9], q4: [10, 12], h1: [1, 6], h2: [7, 12], y: [1, 12] }[per];
  const from = `${y}-${String(R[0]).padStart(2, '0')}-01`, to = `${y}-${String(R[1]).padStart(2, '0')}-31`;
  const v = await call('vatReport', { from, to });
  const L = { q1: 'الربع الأول', q2: 'الربع الثاني', q3: 'الربع الثالث', q4: 'الربع الرابع', h1: 'النصف الأول', h2: 'النصف الثاني', y: 'السنة' };
  const lines = [['المبيعات الخاضعة للنسبة الأساسية', v.salesNet, v.salesVat], ['التعديلات (إشعارات دائن)', v.creditNet, v.creditVat], ['المشتريات الخاضعة', v.purchasesNet, v.purchasesVat]];
  setPrint('إقرار ضريبة القيمة المضافة', `${L[per]} ${y} · من ${fmtDate(from)} إلى ${fmtDate(to)}`, ptable([['البند'], ['المبلغ', 'n'], ['الضريبة', 'n']], lines.map(([k, a, b]) => `<tr><td>${k}</td>${pcell(a)}${pcell(b)}</tr>`), `<td>صافي الضريبة المستحقة</td><td></td>${pcell(v.payable)}`));
  return head('تقرير ضريبة القيمة المضافة', 'جاهز لتعبئة الإقرار: ربع سنوي أو نصف سنوي أو سنوي.', `<div class="seg">${Object.keys(L).map((k) => `<button class="${k === per ? 'on' : ''}" data-act="navq" data-k="p" data-arg="${k}">${L[k]}</button>`).join('')}</div>
    <div class="seg"><button data-act="navq" data-k="y" data-arg="${y - 1}">${svg('chevR')}</button><button class="on num">${y}</button><button data-act="navq" data-k="y" data-arg="${y + 1}">${svg('chevL')}</button></div>${printBtns()}`) +
  `<div class="card"><div class="card-h"><h2>${L[per]} ${y}</h2><span class="faint num">${fmtDate(from)} — ${fmtDate(to)} · ${v.count} مستند</span></div>${tbl([['البند'], ['المبلغ بدون ضريبة', 'n'], ['الضريبة', 'n']], lines.map(([k, a, b]) => `<tr><td>${k}</td><td class="n">${money(a)}</td><td class="n">${money(b)}</td></tr>`),
    `<td>صافي الضريبة المستحقة للهيئة</td><td></td><td class="n">${money(v.payable)}</td>`)}</div>`;
};

/* ---------- sales reports ---------- */
PAGES.sales = async () => {
  const p = qs(), from = p.get('from') || thisMonth() + '-01', to = p.get('to') || todayISO(), by = p.get('by') || 'employee';
  const rows = await call('salesBy', { from, to, by });
  const L = { employee: 'لكل موظفة', service: 'لكل خدمة ومنتج', user: 'لكل مستخدم (كاشير)', customer: 'العميلات الجدد والمتكررات' };
  const total = rows.reduce((a, r) => a + r.total, 0), max = Math.max(1, ...rows.map((r) => r.total));
  setPrint('تقرير المبيعات ' + L[by], `${fmtDate(from)} — ${fmtDate(to)}`, ptable([['البند'], ['العدد', 'n'], ['المبلغ', 'n']], rows.map((r) => `<tr><td>${esc(r.label || '—')}</td><td class="n">${r.n}</td>${pcell(r.total)}</tr>`), `<td>المجموع</td><td></td>${pcell(total)}`));
  return head('تقارير المبيعات', 'المبيعات لكل موظفة ولكل خدمة ولكل مستخدم، والعميلات الجدد والمتكررات.', printBtns()) + `<div class="card"><div class="filters">
    <div class="seg">${Object.keys(L).map((k) => `<button class="${k === by ? 'on' : ''}" data-act="navq" data-k="by" data-arg="${k}">${L[k]}</button>`).join('')}</div>
    <div class="field"><label>من</label><input class="input num" type="date" lang="en-GB" id="f-from" value="${from}"></div><div class="field"><label>إلى</label><input class="input num" type="date" lang="en-GB" id="f-to" value="${to}"></div><button class="btn" data-act="salesfilter">عرض</button></div>
    ${tbl([['البند'], ['العدد', 'n'], [''], ['المبلغ', 'n']], rows.map((r) => `<tr><td><b>${esc(r.label || '—')}</b></td><td class="n">${int(r.n)}</td><td style="width:40%"><div class="bar-track"><div class="bar-fill" style="width:${Math.round(r.total / max * 100)}%"></div></div></td><td class="n">${money(r.total)}</td></tr>`), `<td>المجموع</td><td></td><td></td><td class="n">${money(total)}</td>`)}</div>`;
};
ACTIONS.salesfilter = () => { const p = qs(); p.set('from', $('#f-from').value); p.set('to', $('#f-to').value); goQuery('sales', p); };

/* ---------- staff ---------- */
PAGES.staff = async () => {
  if (!can('hr')) return staffNamesPage();
  const emps = await call('listEmployees', true), s = APP.settings;
  const docCell = (d) => d.date ? `<span class="lv ${d.level}" title="${d.label}">${fmtDate(d.date)}</span>` : '<span class="faint">—</span>';
  return head('الموظفات والوثائق والإجازات', `اضغطي على رصيد الإجازة لترَي تواريخ الإجازات المأخوذة. الوثائق بالأصفر قبل ${s.alertYellowMonths} أشهر من الانتهاء وبالأحمر قبل ${s.alertRedMonths} شهر. المستحق الشهري = ${esc(s.labelBankSalary)} + ${esc(s.labelCashSalary)}.`, `<button class="btn ink" data-act="newemp">${svg('plus')}موظفة جديدة</button>`) +
  `<div class="card">${tbl([['الاسم'], ['الوظيفة'], ['الإقامة'], ['بطاقة الصحة'], ['بطاقة العمل'], ['الجواز'], [esc(s.labelBankSalary), 'n'], [esc(s.labelCashSalary), 'n'], ['المستحق', 'n'], ['رصيد الإجازة', 'n']],
    emps.map((e) => `<tr class="click" data-act="editemp" data-arg="${e.id}" ${e.active ? '' : 'style="opacity:.5"'}><td><b>${esc(e.name)}</b>${e.is_stylist ? '' : ' <span class="tag">بدون نسبة</span>'}</td><td class="small">${esc(e.title || '')}</td>${e.docs.map((d) => `<td>${docCell(d)}</td>`).join('')}
      <td class="n">${money(e.bank_salary)}</td><td class="n">${money(e.cash_salary)}</td><td class="n"><b>${money(e.due)}</b></td><td class="n"><button class="linkbtn" data-act="leaves" data-arg="${e.id}" title="تواريخ الإجازات">${fmt(e.leave.balance, 1)} <span class="faint small">يوم</span></button></td></tr>`),
    `<td>المجموع</td><td></td><td></td><td></td><td></td><td></td><td class="n">${money(emps.filter((e) => e.active).reduce((a, e) => a + e.bank_salary, 0))}</td><td class="n">${money(emps.filter((e) => e.active).reduce((a, e) => a + e.cash_salary, 0))}</td><td class="n">${money(emps.filter((e) => e.active).reduce((a, e) => a + e.due, 0))}</td><td></td>`)}</div>
  <p class="faint small mt">تنبيه امتثال: تسجيل جزء ثابت من الأجر الفعلي باسم «سلفة» قد يتعارض مع حماية الأجور (مدد) والتأمينات. المسميات قابلة للتعديل من الإعدادات، ويُنصح بمراجعة محاسب قبل اعتمادها.</p>`;
};
/* Without «hr» (the cashier's temporary right): names, job and commission only; salaries and documents stay with the owner. */
async function staffNamesPage() {
  const emps = await call('listStaffNames');
  const d = (v) => v ? `<span class="num">${fmtDate(v)}</span>` : '<span class="faint">—</span>';
  return head('الموظفات', 'أضيفي موظفة جديدة أو صحّحي اسمها ووثائقها وتواريخ انتهائها. الرواتب والإجازات يدخلها المالك.', `<button class="btn ink" data-act="newemp">${svg('plus')}موظفة جديدة</button>`) +
    `<div class="card">${tbl([['الاسم'], ['الوظيفة'], ['الإقامة'], ['بطاقة الصحة'], ['بطاقة العمل'], ['الجواز']], emps.map((e) => `<tr class="click" data-act="editemp" data-arg="${e.id}" ${e.active ? '' : 'style="opacity:.5"'}><td><b>${esc(e.name)}</b>${e.is_stylist ? '' : ' <span class="tag">بدون نسبة</span>'}</td><td class="small">${esc(e.title || '')}</td><td>${d(e.iqama_exp)}</td><td>${d(e.health_exp)}</td><td>${d(e.work_exp)}</td><td>${d(e.passport_exp)}</td></tr>`))}</div>`;
}
function staffNameDialog(e) {
  const isNew = !e.id;
  openDialog(isNew ? 'موظفة جديدة' : esc(e.name), `<div class="form-grid">
    <div class="field span2"><label>الاسم</label><input class="input" name="name" value="${esc(e.name || '')}"></div><div class="field span2"><label>الوظيفة</label><input class="input" name="title" value="${esc(e.title || 'كوافيرة')}"></div>
    <div class="field span2"><label>الجنسية</label><input class="input" name="nationality" value="${esc(e.nationality || '')}"></div><div class="field span2"><label>رقم الإقامة</label><input class="input num" dir="ltr" name="iqama_no" value="${esc(e.iqama_no || '')}"></div>
    <div class="field"><label>انتهاء الإقامة</label><input class="input num" type="date" lang="en-GB" name="iqama_exp" value="${e.iqama_exp || ''}"></div><div class="field"><label>انتهاء بطاقة الصحة</label><input class="input num" type="date" lang="en-GB" name="health_exp" value="${e.health_exp || ''}"></div>
    <div class="field span2"><label>انتهاء بطاقة العمل / البلدية</label><input class="input num" type="date" lang="en-GB" name="work_exp" value="${e.work_exp || ''}"></div>
    <div class="field span2"><label>رقم الجواز</label><input class="input num" dir="ltr" name="passport_no" value="${esc(e.passport_no || '')}"></div><div class="field span2"><label>انتهاء الجواز</label><input class="input num" type="date" lang="en-GB" name="passport_exp" value="${e.passport_exp || ''}"></div>
    <div class="field span4"><label class="check"><input type="checkbox" name="is_stylist" ${e.is_stylist !== 0 ? 'checked' : ''}> تحسب لها نسبة على الهدف</label></div></div>
    <p class="faint small" style="margin:8px 0 0">الرواتب والإجازات يدخلها المالك من صفحة الموظفات. التنبيه يظهر قبل انتهاء كل وثيقة.</p>`,
  `<button class="btn ink" id="sn-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#sn-ok').onclick = async () => { try { await call('saveStaffName', { ...formData(), id: e.id }); closeDialog(); toast('حُفظت الموظفة'); APP.alertCount = null; render(); } catch (err) { dlgErr(err.message); } };
}
async function empDialog(e) {
  if (!can('hr')) return staffNameDialog(e.id ? (await call('listStaffNames')).find((x) => x.id === e.id) || e : e);
  const s = APP.settings, isNew = !e.id;
  const leaves = isNew ? [] : await call('listLeaves', { empId: e.id });
  openDialog(isNew ? 'موظفة جديدة' : esc(e.name), `<div class="form-grid">
    <div class="field span2"><label>الاسم</label><input class="input" name="name" value="${esc(e.name || '')}"></div><div class="field"><label>الوظيفة</label><input class="input" name="title" value="${esc(e.title || 'كوافيرة')}"></div><div class="field"><label>الجنسية</label><input class="input" name="nationality" value="${esc(e.nationality || '')}"></div>
    <div class="field"><label>رقم الإقامة</label><input class="input num" dir="ltr" name="iqama_no" value="${esc(e.iqama_no || '')}"></div><div class="field"><label>بداية العقد</label><input class="input num" type="date" lang="en-GB" name="start_date" value="${e.start_date || todayISO()}"></div>
    <div class="field"><label>بداية الدوام</label><input class="input num" type="time" lang="en-GB" name="shift_start" value="${e.shift_start || s.shiftStart}"></div><div class="field"><label>نهاية الدوام</label><input class="input num" type="time" lang="en-GB" name="shift_end" value="${e.shift_end || s.shiftEnd}"></div>
    <div class="field"><label>انتهاء الإقامة</label><input class="input num" type="date" lang="en-GB" name="iqama_exp" value="${e.iqama_exp || ''}"></div><div class="field"><label>انتهاء بطاقة الصحة</label><input class="input num" type="date" lang="en-GB" name="health_exp" value="${e.health_exp || ''}"></div>
    <div class="field"><label>انتهاء بطاقة العمل / البلدية</label><input class="input num" type="date" lang="en-GB" name="work_exp" value="${e.work_exp || ''}"></div><div class="field"></div>
    <div class="field"><label>رقم الجواز</label><input class="input num" dir="ltr" name="passport_no" value="${esc(e.passport_no || '')}"></div><div class="field"><label>انتهاء الجواز</label><input class="input num" type="date" lang="en-GB" name="passport_exp" value="${e.passport_exp || ''}"></div><div class="field span2"></div>
    <div class="field"><label>${esc(s.labelBankSalary)} (بنك)</label><input class="input num" dir="ltr" name="bank_salary" value="${e.bank_salary ?? 0}"></div><div class="field"><label>${esc(s.labelCashSalary)} (كاش)</label><input class="input num" dir="ltr" name="cash_salary" value="${e.cash_salary ?? 0}"></div>
    <div class="field span2" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="is_stylist" ${e.is_stylist !== 0 ? 'checked' : ''}> تحسب لها نسبة على الهدف</label><label class="check"><input type="checkbox" name="active" ${e.active !== 0 ? 'checked' : ''}> على رأس العمل</label></div></div>
    ${isNew ? '' : `<div class="card"><div class="card-h"><h2>الإجازات</h2><span class="faint">المستحق <span class="num">${fmt(e.leave.accrued, 1)}</span> · المأخوذ <span class="num">${e.leave.taken}</span> · الرصيد <b class="num">${fmt(e.leave.balance, 1)}</b> يوم</span></div>
      <div class="filters"><div class="field"><label>من</label><input class="input num" type="date" lang="en-GB" id="lv-from"></div><div class="field"><label>إلى</label><input class="input num" type="date" lang="en-GB" id="lv-to"></div><button class="btn" id="lv-add">تسجيل إجازة</button></div>
      ${tbl([['من'], ['إلى'], ['الأيام', 'n']], leaves.map((l) => `<tr><td class="num">${fmtDate(l.from_date)}</td><td class="num">${fmtDate(l.to_date)}</td><td class="n">${l.days}</td></tr>`))}</div>`}`,
  `<button class="btn ink" id="em-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`, 'wide');
  $('#em-ok').onclick = async () => { try { await call('saveEmployee', { ...formData(), id: e.id }); closeDialog(); toast('حُفظت بيانات الموظفة'); render(); } catch (err) { dlgErr(err.message); } };
  if (!isNew) $('#lv-add').onclick = async () => { try { const n = await call('addLeave', { empId: e.id, from: $('#lv-from').value, to: $('#lv-to').value }); toast(`سُجّلت إجازة ${n} يوم`); const fresh = (await call('listEmployees', true)).find((x) => x.id === e.id); empDialog(fresh); } catch (err) { dlgErr(err.message); } };
}
ACTIONS.newemp = () => empDialog({});
/* Leave balance -> the dates behind it, so a stylist can see when she took leave. */
ACTIONS.leaves = async (el, ev) => {
  if (ev) ev.stopPropagation();
  const id = +el.dataset.arg, e = (await call('listEmployees', true)).find((x) => x.id === id), lv = await call('listLeaves', { empId: id });
  openDialog(`إجازات ${esc(e.name)}`, `<div class="strip" style="border:1px solid var(--line);border-radius:10px"><div><div class="l">المستحق حتى اليوم</div><div class="v num">${fmt(e.leave.accrued, 1)}</div></div><div><div class="l">المأخوذ</div><div class="v num">${e.leave.taken}</div></div><div><div class="l">الرصيد</div><div class="v num">${fmt(e.leave.balance, 1)}</div></div></div>
    ${tbl([['من'], ['إلى'], ['الأيام', 'n'], ['ملاحظة']], lv.map((l) => `<tr><td class="num">${dayName(l.from_date)} ${fmtDate(l.from_date)}</td><td class="num">${fmtDate(l.to_date)}</td><td class="n">${l.days}</td><td>${esc(l.note || '')}</td></tr>`))}
    <p class="faint small" style="margin:0">الإجازة السنوية ${APP.settings.leaveDaysPerYear} يوماً تُستحق شهرياً وتتراكم. تسجيل إجازة جديدة من بطاقة الموظفة.</p>`, `<button class="btn ghost" data-act="closedlg">إغلاق</button>`);
};
ACTIONS.editemp = async (el) => empDialog(can('hr') ? (await call('listEmployees', true)).find((x) => x.id === +el.dataset.arg) : { id: +el.dataset.arg });

/* ---------- attendance ---------- */
const WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
PAGES.attendance = async () => {
  const today = await call('todayAttendance'), edit = can('attendance.edit');
  APP.today = today;
  const st = { P: 'حاضرة', A: 'غائبة', V: 'إجازة' };
  const todayCard = `<div class="card"><div class="card-h"><h2>حضور اليوم · ${dayName(today.date)} <span class="num">${fmtDate(today.date)}</span></h2>
      <span class="faint">${today.off ? `<span class="tag solid">${esc(today.holiday || 'إجازة أسبوعية')}</span> العمل اليوم يُحسب إضافي` : ''}</span>
      <span class="actions"><button class="btn ink" data-act="markall" data-arg="in">${svg('in')}حضور الجميع</button><button class="btn" data-act="markall" data-arg="out">${svg('out')}انصراف الجميع</button></span></div>
    ${tbl([['الموظفة'], ['الحالة'], ['الحضور'], ['الانصراف'], ['الدوام'], [''], ['']], today.emps.map((e) => { const r = e.rec || {}; return `<tr><td><b>${esc(e.name)}</b></td>
      <td>${r.status ? `<span class="tag ${r.status === 'P' ? 'solid' : ''}">${st[r.status]}</span>` : '<span class="faint">لم تُسجّل</span>'}${r.late ? ` <span class="faint small">تأخير <span class="num">${r.late}</span> د</span>` : ''}</td>
      <td class="num">${r.time_in || ''}</td><td class="num">${r.time_out || ''}</td><td class="num faint small">${e.shift_start}–${e.shift_end}</td>
      <td class="act"><div class="seg sm">${[['P', 'حضور'], ['A', 'غياب'], ['V', 'إجازة']].map(([k, l]) => `<button class="${r.status === k ? 'on' : ''}" data-act="attset" data-e="${e.id}" data-arg="${k}">${l}</button>`).join('')}</div>
        ${r.status === 'P' && !r.time_out ? `<button class="btn sm ghost" data-act="attout" data-e="${e.id}">انصراف</button>` : ''}</td>
      <td class="act"><button class="btn sm ghost" data-act="attsum" data-arg="${e.id}">خلاصة الشهر</button></td></tr>`; }))}
    <div class="card-b faint small">«حضور الجميع» يسجّل كل من لم تُسجَّل بوقت الضغطة الآن، ثم عدّلي من تأخرت أو غابت. «انصراف الجميع» يسجّل وقت الضغطة، وبعد نهاية الدوام يُسجَّل وقت النهاية.${edit ? '' : ' دقائق التأخير والإضافي وتعديل الأيام السابقة للمالك أو المدير.'}</div></div>`;
  if (!edit) return head('الحضور والانصراف', 'تحضير اليوم فقط.') + todayCard;

  const m = qM(), a = await call('monthAttendance', { month: m }), t = todayISO();
  APP.att = a;
  const dd = a.days.map((d, i) => ({ d, off: a.off[i], hol: a.holidays.find((h) => h.date === d) }));
  setPrint('الحضور والانصراف', monthName(m), ptable([['الموظفة'], ['حضور', 'n'], ['غياب', 'n'], ['إجازة', 'n'], ['دقائق التأخير', 'n'], ['خروج مبكر', 'n'], ['الخصم', 'n'], ['إضافي (دقيقة)', 'n'], ['أيام إضافية', 'n'], ['قيمة الإضافي', 'n']],
    a.emps.map((e) => `<tr><td>${esc(e.name)}</td><td class="n">${e.money.presentDays}</td><td class="n">${e.money.absentDays}</td><td class="n">${e.money.leaveDays}</td><td class="n">${e.money.lateMin}</td><td class="n">${e.money.earlyMin}</td>${pcell(e.money.lateAmt + e.money.earlyAmt + e.money.absentAmt)}<td class="n">${e.money.otMin}</td><td class="n">${e.money.extraDays}</td>${pcell(e.money.otAmt + e.money.extraDayAmt)}</tr>`)));
  return head('الحضور والانصراف', 'P حضور · A غياب · V إجازة · / يوم إجازة (الأحد والأعياد). العمل في يوم الإجازة يُحسب يوماً إضافياً. اضغطي رقم اليوم في رأس الجدول لجعله إجازة أو دوام.',
    `${monthNav(m)}${printBtns()}`) + todayCard + `
  <div class="card mt"><div class="card-h"><h2>جدول ${monthName(m)}</h2><span class="faint small">الإجازة الأسبوعية:</span><div class="seg sm">${WD.map((n, i) => `<button class="${a.weeklyOff.includes(i) ? 'on' : ''}" data-act="weekoff" data-arg="${i}">${n}</button>`).join('')}</div></div>
  <div style="overflow:auto;max-height:calc(100vh - 330px)"><table class="att"><thead><tr><th>الموظفة</th>${dd.map(({ d, off, hol }) => `<th class="${off ? 'we' : ''} num click" data-act="hol" data-arg="${d}" title="${hol ? esc(hol.note) : off ? 'إجازة أسبوعية' : 'اضغطي لجعله إجازة'}">${+d.slice(8)}<span class="x">${WD[new Date(d + 'T12:00:00Z').getUTCDay()].replace('ال', '').slice(0, 2)}</span></th>`).join('')}<th>تأخير</th><th>غياب</th><th>الخصم</th><th>إضافي</th></tr></thead>
    <tbody>${a.emps.map((e, ei) => `<tr><td class="nm"><button class="linkbtn" data-act="attsum" data-arg="${e.id}">${esc(e.name)}</button></td>${e.att.map((x, di) => `<td class="cell ${x ? x.status : ''} ${dd[di].off ? 'we' : ''}" data-act="attcell" data-e="${ei}" data-d="${di}" title="${a.days[di]}">${x ? x.status + (x.off && x.status === 'P' ? '+' : '') : dd[di].off ? '<span class="faint">/</span>' : (a.days[di] <= t ? '<span class="faint">·</span>' : '')}${x && (x.late || x.early || x.ot) ? `<span class="x num">${x.late ? '+' + x.late : ''}${x.ot ? ' ↑' + x.ot : ''}</span>` : ''}</td>`).join('')}
      <td class="m num">${e.money.lateMin + e.money.earlyMin}</td><td class="m num">${e.money.absentDays}</td><td class="m num">${fmt(e.money.lateAmt + e.money.earlyAmt + e.money.absentAmt)}</td><td class="m num">${fmt(e.money.otAmt + e.money.extraDayAmt)}</td></tr>`).join('')}</tbody></table></div></div>`;
};
ACTIONS.attcell = (el) => {
  const e = APP.att.emps[+el.dataset.e], di = +el.dataset.d, date = APP.att.days[di], x = e.att[di] || { status: 'P', late: 0, early: 0, ot: 0 };
  const rate = (e.due / APP.settings.monthDays) / (APP.settings.workHours * 60);
  openDialog(`${esc(e.name)} · ${dayName(date)} <span class="num">${fmtDate(date)}</span>${APP.att.off[di] ? ' · <span class="tag solid">يوم إجازة</span>' : ''}`, `<div class="seg" id="at-st">${[['P', 'حضور'], ['A', 'غياب'], ['V', 'إجازة'], ['', 'مسح']].map(([k, l]) => `<button class="${(e.att[di] ? x.status : 'P') === k ? 'on' : ''}" data-st="${k}">${k ? k + ' · ' : ''}${l}</button>`).join('')}</div>
    <div class="form-grid"><div class="field"><label>وقت الحضور</label><input class="input num" type="time" lang="en-GB" name="timeIn" value="${x.time_in || ''}"></div><div class="field"><label>وقت الانصراف</label><input class="input num" type="time" lang="en-GB" name="timeOut" value="${x.time_out || ''}"></div>
    <div class="field"><label>دقائق التأخير</label><input class="input num" dir="ltr" name="late" value="${x.late || 0}"></div><div class="field"><label>دقائق الخروج المبكر</label><input class="input num" dir="ltr" name="early" value="${x.early || 0}"></div>
    <div class="field"><label>دقائق الإضافي</label><input class="input num" dir="ltr" name="ot" value="${x.ot || 0}"></div><div class="field"><label>أجر الدقيقة</label><input class="input num" dir="ltr" readonly value="${rate.toFixed(4)}"></div></div>
    <p class="faint small" style="margin:0">المستحق الشهري <span class="num">${fmt(e.due)}</span> · الأجر اليومي <span class="num">${fmt(e.due / APP.settings.monthDays)}</span> · الإضافي × ${APP.settings.otFactor}${APP.att.off[di] ? ' · الحضور في يوم الإجازة = يوم إضافي' : ''}</p>`,
  `<button class="btn ink" id="at-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  let st = e.att[di] ? x.status : 'P';
  $$('#at-st button').forEach((b) => { b.onclick = () => { st = b.dataset.st; $$('#at-st button').forEach((o) => o.classList.toggle('on', o === b)); }; });
  $('#at-ok').onclick = async () => { try { await call('setAttendance', { empId: e.id, date, status: st, ...formData() }); closeDialog(); render(); } catch (err) { dlgErr(err.message); } };
};
Object.assign(ACTIONS, {
  markall: async (el) => {
    const kind = el.dataset.arg;
    if (kind === 'in' && APP.today && APP.today.off && !await confirmBox('اليوم إجازة', 'اليوم يوم إجازة، وتسجيل الحضور يُحسب يوماً إضافياً لكل موظفة. هل تريدين المتابعة؟', 'تسجيل الحضور')) return;
    const n = await tryCall('markAll', { kind });
    if (n !== undefined) { toast(n ? `${kind === 'in' ? 'سُجّل حضور' : 'سُجّل انصراف'} ${n} موظفة` : 'لا يوجد من يحتاج التسجيل'); render(); }
  },
  attset: async (el) => { if (await tryCall('setAttendance', { empId: +el.dataset.e, status: el.dataset.arg, timeIn: el.dataset.arg === 'P' ? (APP.today.emps.find((x) => x.id === +el.dataset.e).rec || {}).time_in || new Date().toTimeString().slice(0, 5) : null })) render(); },
  attout: async (el) => {
    const e = APP.today.emps.find((x) => x.id === +el.dataset.e), now = new Date().toTimeString().slice(0, 5);
    if (await tryCall('setAttendance', { empId: e.id, status: 'P', timeOut: now > e.shift_end ? e.shift_end : now })) render();
  },
  attsum: async (el) => {
    const r = await call('empSummary', { empId: +el.dataset.arg, month: thisMonth() });
    const list = (arr) => arr.length ? arr.map((d) => `<span class="tag num">${fmtDate(d.date || d)}${d.min ? ` · ${d.min} د` : ''}</span>`).join(' ') : '<span class="faint">لا يوجد</span>';
    openDialog(`خلاصة ${esc(r.name)} · ${monthName(r.month)}`, `<div class="strip" style="border:1px solid var(--line);border-radius:10px"><div><div class="l">أيام الحضور</div><div class="v num">${r.present}</div></div><div><div class="l">الغياب</div><div class="v num">${r.absent.length}</div></div><div><div class="l">التأخير</div><div class="v num">${r.lateMin} د</div></div><div><div class="l">رصيد الإجازة</div><div class="v num">${fmt(r.leaveBalance.balance, 1)}</div></div></div>
      <dl class="kv"><dt>أيام الغياب</dt><dd>${list(r.absent)}</dd><dt>أيام التأخير</dt><dd>${list(r.late)}</dd><dt>الإجازات هذا الشهر</dt><dd>${list(r.leave)}</dd><dt>العمل في أيام الإجازة</dt><dd>${list(r.extraDays)}</dd></dl>`, `<button class="btn ghost" data-act="closedlg">إغلاق</button>`);
  },
  hol: async (el) => {
    const d = el.dataset.arg, a = APP.att, i = a.days.indexOf(d), hol = a.holidays.find((h) => h.date === d);
    const wd = a.weeklyOff.includes(new Date(d + 'T12:00:00Z').getUTCDay());
    if (wd && !hol) { toast('هذا يوم الإجازة الأسبوعية، غيّريه من أزرار الإجازة الأسبوعية'); return; }
    if (hol) { if (await tryCall('setHoliday', { date: d, off: false }, 'أصبح يوم دوام')) render(); return; }
    openDialog(`جعل ${dayName(d)} <span class="num">${fmtDate(d)}</span> إجازة`, `<div class="field"><label>السبب</label><input class="input" name="note" placeholder="مثال: عيد الفطر"></div>`, `<button class="btn ink" id="hl-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    $('#hl-ok').onclick = async () => { try { await call('setHoliday', { date: d, off: true, note: formData().note || 'إجازة' }); closeDialog(); render(); } catch (e) { dlgErr(e.message); } };
    void i;
  },
  weekoff: async (el) => {
    const i = +el.dataset.arg, cur = APP.att.weeklyOff;
    const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i];
    if (await tryCall('setWeeklyOff', { days: next }, 'حُفظت الإجازة الأسبوعية')) { APP.settings = await call('getSettings'); render(); }
  },
});

/* ---------- advances ---------- */
PAGES.advances = async () => {
  const rows = await call('listAdvances');
  return head('السلف', `تُقسّط السلفة على ${APP.settings.minAdvanceMonths} أشهر كحد أدنى، ويُخصم القسط تلقائياً في مسير الرواتب (عمود C/A).`, `<button class="btn ink" data-act="newadv">${svg('plus')}سلفة جديدة</button>`) +
  `<div class="card">${tbl([['الموظفة'], ['التاريخ'], ['المبلغ', 'n'], ['الأشهر', 'n'], ['الأقساط'], ['المدفوع', 'n'], ['المتبقي', 'n'], ['ملاحظة']], rows.map((a) => `<tr><td><b>${esc(a.name)}</b></td><td class="num">${fmtDate(a.date)}</td><td class="n">${money(a.amount)}</td><td class="n">${a.months}</td>
    <td class="small">${a.inst.map((i) => `<span class="tag">${monthName(i.month)} · <span class="num">${fmt(i.amount)}</span></span>`).join(' ')}</td><td class="n">${money(a.paid)}</td><td class="n"><b>${money(a.remaining)}</b></td><td class="small">${esc(a.note)}</td></tr>`))}</div>`;
};
ACTIONS.newadv = async () => {
  const emps = await call('listEmployees'), min = APP.settings.minAdvanceMonths;
  openDialog('سلفة جديدة', `<div class="form-grid"><div class="field span2"><label>الموظفة</label><select class="input" name="empId">${emps.map((e) => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select></div>
    <div class="field"><label>المبلغ</label><input class="input num" dir="ltr" name="amount" id="ad-amt"></div><div class="field"><label>عدد الأشهر (${min} على الأقل)</label><input class="input num" dir="ltr" name="months" id="ad-m" value="${min}"></div>
    <div class="field"><label>أول شهر خصم</label><input class="input num" type="month" lang="en-GB" name="startMonth" value="${thisMonth()}"></div><div class="field span3"><label>ملاحظة</label><input class="input" name="note"></div></div><div id="ad-prev" class="faint small"></div>`,
  `<button class="btn ink" id="ad-ok">حفظ السلفة</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  const prev = () => { const a = +$('#ad-amt').value, n = Math.floor(+$('#ad-m').value); $('#ad-prev').textContent = a > 0 && n >= min ? `القسط الشهري ${fmt(Math.floor(a / n * 100) / 100)} ر.س لمدة ${n} أشهر` : n && n < min ? `أقل مدة ${min} أشهر` : ''; };
  $('#ad-amt').oninput = prev; $('#ad-m').oninput = prev;
  $('#ad-ok').onclick = async () => { try { const f = formData(); await call('addAdvance', { ...f, empId: +f.empId }); closeDialog(); toast('سُجّلت السلفة'); render(); } catch (e) { dlgErr(e.message); } };
};

/* ---------- payroll: SALARY REPORT ---------- */
PAGES.payroll = async () => {
  const m = qM(), p = await call('payroll', { month: m }), closed = p.status === 'closed';
  const T = (k) => p.rows.reduce((a, r) => a + (r[k] || 0), 0);
  setPrint(`${monthEn(m)} SALARY REPORT`, monthName(m), ptable([['#'], ['NAME'], ['SALARY', 'n'], ['C/A', 'n'], ['DEDUCTION', 'n'], ['BALANCE', 'n'], ['NESBAH', 'n'], ['OT', 'n'], ['NET.SALARY', 'n'], ['SIGNATURE']],
    p.rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td>${pcell(r.salary)}${pcell(r.ca)}${pcell(r.deduction)}${pcell(r.balance)}${pcell(r.nesbah)}${pcell(r.ot)}<td class="n"><b>${fmt(r.net)}</b></td><td class="sig"></td></tr>`),
    `<td></td><td>TOTAL</td>${['salary', 'ca', 'deduction', 'balance', 'nesbah', 'ot', 'net'].map((k) => pcell(T(k))).join('')}<td></td>`));
  return head(`مسير الرواتب · ${monthEn(m)} SALARY REPORT`, 'C/A قسط السلفة · DEDUCTION خصم الحضور المعتمد · BALANCE المتبقي من السلفة · NET = SALARY − C/A − DEDUCTION + النسبة + الإضافي.',
    `${monthNav(m)}${printBtns()}${!closed ? `${can('approve') ? `<button class="btn" data-act="payapproveall" data-arg="${m}">اعتماد الخصومات والإضافات</button>` : ''}<button class="btn ink" data-act="closepay" data-arg="${m}">${svg('lock')}إغلاق المسير</button>` : '<span class="tag solid">مغلق</span>'}`) +
  `<div class="card">${tbl([['#'], ['NAME'], ['SALARY', 'n'], ['C/A', 'n'], ['خصم مقترح', 'n'], ['DEDUCTION', 'n'], ['BALANCE', 'n'], ['النسبة', 'n'], ['الإضافي', 'n'], ['مكافأة', 'n'], ['إضافة مقترحة', 'n'], ['NET.SALARY', 'n'], ['بنك', 'n'], ['كاش', 'n']],
    p.rows.map((r, i) => `<tr ${closed ? '' : `class="click" data-act="payadj" data-arg="${r.empId}"`}><td class="faint num">${i + 1}</td><td><b>${esc(r.name)}</b></td><td class="n">${money(r.salary)}</td><td class="n">${money(r.ca)}</td>
      <td class="n faint" title="تأخير ${r.lateMin || 0} د · مبكر ${r.earlyMin || 0} د · غياب ${r.absentDays || 0} يوم">${r.attDed != null ? fmt(r.attDed) : ''}${!closed && r.attDed ? (r.approved ? ' <span class="tag solid">معتمد</span>' : ' <span class="tag">غير معتمد</span>') : ''}</td>
      <td class="n">${money(r.deduction)}</td><td class="n">${money(r.balance)}</td><td class="n">${money(r.nesbah)}</td><td class="n">${money(r.ot)}</td><td class="n">${money(r.bonus)}</td><td class="n faint">${r.addRaw ? fmt(r.addRaw) : ''}${!closed && r.addRaw ? (r.addApproved ? ' <span class="tag solid">معتمدة</span>' : ' <span class="tag">غير معتمدة</span>') : ''}</td><td class="n"><b>${money(r.net)}</b></td><td class="n faint">${fmt(r.bank)}</td><td class="n faint">${fmt(r.cash)}</td></tr>`),
    `<td></td><td>TOTAL</td>${['salary', 'ca', 'attDed', 'deduction', 'balance', 'nesbah', 'ot', 'bonus', 'addRaw', 'net', 'bank', 'cash'].map((k) => `<td class="n">${money(T(k))}</td>`).join('')}`)}</div>
  <p class="faint small mt">${closed ? `أُغلق المسير في ${fmtDate(p.closedAt)}، وسُجّلت الرواتب في المصروفات (بنك وكاش).` : 'الخصومات والإضافات (الإضافي، العمل في يوم الإجازة، المكافأة) تظهر كمقترح ولا تدخل الصافي إلا بعد اعتماد المالك أو المدير: اضغطي على الموظفة للاعتماد. عند الإغلاق تُسجّل رواتب البنك والكاش في المصروفات تلقائياً.'}</p>`;
};
ACTIONS.payadj = async (el) => {
  const m = qM(), p = await call('payroll', { month: m }), r = p.rows.find((x) => x.empId === +el.dataset.arg);
  openDialog(`${esc(r.name)} · ${monthName(m)}`, `<div class="strip" style="border:1px solid var(--line);border-radius:10px"><div><div class="l">تأخير وخروج مبكر</div><div class="v num">${(r.lateMin || 0) + (r.earlyMin || 0)} د</div></div><div><div class="l">غياب</div><div class="v num">${r.absentDays || 0} يوم</div></div><div><div class="l">الخصم المقترح</div><div class="v num">${fmt(r.attDed)}</div></div><div><div class="l">الإضافي</div><div class="v num">${fmt(r.ot)}</div></div></div>
    ${can('approve') ? `<label class="check"><input type="checkbox" name="approved" ${r.approved ? 'checked' : ''}> اعتماد الخصم (${fmt(r.attDed + (r.otherDed || 0))} ر.س)</label>
    <label class="check"><input type="checkbox" name="addApproved" ${r.addApproved ? 'checked' : ''}> اعتماد الإضافة: إضافي ${r.extraDays ? `و${r.extraDays} يوم عمل في إجازة ` : ''}ومكافأة (${fmt(r.addRaw)} ر.س)</label>` : '<p class="faint small" style="margin:0">الاعتماد للمالك أو المدير.</p>'}
    <div class="form-grid"><div class="field"><label>مكافأة / بونص</label><input class="input num" dir="ltr" name="bonus" value="${r.bonusInput || 0}"></div><div class="field"><label>خصم آخر</label><input class="input num" dir="ltr" name="otherDed" value="${r.otherDed || 0}"></div></div>`,
  `<button class="btn ink" id="pa-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#pa-ok').onclick = async () => { try { await call('setPayrollAdj', { empId: r.empId, month: m, ...formData() }); closeDialog(); render(); } catch (e) { dlgErr(e.message); } };
};
ACTIONS.payapproveall = async (el) => {
  const m = el.dataset.arg, p = await call('payroll', { month: m });
  const todo = p.rows.filter((r) => (r.attDed && !r.approved) || (r.addRaw && !r.addApproved));
  if (!todo.length) { toast('كل الخصومات والإضافات معتمدة'); return; }
  const ded = todo.reduce((a, r) => a + (r.approved ? 0 : r.attDed), 0), add = todo.reduce((a, r) => a + (r.addApproved ? 0 : r.addRaw), 0);
  if (!await confirmBox('اعتماد الخصومات والإضافات', `سيُعتمد لـ ${todo.length} موظفة: خصومات <b class="num">${fmt(ded)}</b> ر.س وإضافات <b class="num">${fmt(add)}</b> ر.س.`, 'اعتماد')) return;
  for (const r of todo) await call('setPayrollAdj', { empId: r.empId, month: m, approved: true, addApproved: true });
  toast('اعتُمدت الخصومات والإضافات'); render();
};
ACTIONS.closepay = async (el) => {
  if (!await confirmBox('إغلاق مسير الرواتب', 'بعد الإغلاق لا يمكن تعديل المسير، وتُسجّل رواتب البنك والكاش في المصروفات، ويُخصم الكاش من مجموع الكاش في المحل.', 'إغلاق المسير')) return;
  if (await tryCall('closePayroll', { month: el.dataset.arg }, 'أُغلق المسير')) render();
};
PAGES.paylists = async () => {
  const m = qM(), l = await call('bankCashLists', { month: m });
  const list = (rows) => tbl([['#'], ['NAME'], ['المبلغ', 'n']], rows.map((r, i) => `<tr><td class="faint num">${i + 1}</td><td>${esc(r.name)}</td><td class="n">${money(r.amount)}</td></tr>`), `<td></td><td>=</td><td class="n">${money(rows.reduce((a, r) => a + r.amount, 0))}</td>`);
  setPrint('BANK SALARY / CASH SALARY', monthEn(m), `<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">${[['BANK SALARY', l.bank], ['SALAF · سلف', l.cash]].map(([h, rows]) => `<div><b>${h}</b>${ptable([['NAME'], ['', 'n']], rows.map((r) => `<tr><td>${esc(r.name)}</td>${pcell(r.amount)}</tr>`), `<td>=</td>${pcell(rows.reduce((a, r) => a + r.amount, 0))}`)}</div>`).join('')}</div>`);
  return head('رواتب البنك والسلف', `الجزء البنكي = ${esc(APP.settings.labelBankSalary)} (عبر مدد)، والباقي من الصافي يُصرف ${esc(APP.settings.labelCashSalary)}. مطابق لورقة BANK SALARY / CASH SALARY.`, `${monthNav(m)}${printBtns()}`) +
  `<div class="paylists"><div class="card"><div class="card-h"><h2>BANK SALARY</h2><span class="faint">${l.bank.length} موظفة</span></div>${list(l.bank)}</div><div class="card"><div class="card-h"><h2>${esc(APP.settings.labelCashSalary)} · SALAF</h2><span class="faint">${l.cash.length} موظفة</span></div>${list(l.cash)}</div></div>`;
};

/* ---------- services and price matrix ---------- */
PAGES.services = async () => {
  const sv = await call('listServices', true);
  return head('الخدمات والأسعار', `الصبغة حسب الطول × اللون، والاستشوار حسب الطول × الكثافة × نوع الشعر، والمكياج حسب النوع. في البيت: كل خدمة تزيد بنسبتها (الافتراضي ${APP.settings.homePct}%) والحد الأدنى للفاتورة ${fmt(APP.settings.homeMin, 0)} ر.س.${can('services') ? '' : ' تعديلاتك تُرسل للمدير أو المالك للاعتماد.'}`, `<button class="btn ink" data-act="editsvc">${svg('plus')}خدمة جديدة</button>`) +
  `<div class="card">${tbl([['الخدمة'], ['القسم'], ['التسعير'], ['المدة', 'n'], ['في البيت', 'n'], ['السعر', 'n'], ['']], sv.map((s) => {
    const vals = Object.values(s.prices);
    return `<tr class="click" data-act="editsvc" data-arg="${s.id}" ${s.active ? '' : 'style="opacity:.5"'}><td><b>${esc(s.name)}</b>${s.name_en ? `<div class="faint small" dir="ltr" data-keep-lang>${esc(s.name_en)}</div>` : ''}</td><td>${esc(s.cat)}</td><td class="small">${s.dims.length ? s.dims.map((d) => DIMS_UI[d][0]).join(' × ') + (s.typeValues.length ? `: ${esc(s.typeValues.join('، '))}` : '') + ` <span class="faint">(${vals.length} سعر)</span>` : 'سعر ثابت'}</td><td class="n small">${s.duration ? `<span class="num">${s.duration}</span> د` : `<span class="faint"><span class="num">${APP.settings.defaultDuration || 30}</span> د</span>`}</td><td class="n small">${s.home_pct == null ? `<span class="faint">${APP.settings.homePct}%</span>` : `<b>${s.home_pct}%</b>`}</td>
      <td class="n">${s.dims.length ? (vals.length ? `<span class="num">${fmt(Math.min(...vals), 0)} – ${fmt(Math.max(...vals), 0)}</span>` : '—') : money(s.price)}</td><td class="faint small">تعديل</td></tr>`;
  }))}</div>`;
};
ACTIONS.editsvc = async (el) => {
  const all = await call('listServices', true), s = el.dataset.arg ? JSON.parse(JSON.stringify(all.find((x) => x.id === +el.dataset.arg))) : { name: '', cat: 'شعر', dims: [], prices: {}, price: 0, active: 1, typeValues: [], home_pct: null, duration: null, name_en: '' };
  let dims = [...s.dims], types = [...(s.typeValues || [])];
  const values = (d) => (d === 'type' ? types : DIMS_UI[d][1]);
  const combos = () => { let o = [[]]; for (const d of dims) o = o.flatMap((c) => values(d).map((v) => [...c, v])); return o.map((c) => c.join('|')); };
  const paint = () => {
    $('#sv-types').hidden = !dims.includes('type');
    $('#sv-mat').innerHTML = dims.length ? (combos().length ? `<div class="tbl-wrap" style="max-height:320px"><table class="tbl"><thead><tr>${dims.map((d) => `<th>${DIMS_UI[d][0]}</th>`).join('')}<th class="n">السعر</th></tr></thead><tbody>${combos().map((k) => `<tr>${k.split('|').map((v) => `<td>${esc(v)}</td>`).join('')}<td class="n" style="width:130px"><input class="input num" dir="ltr" data-k="${esc(k)}" value="${s.prices[k] ?? ''}" style="height:30px"></td></tr>`).join('')}</tbody></table></div>` : '<div class="faint small">اكتبي الأنواع أولاً</div>')
      : `<div class="field" style="max-width:200px"><label>السعر الثابت</label><input class="input num" dir="ltr" id="sv-price" value="${s.price || 0}"></div>`;
    $$('#sv-mat [data-k]').forEach((i) => { i.oninput = () => { s.prices[i.dataset.k] = i.value; }; });
  };
  openDialog(s.id ? esc(s.name) : 'خدمة جديدة', `<div class="form-grid"><div class="field span2"><label>اسم الخدمة</label><input class="input" name="name" value="${esc(s.name)}"></div><div class="field"><label>القسم</label><input class="input" name="cat" value="${esc(s.cat)}"></div>
    <div class="field" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="active" ${s.active ? 'checked' : ''}> مفعّلة</label></div>
    <div class="field span2"><label>زيادة الخدمة في البيت % (فارغ = ${APP.settings.homePct}%)</label><input class="input num" dir="ltr" name="homePct" value="${s.home_pct ?? ''}" inputmode="decimal"></div>
    <div class="field span2"><label>الاسم بالإنجليزي (للشاشة الإنجليزية)</label><input class="input" dir="ltr" name="nameEn" value="${esc(s.name_en || '')}" placeholder="Blow-dry"></div>
    <div class="field span2"><label>مدة الخدمة بالدقائق (لتقدير الانتظار، فارغ = ${APP.settings.defaultDuration || 30})</label><input class="input num" dir="ltr" name="duration" value="${s.duration ?? ''}" inputmode="numeric"></div></div>
    <div class="field"><label>السعر يعتمد على</label><div class="seg" id="sv-dims">${Object.keys(DIMS_UI).map((d) => `<button class="${dims.includes(d) ? 'on' : ''}" data-d="${d}">${DIMS_UI[d][0]}</button>`).join('')}</div></div>
    <div class="field" id="sv-types"><label>الأنواع (افصلي بينها بفاصلة)، مثال: كامل ثقيل، كامل خفيف، مكياج عيون</label><input class="input" id="sv-tv" value="${esc(types.join('، '))}"></div><div id="sv-mat"></div>`,
  `<button class="btn ink" id="sv-ok">${can('services') ? 'حفظ' : 'إرسال للاعتماد'}</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`, 'wide');
  $$('#sv-dims button').forEach((b) => { b.onclick = () => { const d = b.dataset.d; dims = dims.includes(d) ? dims.filter((x) => x !== d) : Object.keys(DIMS_UI).filter((x) => x === d || dims.includes(x)); b.classList.toggle('on'); paint(); }; });
  $('#sv-tv').oninput = (e) => { types = [...new Set(e.target.value.split(/[,،\n]/).map((x) => x.trim()).filter(Boolean))]; paint(); };
  paint();
  $('#sv-ok').onclick = async () => {
    const f = formData();
    try {
      const r = await call('saveService', { id: s.id, name: f.name, cat: f.cat, active: f.active, dims, typeValues: types, prices: s.prices, price: $('#sv-price') ? +$('#sv-price').value : 0, homePct: f.homePct, duration: f.duration, nameEn: f.nameEn });
      closeDialog(); toast(r && r.pending ? 'أُرسل التعديل للمدير أو المالك للاعتماد' : 'حُفظت الخدمة'); if (f.nameEn) I18N.phrase(f.name, f.nameEn); render();
    } catch (e) { dlgErr(e.message); }
  };
};

/* ---------- products and purchases ---------- */
PAGES.stock = async () => {
  const m = qM(), [prods, purch] = await Promise.all([call('listProducts'), call('listPurchases', { from: m + '-01', to: m + '-31' })]);
  return head('المنتجات والمشتريات', 'المنتجات تُباع من نقطة البيع وتنقص من المخزون. المشتريات تزيد الكمية، وما دُفع كاش يُخصم من مجموع الكاش.', `<button class="btn" data-act="newprod">${svg('plus')}منتج</button><button class="btn ink" data-act="newpurch">${svg('box')}فاتورة مشتريات</button>`) +
  `<div class="grid g2"><div class="card"><div class="card-h"><h2>المخزون</h2><span class="faint small">المنتج المرتبط بخدمة ينقص تلقائياً مع كل فاتورة</span></div>${tbl([['المنتج'], ['سعر البيع', 'n'], ['الكمية', 'n'], ['مرتبط بـ'], ['يكفي تقريباً', 'n'], ['']], prods.map((p) => `<tr class="click" data-act="newprod" data-arg='${esc(JSON.stringify(p))}'><td><b>${esc(p.name)}</b></td><td class="n">${p.price ? money(p.price) : '<span class="faint">استهلاك</span>'}</td><td class="n num">${fmt(p.qty, p.qty % 1 ? 1 : 0)}</td>
    <td class="small">${p.usage.map((u) => `${esc(u.service)}${u.typeValue ? ' · ' + esc(u.typeValue) : ''} <span class="faint">(${u.customers} زبونة/وحدة)</span>`).join('<br>') || '<span class="faint">—</span>'}</td><td class="n">${p.customersLeft == null ? '' : `<b class="num">${p.customersLeft}</b> <span class="faint small">زبونة</span>`}</td><td>${p.qty <= p.min_qty ? `<span class="lv ${p.qty <= 0 ? 'red' : 'yellow'}">تحت الحد</span>` : ''}</td></tr>`))}</div>
    <div class="card"><div class="card-h"><h2>مشتريات ${monthName(m)}</h2>${monthNav(m)}</div>${tbl([['الرقم'], ['التاريخ'], ['المورد'], ['المنتج'], ['الكمية', 'n'], ['الإجمالي', 'n']], purch.map((p) => `<tr><td class="num">${esc(p.no)}</td><td class="num">${fmtDate(p.date)}</td><td>${esc(p.supplier)}</td><td>${esc(p.product)}</td><td class="n">${p.qty}</td><td class="n">${money(p.total)}</td></tr>`))}</div></div>`;
};
ACTIONS.newprod = async (el) => {
  const p = el.dataset.arg ? JSON.parse(el.dataset.arg) : { usage: [] };
  const svcs = p.id ? await call('listServices') : [];
  openDialog(p.id ? esc(p.name) : 'منتج جديد', `<div class="form-grid"><div class="field span2"><label>الاسم</label><input class="input" name="name" value="${esc(p.name || '')}"></div><div class="field"><label>سعر البيع (0 = للاستهلاك فقط)</label><input class="input num" dir="ltr" name="price" value="${p.price ?? ''}"></div><div class="field"><label>التكلفة</label><input class="input num" dir="ltr" name="cost" value="${p.cost ?? ''}"></div>
    ${p.id ? '' : '<div class="field"><label>الكمية الافتتاحية</label><input class="input num" dir="ltr" name="qty" value="0"></div>'}<div class="field"><label>حد التنبيه</label><input class="input num" dir="ltr" name="min_qty" value="${p.min_qty ?? 0}"></div></div>
    ${p.id ? `<div class="card"><div class="card-h"><h2>الربط بالخدمات</h2><span class="faint small">مثال: علبة صبغة تكفي 10 زبونات، فكل فاتورة صبغة تُنقص 0.1 علبة</span></div>
      ${tbl([['الخدمة'], ['النوع'], ['الوحدة تكفي', 'n'], ['']], p.usage.map((u) => `<tr><td>${esc(u.service)}</td><td>${esc(u.typeValue || 'كل الأنواع')}</td><td class="n">${u.customers} زبونة</td><td class="act"><button class="icon-btn" style="width:28px;height:28px" data-act="delusage" data-arg="${u.id}" aria-label="حذف">${svg('trash')}</button></td></tr>`))}
      <div class="filters"><div class="field"><label>الخدمة</label><select class="input" id="us-svc">${svcs.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></div>
        <div class="field"><label>النوع (اختياري)</label><input class="input" id="us-type" placeholder="مثال: أشقر"></div><div class="field"><label>الوحدة تكفي كم زبونة</label><input class="input num" dir="ltr" id="us-n" value="10"></div><button class="btn" id="us-add">ربط</button></div></div>` : ''}`,
  `<button class="btn ink" id="pr-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`, p.id ? 'wide' : '');
  $('#pr-ok').onclick = async () => { try { await call('saveProduct', { ...formData(), id: p.id }); closeDialog(); render(); } catch (e) { dlgErr(e.message); } };
  if (p.id) $('#us-add').onclick = async () => {
    try { await call('saveUsage', { productId: p.id, serviceId: +$('#us-svc').value, typeValue: $('#us-type').value.trim(), customers: +$('#us-n').value }); const fresh = (await call('listProducts')).find((x) => x.id === p.id); toast('رُبط المنتج بالخدمة'); ACTIONS.newprod({ dataset: { arg: JSON.stringify(fresh) } }); render(); } catch (e) { dlgErr(e.message); }
  };
};
ACTIONS.delusage = async (el) => { await tryCall('deleteUsage', { id: +el.dataset.arg }, 'أُلغي الربط'); closeDialog(); render(); };
ACTIONS.newpurch = async () => {
  const prods = await call('listProducts');
  openDialog('فاتورة مشتريات', `<div class="form-grid"><div class="field span2"><label>المورد</label><input class="input" name="supplier"></div><div class="field span2"><label>المنتج</label><select class="input" name="product_id">${prods.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
    <div class="field"><label>الكمية</label><input class="input num" dir="ltr" name="qty"></div><div class="field"><label>تكلفة الوحدة</label><input class="input num" dir="ltr" name="cost"></div><div class="field"><label>الدفع</label><select class="input" name="method"><option value="cash">كاش</option><option value="bank">بنك</option></select></div>
    <div class="field" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="withVat" checked> عليها ضريبة</label></div></div>`,
  `<button class="btn ink" id="pu-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#pu-ok').onclick = async () => { try { await call('savePurchase', formData()); closeDialog(); toast('حُفظت المشتريات'); render(); } catch (e) { dlgErr(e.message); } };
};

/* ---------- alerts ---------- */
PAGES.alerts = async () => {
  const canRem = can('settings') || can('reminders');
  const [al, rem] = await Promise.all([call('alerts'), canRem ? call('listReminders') : []]);
  APP.alertCount = al.length;
  return head('التنبيهات', 'الإقامة وبطاقة الصحة وبطاقة العمل والجواز لكل موظفة، والإيجار والسجل التجاري والتصاريح، والمخزون تحت الحد.', canRem ? `<button class="btn ink" data-act="newrem">${svg('plus')}تذكير</button>` : '') +
  `<div class="card">${tbl([['المستوى'], ['البند'], ['الموظفة'], ['التاريخ'], ['المتبقي', 'n']], al.map((a) => `<tr ${a.empId ? `class="click" data-act="editemp" data-arg="${a.empId}"` : ''}><td><span class="lv ${a.level}">${LEVEL[a.level] || 'تنبيه'}</span></td><td><b>${esc(a.what)}</b>${a.ref ? ` <span class="faint num" dir="ltr">${esc(a.ref)}</span>` : ''}${a.amount && can('settings') ? ` <span class="faint num">${fmt(a.amount)}</span>` : ''}</td><td>${esc(a.who)}</td><td class="num">${a.date ? fmtDate(a.date) : ''}</td><td class="n">${a.days == null ? '' : a.days < 0 ? 'منتهية' : `${a.days} يوم`}</td></tr>`))}</div>
  ${canRem ? crCard() : ''}
  ${canRem ? `<div class="card mt"><div class="card-h"><h2>التذكيرات الثابتة</h2><span class="faint small">رخصة البلدية، الدفاع المدني، السجل التجاري، الإيجار…</span></div>${tbl([['العنوان'], ['الرقم'], ['تاريخ الانتهاء'], ...(can('settings') ? [['المبلغ', 'n']] : []), ['ملاحظة'], ['']], rem.map((r) => `<tr class="click" data-act="editrem" data-arg="${r.id}"><td>${esc(r.title)}</td><td class="num" dir="ltr">${esc(r.ref || '')}</td><td class="num">${fmtDate(r.due_date)}</td>${can('settings') ? `<td class="n">${r.amount ? money(r.amount) : ''}</td>` : ''}<td>${esc(r.note)}</td><td class="act"><button class="icon-btn" style="width:28px;height:28px" data-act="delrem" data-arg="${r.id}" aria-label="حذف">${svg('trash')}</button></td></tr>`))}</div>` : ''}`;
};
/* the commercial registration number used by the invoices (ZATCA) */
function crCard() {
  const cr = String((APP.settings || {}).crNo || ''), demo = !cr || cr === '1010000000';
  return `<div class="card mt"><div class="card-h"><h2>السجل التجاري للمنشأة</h2><span class="faint small">يُرسل مع كل فاتورة إلى الهيئة</span></div>
    <div class="card-b spread"><span>رقم السجل التجاري <b class="num" dir="ltr">${esc(cr)}</b>${demo ? ' <span class="lv red">رقم تجريبي، اكتبي الرقم الصحيح</span>' : ''}</span><button class="btn" data-act="editcr">تعديل</button></div></div>`;
}
ACTIONS.editcr = () => {
  openDialog('رقم السجل التجاري', `<div class="field"><label>رقم السجل التجاري (10 أرقام)</label><input class="input num" dir="ltr" name="crNo" inputmode="numeric" maxlength="14" value="${esc((APP.settings || {}).crNo === '1010000000' ? '' : (APP.settings || {}).crNo || '')}"></div>
    <p class="faint small" style="margin:10px 0 0">هذا الرقم يُكتب في ملف الفاتورة الذي يُرسل إلى هيئة الزكاة والضريبة. لتاريخ انتهاء السجل أضيفي تذكيراً بالأسفل.</p>`,
    `<button class="btn ink" id="cr-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#cr-ok').onclick = async () => { try { APP.settings = await call('setCrNo', formData()); closeDialog(); toast('حُفظ رقم السجل التجاري'); render(); } catch (e) { dlgErr(e.message); } };
};
/* licences and permits: title, number, expiry date (the amount only for whoever sees the money) */
function remDialog(r) {
  const v = (k) => esc(r && r[k] != null ? r[k] : ''), owner = can('settings');
  openDialog(r ? 'تعديل التذكير' : 'تذكير جديد', `<div class="form-grid"><div class="field span2"><label>العنوان</label><input class="input" name="title" value="${v('title')}" placeholder="مثال: السجل التجاري، رخصة البلدية"></div>
    <div class="field span2"><label>رقم الرخصة أو الوثيقة</label><input class="input num" dir="ltr" name="ref" value="${v('ref')}"></div>
    <div class="field ${owner ? '' : 'span2'}"><label>تاريخ الانتهاء</label><input class="input num" type="date" lang="en-GB" name="due_date" value="${v('due_date')}"></div>
    ${owner ? `<div class="field"><label>المبلغ (اختياري)</label><input class="input num" dir="ltr" name="amount" value="${r && r.amount ? r.amount : ''}"></div>` : ''}
    <div class="field span2"><label>ملاحظة</label><input class="input" name="note" value="${v('note')}"></div></div>`,
    `<button class="btn ink" id="rm-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#rm-ok').onclick = async () => { try { await call('saveReminder', { ...formData(), id: r ? r.id : undefined }); closeDialog(); refreshAlerts(); render(); } catch (e) { dlgErr(e.message); } };
}
ACTIONS.newrem = () => remDialog(null);
ACTIONS.editrem = async (el) => { const r = (await call('listReminders')).find((x) => x.id === +el.dataset.arg); if (r) remDialog(r); };
ACTIONS.delrem = async (el, ev) => {
  if (ev) ev.stopPropagation();
  if (!await confirmBox('حذف التذكير', 'سيُحذف هذا التذكير ولن يظهر تنبيهه بعد الآن.', 'حذف')) return;
  await tryCall('deleteReminder', { id: +el.dataset.arg }); refreshAlerts(); render();
};

/* ---------- users and logs ---------- */
PAGES.users = async () => {
  const [users, log, audit] = await Promise.all([call('listUsers'), call('loginLog', { limit: 80 }), call('auditLog', { limit: 80 })]);
  const R = { owner: 'المالك', manager: 'المدير', cashier: 'الكاشير' };
  return head('المستخدمون والسجل', 'كل دخول وخروج من البرنامج مسجل بالوقت، وكل عملية مسجلة باسم من قام بها.', `<button class="btn ink" data-act="newuser">${svg('plus')}مستخدم</button>`) +
  `<div class="grid g3" style="grid-template-columns:1fr 1fr 1.3fr"><div class="card"><div class="card-h"><h2>المستخدمون</h2></div>${tbl([['الاسم'], ['الدور'], ['']], users.map((u) => `<tr><td><b>${esc(u.name)}</b>${u.active ? '' : ' <span class="tag">موقوف</span>'}</td><td>${R[u.role]}</td><td class="act"><button class="btn sm ghost" data-act="setpin" data-arg="${u.id}">تغيير الرمز</button></td></tr>`))}</div>
    <div class="card"><div class="card-h"><h2>الدخول والخروج</h2></div><div style="max-height:520px;overflow:auto">${tbl([['المستخدم'], ['الحركة'], ['الوقت']], log.map((l) => `<tr><td>${esc(l.name)}</td><td>${l.kind === 'in' ? 'دخول' : 'خروج'}</td><td class="num">${fmtDate(l.at)} ${fmtTime(l.at)}</td></tr>`))}</div></div>
    <div class="card"><div class="card-h"><h2>سجل العمليات</h2></div><div style="max-height:520px;overflow:auto">${tbl([['الوقت'], ['المستخدم'], ['العملية'], ['التفاصيل']], audit.map((a) => `<tr><td class="num small">${fmtDate(a.at)} ${fmtTime(a.at)}</td><td>${esc(a.name || '')}</td><td>${esc(a.action)}</td><td class="small">${esc(a.detail)}</td></tr>`))}</div></div></div>`;
};
ACTIONS.newuser = () => {
  openDialog('مستخدم جديد', `<div class="form-grid"><div class="field span2"><label>الاسم</label><input class="input" name="name"></div><div class="field"><label>الدور</label><select class="input" name="role"><option value="cashier">الكاشير</option><option value="manager">المدير</option><option value="owner">المالك</option></select></div><div class="field"><label>الرمز السري (6 أرقام)</label><input class="input num" dir="ltr" name="pin" inputmode="numeric" maxlength="8"></div></div>`,
    `<button class="btn ink" id="us-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#us-ok').onclick = async () => { try { await call('saveUser', formData()); closeDialog(); render(); } catch (e) { dlgErr(e.message); } };
};
ACTIONS.setpin = (el) => {
  openDialog('تغيير الرمز السري', `<div class="field"><label>الرمز الجديد (6 أرقام)</label><input class="input num" dir="ltr" name="pin" inputmode="numeric"></div>`, `<button class="btn ink" id="pn-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#pn-ok').onclick = async () => { try { await call('changePin', { userId: +el.dataset.arg, pin: formData().pin }); closeDialog(); toast('تغيّر الرمز'); } catch (e) { dlgErr(e.message); } };
};

/* ---------- settings and updates ---------- */
PAGES.settings = async () => {
  const s = APP.settings = await call('getSettings'), owner = APP.me.role === 'owner';
  const f = (k, label, type = 'text', extra = '') => `<div class="field ${extra}"><label>${label}</label><input class="input ${type === 'number' ? 'num' : ''}" ${type === 'number' ? 'dir="ltr"' : ''} name="${k}" value="${esc(s[k])}" type="${type === 'number' ? 'text' : type}"></div>`;
  return head('الإعدادات والتحديث', 'كل القيم هنا تُغيّر طريقة الحساب دون تعديل البرنامج، حتى يمكن استخدامه في صالون آخر.', `<button class="btn ink" data-act="savesettings">حفظ الإعدادات</button>`) + `
  <div class="grid g2" id="settings-form"><div class="grid" style="align-content:start">
    <div class="card"><div class="card-h"><h2>المنشأة والضريبة</h2></div><div class="card-b form-grid">${f('shopName', 'اسم المحل', 'text', 'span2')}${f('branch', 'الفرع', 'text', 'span2')}${f('vatNo', 'الرقم الضريبي', 'number', 'span2')}${f('crNo', 'السجل التجاري', 'number', 'span2')}${f('address', 'المدينة', 'text', 'span2')}${f('vatRate', 'نسبة الضريبة (0.15)', 'number')}
      <div class="field" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="pricesIncludeVat" ${s.pricesIncludeVat ? 'checked' : ''}> الأسعار شاملة الضريبة</label></div></div></div>
    <div class="card"><div class="card-h"><h2>الرواتب والحضور والنسبة</h2></div><div class="card-b form-grid">${f('monthDays', 'أيام الشهر في المعادلة', 'number')}${f('workHours', 'ساعات اليوم', 'number')}${f('otFactor', 'معامل الإضافي', 'number')}${f('minAdvanceMonths', 'أقل أشهر للسلفة', 'number')}
      ${f('targetMultiplier', 'مضاعف الهدف (×الراتب)', 'number')}${f('commissionRate', 'نسبة العمولة (0.10)', 'number')}${f('leaveDaysPerYear', 'أيام الإجازة السنوية', 'number')}<div></div>
      ${f('shiftStart', 'بداية الدوام', 'time')}${f('shiftEnd', 'نهاية الدوام', 'time')}${f('alertYellowMonths', 'أصفر قبل (أشهر)', 'number')}${f('alertRedMonths', 'أحمر قبل (أشهر)', 'number')}${f('alarmDays', 'نافذة تنبيه قبل (أيام)', 'number')}
      ${f('labelBankSalary', 'مسمى الجزء البنكي', 'text', 'span2')}${f('labelCashSalary', 'مسمى الجزء الكاش', 'text', 'span2')}</div></div>
  </div><div class="grid" style="align-content:start">
    <div class="card"><div class="card-h"><h2>الخدمة في البيت والطباعة</h2></div><div class="card-b form-grid"><div class="field span2"><label>طريقة الخدمة في البيت</label><select class="input" name="homeMode"><option value="pct" ${s.homeMode === 'pct' ? 'selected' : ''}>نسبة زيادة لكل خدمة + حد أدنى</option><option value="fee" ${s.homeMode === 'fee' ? 'selected' : ''}>رسوم خروج ثابتة + حد أدنى</option></select></div>${f('homePct', 'النسبة الافتراضية %', 'number')}${f('homeMin', 'الحد الأدنى للفاتورة', 'number')}${f('homeFee', 'رسوم الخروج (للطريقة الثانية)', 'number', 'span2')}
      <p class="faint small span4" style="margin:0">نسبة كل خدمة تُعدَّل من الخدمات والأسعار (مثلاً البديكير 100%).</p>
      ${f('printerName', 'اسم الطابعة الحرارية', 'text', 'span2')}<div class="field span2" style="justify-content:flex-end;gap:8px"><label class="check"><input type="checkbox" name="silentPrint" ${s.silentPrint ? 'checked' : ''}> طباعة مباشرة بعد الإصدار</label><label class="check"><input type="checkbox" name="requireCustomerName" ${s.requireCustomerName ? 'checked' : ''}> اسم العميلة إلزامي</label></div>
      ${f('invoiceCopies', 'عدد نسخ الفاتورة', 'number')}<div class="field"><label>عرض ورق الطابعة</label><select class="input" name="receiptWidth"><option value="72" ${+s.receiptWidth !== 48 ? 'selected' : ''}>80 مم</option><option value="48" ${+s.receiptWidth === 48 ? 'selected' : ''}>58 مم</option></select></div>${[0, 1, 2].map((i) => `<div class="field span2"><label>اسم النسخة ${i + 1}</label><input class="input" name="copyLabel${i}" value="${esc((s.copyLabels || [])[i] || '')}"></div>`).join('')}
      <div class="field span2" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="printSlips" ${s.printSlips ? 'checked' : ''}> تذكرة خدمة لكل كوافيرة (رقم النداء وخدماتها)</label></div></div></div>
    <div class="card"><div class="card-h"><h2>القفل والانتظار</h2></div><div class="card-b form-grid">${f('lockMinutes', 'قفل الشاشة بعد (دقائق بلا استخدام، 0 = بدون)', 'number', 'span2')}${f('defaultDuration', 'مدة الخدمة الافتراضية (دقائق)', 'number', 'span2')}
      <p class="faint small span4" style="margin:0">عند القفل يكتب المستخدم رمزه للمتابعة، أو يضغط «تبديل المستخدم». مدة كل خدمة تُعدَّل من الخدمات والأسعار.</p></div></div>
    <div class="card" id="dev-card"><div class="card-h"><h2>الأجهزة</h2><span class="faint small">جهاز الكاشير وجهاز المدير على نفس البيانات</span></div><div class="card-b" id="dev-box"><div class="faint small">…</div></div></div>
    <div class="card"><div class="card-h"><h2>التحديث عبر الإنترنت</h2><span class="faint">الإصدار الحالي <b class="num">${esc(APP.info.version)}</b></span></div><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
      <div id="upd-box" class="upd-box"></div><div style="display:flex;gap:8px"><button class="btn" data-act="checkupd">${svg('refresh')}التحقق من التحديثات</button></div>
      <p class="faint small" style="margin:0">البرنامج يفحص التحديثات عند التشغيل وكل 6 ساعات، وينزّلها في الخلفية. عند الجاهزية يظهر زر «إعادة التشغيل» في شريط الحالة، والبيانات لا تتأثر بالتحديث.</p></div></div>
    <div class="card"><div class="card-h"><h2>البيانات</h2></div><div class="card-b" style="display:flex;flex-direction:column;gap:10px"><div class="faint small">قاعدة البيانات: <span class="mono">${esc(APP.info.dataDir)}\\salon.db</span> · نسخة احتياطية تلقائية يومياً (آخر 60 يوماً).</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="backup">${svg('download')}حفظ نسخة احتياطية</button><button class="btn ghost" data-act="opendata">فتح مجلد البيانات</button>${owner && APP.me.demo ? `<button class="btn ghost" data-act="golive">بدء التشغيل الفعلي</button>` : ''}</div></div></div>
  </div></div>`;
};
AFTER.settings = () => { AFTER.settingsUpdate(); paintDevices(); };
/* Devices: the main device lets a second one (manager or second cashier) work on the same data over the shop network. */
async function paintDevices(st) {
  const box = $('#dev-box'); if (!box) return;
  if (!st) { const r = await window.salon.net.status(); st = r && r.data; }
  if (!st) { box.innerHTML = ''; return; }
  const owner = APP.me.role === 'owner';
  if (st.mode === 'client') {
    box.innerHTML = `<div class="grid" style="gap:10px"><div class="spread"><span>هذا <b>جهاز فرعي</b> مربوط بالجهاز الرئيسي <span class="num" dir="ltr">${esc(st.host)}</span></span><span class="st ${st.online ? 'ok' : 'bad'}">${st.online ? 'متصل' : 'غير متصل'}</span></div>
      <p class="faint small" style="margin:0">البيانات محفوظة على الجهاز الرئيسي فقط، وهنا نسخة احتياطية منها كل 30 دقيقة (آخر 48 نسخة) للطوارئ. هذه النسخة على جهاز ثانٍ في المحل وليست تخزيناً سحابياً.</p>
      ${owner ? '<div><button class="btn ghost" data-act="netforget">فصل هذا الجهاز</button></div>' : ''}</div>`;
    return;
  }
  const devs = (st.devices || []).filter((d) => d.active);
  box.innerHTML = `<div class="grid" style="gap:12px">
    <label class="check"><input type="checkbox" id="dev-share" ${st.share ? 'checked' : ''} ${owner ? '' : 'disabled'}> السماح بجهاز آخر على شبكة المحل</label>
    ${st.share ? `<div class="faint small">عنوان هذا الجهاز: ${st.ips.map((ip) => `<b class="num" dir="ltr">${esc(ip)}</b>`).join(' أو ') || '<b>لا توجد شبكة</b>'} · المنفذ <span class="num">${st.port}</span> · متصل الآن: <span class="num">${st.clients}</span></div>
      ${owner ? `<div class="spread"><div>${st.code ? `<div class="faint small">رمز الربط (صالح 10 دقائق، مرة واحدة)</div><div class="dev-code">${esc(st.code.code)}</div>` : '<div class="faint small">لربط جهاز جديد اضغط «رمز ربط جديد» واكتبه على الجهاز الآخر.</div>'}</div><button class="btn" data-act="devcode">${svg('link')}رمز ربط جديد</button></div>` : ''}` : '<p class="faint small" style="margin:0">مغلق: هذا الجهاز يعمل وحده. عند التفعيل قد يسأل ويندوز عن السماح للبرنامج على الشبكة: اختر «السماح» للشبكة الخاصة.</p>'}
    ${devs.length ? tbl([['الجهاز'], ['تاريخ الربط'], ['آخر اتصال'], ['']], devs.map((d) => `<tr><td><b>${esc(d.name)}</b></td><td class="num">${fmtDate(String(d.created_at).slice(0, 10))}</td><td class="num">${d.last_seen ? `${fmtDate(String(d.last_seen).slice(0, 10))} ${fmtTime(d.last_seen)}` : '—'}</td>
      <td>${owner ? `<button class="btn sm ghost" data-act="devrevoke" data-arg="${d.id}">إلغاء الربط</button>` : ''}</td></tr>`)) : ''}</div>`;
  const sh = $('#dev-share');
  if (sh) sh.onchange = async () => { const r = await window.salon.net.share(sh.checked); if (r.error) { toast(r.error); sh.checked = !sh.checked; return; } paintDevices(r.data); };
}
Object.assign(ACTIONS, {
  devcode: async () => { const r = await window.salon.net.code(); if (r.error) toast(r.error); else paintDevices(); },
  devrevoke: async (el) => { if (!await confirmBox('إلغاء الربط', 'لن يستطيع هذا الجهاز الدخول حتى يُربط من جديد برمز جديد.', 'إلغاء الربط')) return; const r = await window.salon.net.revoke(+el.dataset.arg); if (r.error) toast(r.error); else paintDevices(r.data); },
});
AFTER.settingsUpdate = () => {
  const boxes = $$('.upd-box'); if (!boxes.length) return;
  const u = APP.update, L = { idle: 'لم يتم الفحص بعد', nofeed: 'لم يُحدَّد رابط التحديثات بعد', checking: 'جارٍ الفحص…', latest: 'لديك أحدث إصدار', downloading: `جارٍ تنزيل الإصدار ${esc(u.next || '')}`, ready: `الإصدار ${esc(u.next || '')} جاهز للتثبيت`, error: 'تعذّر الفحص: ' + esc(u.error || '') };
  const html = `<div class="spread small"><span>${L[u.state] || ''}</span>${u.state === 'downloading' ? `<span class="num">${u.percent || 0}%</span>` : ''}</div>${u.state === 'downloading' ? `<div class="prog"><i style="width:${u.percent || 0}%"></i></div>` : ''}
    ${u.state === 'ready' ? `<button class="btn ink" data-act="installupd">${svg('refresh')}تثبيت الآن وإعادة التشغيل</button>` : ''}${!APP.info.packaged ? '<div class="faint small">هذه نسخة تطوير، والتحديث يعمل في النسخة المثبتة.</div>' : ''}`;
  boxes.forEach((b) => { b.innerHTML = html; });
};
Object.assign(ACTIONS, {
  savesettings: async () => {
    const f = formData($('#settings-form')), s = APP.settings, out = {};
    for (const [k, v] of Object.entries(f)) if (!k.startsWith('copyLabel')) out[k] = typeof s[k] === 'number' ? +v : v;
    out.copyLabels = [0, 1, 2].map((i) => (f['copyLabel' + i] || '').trim() || `نسخة ${i + 1}`);
    out.invoiceCopies = Math.max(1, Math.min(5, Math.round(+out.invoiceCopies || 1)));
    const r = await tryCall('saveSettings', out, 'حُفظت الإعدادات'); if (r) { APP.settings = r; render(); }
  },
  checkupd: async () => {
    const r = await window.salon.update.check(); if (r && r.error) { APP.update = { ...APP.update, state: 'error', error: r.error }; AFTER.settingsUpdate(); }
  },
  opendata: () => window.salon.openData(),
});

/* ---------- offers (العروض) ---------- */
PAGES.offers = async () => {
  const rows = await call('listOffers', { all: true });
  return head('العروض', 'العرض المفعّل يظهر للكاشير في شاشة البيع ضمن خانة «العرض». الخصم نسبة من الفاتورة أو مبلغ ثابت، ويظهر في الفاتورة المطبوعة وفي ملف الهيئة.', `<button class="btn ink" data-act="editoffer">${svg('plus')}عرض جديد</button>`) +
  `<div class="card">${tbl([['العرض'], ['النوع'], ['الخصم', 'n'], ['الحالة'], ['']], rows.map((o) => `<tr class="click" data-act="editoffer" data-arg='${esc(JSON.stringify(o))}' ${o.active ? '' : 'style="opacity:.5"'}>
    <td><b>${esc(o.name)}</b></td><td>${o.kind === 'pct' ? 'نسبة من الفاتورة' : 'مبلغ ثابت'}</td><td class="n">${o.kind === 'pct' ? `<span class="num">${o.value}%</span>` : money(o.value)}</td><td>${o.active ? '<span class="tag">مفعّل</span>' : '<span class="tag">متوقف</span>'}</td><td class="faint small">تعديل</td></tr>`))}</div>`;
};
ACTIONS.editoffer = (el) => {
  const o = el.dataset.arg ? JSON.parse(el.dataset.arg) : { name: '', kind: 'amount', value: +APP.settings.offerDefaultAmount || 50, active: 1 };
  openDialog(o.id ? esc(o.name) : 'عرض جديد', `<div class="form-grid"><div class="field span4"><label>اسم العرض (يظهر في الفاتورة)</label><input class="input" name="name" value="${esc(o.name)}" placeholder="مثال: عرض اليوم الوطني"></div>
    <div class="field span2"><label>نوع الخصم</label><select class="input" name="kind"><option value="pct" ${o.kind === 'pct' ? 'selected' : ''}>نسبة % من الفاتورة</option><option value="amount" ${o.kind === 'amount' ? 'selected' : ''}>مبلغ ثابت بالريال</option></select></div>
    <div class="field"><label>القيمة</label><input class="input num" dir="ltr" name="value" value="${o.value}" inputmode="decimal"></div>
    <div class="field" style="justify-content:flex-end"><label class="check"><input type="checkbox" name="active" ${o.active ? 'checked' : ''}> مفعّل</label></div></div>`,
  `<button class="btn ink" id="of-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#of-ok').onclick = async () => { try { await call('saveOffer', { ...formData(), id: o.id }); closeDialog(); toast('حُفظ العرض'); render(); } catch (e) { dlgErr(e.message); } };
};

/* ---------- permissions (owner only) ---------- */
PAGES.perms = async () => {
  const P = await call('permissions');
  const card = (role) => {
    const r = P.roles[role];
    return `<div class="card perm-card" data-role="${role}"><div class="card-h"><h2>${esc(r.label)}</h2><span class="faint small">${role === 'cashier' ? 'تبدأ بشاشة البيع فقط' : ''}</span></div><div class="card-b">
      ${P.catalogue.map(([grp, list]) => `<div class="perm-grp"><div class="perm-h">${esc(grp)}</div>${list.map(([k, label]) => `<label class="check"><input type="checkbox" data-perm="${k}" ${r.perms.includes(k) ? 'checked' : ''}> ${esc(label)}</label>`).join('')}</div>`).join('')}
      <div class="perm-go"><button class="btn ink" data-act="saveperms" data-arg="${role}">حفظ صلاحيات ${esc(r.label)}</button><button class="btn ghost" data-act="resetperms" data-arg="${role}">الافتراضي</button></div></div></div>`;
  };
  APP.permDefaults = Object.fromEntries(Object.entries(P.roles).map(([k, v]) => [k, v.defaults]));
  return head('الصلاحيات', 'اختر ما يستطيع كل دور فعله وما يراه من بيانات. المالك يرى كل شيء دائماً. «واجهة بيع مبسطة» تعني أن المستخدم يرى شاشة البيع فقط دون القوائم والتقارير.') +
    `<div class="grid g2">${card('manager')}${card('cashier')}</div>${tempCard(P)}`;
};
/* A permission for a few days only (e.g. the cashier enters the new price list this week), removed by itself after the last day. */
function tempCard(P) {
  const opts = P.catalogue.map(([grp, list]) => `<optgroup label="${esc(grp)}">${list.map(([k, label]) => `<option value="${k}">${esc(label)}</option>`).join('')}</optgroup>`).join('');
  const label = (k) => { for (const [, list] of P.catalogue) for (const [kk, l] of list) if (kk === k) return l; return k; };
  return `<div class="card" style="margin-top:12px"><div class="card-h"><h2>صلاحية مؤقتة</h2><span class="faint small">تُلغى تلقائياً بعد آخر يوم</span></div><div class="card-b grid" style="gap:12px">
    <div class="filters" style="padding:0;border:0"><div class="field"><label>الدور</label><select class="input" id="tp-role"><option value="cashier">${esc(P.roles.cashier.label)}</option><option value="manager">${esc(P.roles.manager.label)}</option></select></div>
      <div class="field" style="flex:1;min-width:200px"><label>الصلاحية</label><select class="input" id="tp-perm">${opts}</select></div>
      <div class="field"><label>حتى يوم (يشمله)</label><input class="input num" type="date" lang="en-GB" id="tp-until" value="${addDays(todayISO(), 6)}" min="${todayISO()}"></div>
      <button class="btn ink" data-act="tpadd">${svg('plus')}إضافة</button></div>
    ${P.temp.length ? tbl([['الدور'], ['الصلاحية'], ['حتى'], ['أضافها'], ['الحالة'], ['']], P.temp.map((t) => `<tr><td>${esc(P.roles[t.role] ? P.roles[t.role].label : t.role)}</td><td>${esc(label(t.perm))}</td><td class="num">${fmtDate(t.until)}</td><td class="small">${esc(t.by || '')}</td>
      <td>${t.expired ? '<span class="st off">انتهت</span>' : '<span class="st ok">سارية</span>'}</td><td><button class="btn sm ghost" data-act="tpdel" data-arg="${t.i}">إلغاء</button></td></tr>`)) : '<div class="faint small">لا توجد صلاحيات مؤقتة.</div>'}</div></div>`;
}
Object.assign(ACTIONS, {
  tpadd: async () => { if (await tryCall('addTempPerm', { role: $('#tp-role').value, perm: $('#tp-perm').value, until: $('#tp-until').value }, 'أُضيفت الصلاحية المؤقتة، وتسري عند الدخول التالي')) render(); },
  tpdel: async (el) => { if (await tryCall('removeTempPerm', { i: +el.dataset.arg }, 'أُلغيت الصلاحية')) render(); },
});
Object.assign(ACTIONS, {
  saveperms: async (el) => {
    const role = el.dataset.arg, box = $(`.perm-card[data-role="${role}"]`);
    const perms = $$('[data-perm]', box).filter((i) => i.checked).map((i) => i.dataset.perm);
    if (await tryCall('savePermissions', { role, perms }, 'حُفظت الصلاحيات، وتسري عند الدخول التالي لهذا الدور')) render();
  },
  resetperms: (el) => {
    const role = el.dataset.arg, box = $(`.perm-card[data-role="${role}"]`), d = APP.permDefaults[role] || [];
    $$('[data-perm]', box).forEach((i) => { i.checked = d.includes(i.dataset.perm); });
    toast('اضغط «حفظ» لاعتماد الافتراضي');
  },
});

/* ---------- help ---------- */
/* ---------- help (tab next to «النظام» and the ? button) ---------- */
const HELP = [
  ['إصدار فاتورة', 'pos', 'pos', [
    'من شاشة البيع اضغطي على الخدمة، ثم اختاري النوع أو الطول إن وُجد، ثم اضغطي اسم الكوافيرة فتُضاف الخدمة.',
    'اكتبي اسم العميلة (والجوال إن وُجد)، واختاري العرض إن كان هناك عرض، وضعي علامة «خدمة في البيت» إذا كانت الخدمة في البيت.',
    'اختاري الدفع: كاش أو شبكة أو تحويل أو هدية (رصيد جهة مدفوع مسبقاً) أو تقسيم.',
    'أعلى شاشة البيع يظهر لكل كوافيرة كم أمامها وكم دقيقة انتظار تقريباً، وعند اختيار الكوافيرة يظهر رقمها التالي.',
    'اضغطي «إصدار وطباعة» (أو F9). الفاتورة مرقمة وعليها رقم النداء لكل كوافيرة، وتُطبع نسخة العميلة ونسخة المحل ونسخة الكوافيرة.']],
  ['الطابور ورقم النداء', 'queue', 'pos', [
    'لكل كوافيرة أرقامها: تبدأ من 1 كل يوم. الزبونة السادسة عند الكوافيرة نفسها رقمها 6.',
    'افتحي «الطابور والنداء»: عمود لكل كوافيرة فيه زبوناتها اليوم: انتهت، تحت الإجراء، بالانتظار، ووقت الانتظار المتوقع.',
    'الوقت المتوقع من مدة كل خدمة (الاستشوار 30 دقيقة، المكياج 30، المساج 40…). المدة تُعدَّل من الخدمات والأسعار.',
    'اضغطي «نداء» عند بدء الخدمة و«انتهت» عند انتهائها. إن لم يُضغط شيء يُحسب الوقت تلقائياً حسب المدة.']],
  ['تغيير سعر خدمة', 'services', 'services|propose', [
    'افتحي: الخدمات والأسعار، ثم اضغطي على الخدمة.',
    'إذا كان لها سعر ثابت عدّلي «السعر الثابت». إذا كان سعرها حسب الطول أو اللون أو النوع عدّلي الرقم في الجدول بجانب كل حالة.',
    'اضغطي «حفظ». تعديل الكاشير يُرسل للمدير أو المالك ولا يُعتمد حتى يوافقا من «طلبات الاعتماد».']],
  ['تغيير اسم خدمة، إضافة خدمة أو أنواع', 'services', 'services|propose', [
    'افتحي: الخدمات والأسعار. لتغيير الاسم اضغطي على الخدمة وعدّلي «اسم الخدمة».',
    'لإضافة خدمة اضغطي «خدمة جديدة»، اكتبي الاسم والقسم، واختاري هل السعر ثابت أو حسب الطول/اللون/النوع.',
    'للأنواع (مثل المكياج: كامل ثقيل، كامل خفيف، مكياج عيون) اختاري «النوع» واكتبي الأنواع بينها فاصلة، ثم سعر كل نوع.',
    'لإخفاء خدمة دون حذفها ألغي علامة «مفعّلة».']],
  ['الخدمة في البيت', 'services', 'services', [
    'لكل خدمة نسبة زيادة في البيت (مثلاً البديكير 100%)، والخدمات بدون نسبة تأخذ النسبة الافتراضية.',
    'فاتورة البيت لا تقل عن الحد الأدنى (مثلاً 500 ريال)، والفرق يظهر سطراً في الفاتورة.',
    'النسبة الافتراضية والحد الأدنى من: الإعدادات ← الخدمة في البيت والطباعة.']],
  ['إضافة كوافيرة أو تغيير اسمها', 'staff', 'hr', [
    'افتحي: الموظفات والوثائق والإجازات.',
    'لتغيير الاسم اضغطي على الكوافيرة وعدّلي «الاسم» ثم «حفظ». للإضافة اضغطي «موظفة جديدة».',
    'تظهر في شاشة البيع إذا كانت علامة «تحسب لها نسبة» مفعّلة. إذا تركت العمل ألغي «على رأس العمل».',
    'اضغطي على رصيد الإجازة لترَي تواريخ كل إجازة أخذتها.']],
  ['الحضور والانصراف', 'attendance', 'attendance', [
    'الكاشير: في بداية الدوام اضغطي «حضور الجميع» فيُسجَّل حضور الكل بوقت الضغطة، ثم عدّلي من غابت.',
    'في نهاية الدوام اضغطي «انصراف الجميع». إذا ضُغط بعد نهاية الدوام (العاشرة) يُسجَّل وقت النهاية.',
    '«خلاصة الشهر» بجانب كل موظفة تعرض غيابها وتأخيرها وإجازاتها.',
    'المالك والمدير: دقائق التأخير والإضافي وتعديل الأيام السابقة من جدول الشهر. الأحد إجازة أسبوعية، واضغطي رقم أي يوم لجعله إجازة (عيد).']],
  ['الهدايا المدفوعة مسبقاً', 'gifts', 'gifts', [
    'عندما ترسل جمعية أو مدرسة مبلغاً لهدايا موظفاتها: افتحي «أرصدة الهدايا»، أضيفي الجهة، ثم «إيداع» بالمبلغ وطريقة الاستلام.',
    'عندما تأتي الموظفة: في شاشة البيع اختاري الدفع «هدية» ثم الجهة، فيُخصم من رصيدها.',
    'الهدايا تظهر منفصلة في التقرير اليومي والدخل الشهري، فيطابق الكاش والشبكة.']],
  ['المصروفات والتصنيفات', 'expenses', 'expenses', [
    'افتحي «المصروفات» ثم «مصروف» واختاري التصنيف والمبلغ.',
    'التصنيفات (إيجار، إنترنت، صيانة، رسوم البلدية، مكتب العمل، الدفاع المدني، قوى، مدد…) تُضاف وتُعدّل وتُحذف من أسفل الصفحة.',
    'تعديل الكاشير للتصنيفات يحتاج اعتماد المدير أو المالك.']],
  ['المنتجات والاستهلاك', 'stock', 'stock', [
    'افتحي «المنتجات والمشتريات». اضغطي على منتج ثم «الربط بالخدمات»: مثلاً علبة الصبغة تكفي 10 زبونات.',
    'بعدها كل فاتورة صبغة تُنقص 0.1 علبة تلقائياً، ويظهر «يكفي تقريباً» كم زبونة، وتنبيه عند الوصول للحد.']],
  ['العروض', 'offers', 'services', [
    'افتحي «العروض» ثم «عرض جديد»: الاسم، ونسبة % أو مبلغ ثابت، ثم «حفظ».',
    'يظهر العرض في شاشة البيع في خانة «العرض». لإيقافه ألغي «مفعّل».']],
  ['طلبات الاعتماد', 'approvals', 'approve', [
    'ما يعدّله الكاشير في الخدمات والأسعار وتصنيفات المصروفات يصل هنا.',
    'المالك أو المدير يضغط «اعتماد» فيُطبَّق التعديل، أو «رفض».']],
  ['تبديل المستخدم والرموز', null, null, [
    'اضغطي «تبديل المستخدم» في أعلى الشاشة، واختاري المستخدم واكتبي رمزه.',
    'الرموز السرية 6 أرقام. إذا كان رمزك أقصر سيطلب البرنامج رمزاً جديداً عند الدخول.',
    'المالك يغيّر رمز أي مستخدم من: المستخدمون ← «تغيير الرمز».',
    'تُقفل الشاشة تلقائياً بعد دقائق بلا استخدام (من الإعدادات). اكتبي رمزك للمتابعة من حيث توقفتِ.']],
  ['العربية والإنجليزية', null, null, [
    'زر «English» في أعلى الشاشة يحوّل الشاشات للإنجليزية، و«عربي» يعيدها. كل مستخدم يختار على جهازه.',
    'الفاتورة المطبوعة وملف الهيئة يبقيان بالعربية دائماً كما يطلب النظام.',
    'الاسم الإنجليزي لكل خدمة يُكتب من الخدمات والأسعار.']],
  ['جهازان على نفس البيانات', 'settings', 'settings', [
    'الجهاز الرئيسي (جهاز الكاشير عادة) يحفظ البيانات. على الجهاز الثاني: ثبّتي البرنامج واختاري «جهاز فرعي».',
    'على الجهاز الرئيسي: الإعدادات ← «الأجهزة» ← فعّلي «السماح بجهاز آخر» ثم «رمز ربط جديد»، واكتبي الرمز على الجهاز الثاني.',
    'يجب أن يكون الجهاز الرئيسي مشغّلاً والبرنامج مفتوحاً عليه، والجهازان على شبكة المحل نفسها.',
    'كل بيع أو تعديل يظهر على الجهاز الآخر خلال لحظة. والجهاز الفرعي يحفظ نسخة احتياطية كل 30 دقيقة.']],
  ['الصلاحيات', 'perms', '*', [
    'للمالك فقط: الصلاحيات. ضعي علامة على ما يُسمح به للمدير وللكاشير ثم «حفظ».',
    '«صلاحية مؤقتة»: مثلاً إدخال الخدمات والأسعار للكاشير أسبوعاً واحداً، وتُلغى وحدها بعد آخر يوم.',
    '«واجهة بيع مبسطة» تعرض للمستخدم شاشات قليلة فقط (البيع، الطابور، الحضور…) دون القوائم.']],
  ['الطباعة والتقارير', 'analytics', 'reports.sales', [
    'زر «طباعة» في أي تقرير يفتح معاينة الورقة أولاً، ومنها «طباعة» أو «حفظ PDF».',
    '«تحليل الأداء» يقارن الكوافيرات في كل نوع شغل، ويعرض أكثر خدمة في كل يوم وأكثر الخدمات دخلاً ومتوسط وقت الخدمة.']],
];
function showHelp(topic) {
  openDialog('المساعدة', `<div class="help">${HELP.map(([t, route, perm, steps], i) => `<details ${i === (topic || 0) ? 'open' : ''} id="help-${i}"><summary>${esc(t)}</summary><ol>${steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
    ${route && can(perm) && (!simpleMode() || SIMPLE_ROUTES.includes(route)) ? `<button class="btn sm" data-act="helpgo" data-arg="${route}">افتح الصفحة</button>` : ''}${route && !can(perm) ? '<p class="faint small">هذه الصفحة تحتاج صلاحية المالك أو المدير.</p>' : ''}</details>`).join('')}
    <p class="faint small">للدعم أرسل صورة الشاشة ورقم الإصدار <span class="num">${esc(APP.info.version)}</span>.</p></div>`, '', 'wide');
  if (topic) setTimeout(() => { const d = $('#help-' + topic); if (d) d.scrollIntoView({ block: 'start' }); }, 30);
}
ACTIONS.helptopic = (el) => showHelp(+el.dataset.arg);

/* ---------- waiting queue: numbers per stylist per day (owner's notes 5 and 6) ---------- */
PAGES.queue = async () => {
  const q = await call('queueToday');
  const QS = { done: ['انتهت', 'off'], serving: ['تحت الإجراء', 'ok'], waiting: ['بالانتظار', 'warn'] };
  const colOf = (st, i) => {
    const open = st.rows.filter((r) => r.state !== 'done'), done = st.rows.filter((r) => r.state === 'done');
    const rows = [...open, ...done.reverse()];
    return `<div class="qcol" style="--qc:var(--c${(i % 8) + 1})"><div class="qcol-h"><b>${esc(st.name)}</b><small>${st.absent ? '<span class="st off">غائبة اليوم</span>' : `اليوم <span class="num">${st.total}</span> · انتهت <span class="num">${st.done}</span> · ${st.waitMin ? `انتظار ~<span class="num">${st.waitMin}</span> د` : 'متاحة'}`}</small></div>
      ${rows.map((r) => `<div class="qrow ${r.state}"><div class="qn num">${r.no}</div><div><b data-keep-lang>${esc(r.customer_name || '—')}</b><small>${esc(r.services || '')}</small>
        <small><span class="st ${QS[r.state][1]}">${QS[r.state][0]}</span> ${r.state === 'waiting' ? `${r.ahead ? `قبلها <span class="num">${r.ahead}</span> · ` : ''}تبدأ ~<span class="num">${fmtTime(r.start)}</span>` : r.state === 'serving' ? `من <span class="num">${fmtTime(r.start)}</span> إلى ~<span class="num">${fmtTime(r.end)}</span>` : `<span class="num">${fmtTime(r.start)}</span>–<span class="num">${fmtTime(r.end)}</span>`}${r.auto && r.state !== 'waiting' ? ' <span class="faint">(تقدير)</span>' : ''}</small></div>
        <div class="row-act">${r.state === 'waiting' ? `<button class="btn sm ink" data-act="qset" data-id="${r.id}" data-arg="serving">نداء</button>` : r.state === 'serving' ? `<button class="btn sm ink" data-act="qset" data-id="${r.id}" data-arg="done">انتهت</button>${r.status !== 'waiting' ? `<button class="btn sm ghost" data-act="qset" data-id="${r.id}" data-arg="waiting">إرجاع</button>` : ''}` : r.status === 'done' ? `<button class="btn sm ghost" data-act="qset" data-id="${r.id}" data-arg="waiting" title="إرجاع">${svg('ret')}</button>` : ''}</div></div>`).join('') || '<div class="empty">لا زبونات اليوم</div>'}
      ${st.waiting ? `<button class="btn qnext" data-act="qnext" data-arg="${st.id}">${svg('bell')}نداء التالية لـ ${esc(st.name)}</button>` : ''}</div>`;
  };
  const list = q.stylists.filter((st) => st.total), idle = q.stylists.filter((st) => !st.total);
  return head('الطابور والنداء', `${dayName(q.date)} ${fmtDate(q.date)} · لكل كوافيرة أرقام تبدأ من 1 كل يوم. الوقت المتوقع من مدة كل خدمة، ويُحسب تلقائياً إذا لم يُضغط «انتهت».`,
    `<button class="btn ink" data-act="qnext">${svg('bell')}نداء التالية</button>`) +
    (idle.length ? `<div class="qidle"><span class="faint">بلا زبونات اليوم:</span>${idle.map((st) => `<span class="st ${st.absent ? 'off' : 'ok'}">${esc(st.name)}${st.absent ? ' · غائبة' : ''}</span>`).join('')}</div>` : '') +
    `<div class="qcols">${list.map((st) => colOf(st, q.stylists.indexOf(st))).join('') || '<div class="empty">لا زبونات اليوم</div>'}</div>`;
};
AFTER.queue = () => { clearInterval(APP.qTimer); APP.qTimer = setInterval(() => { if (current() === 'queue' && !dlg.open) render(); else clearInterval(APP.qTimer); }, 30000); };
Object.assign(ACTIONS, {
  qset: async (el) => { if (await tryCall('setQueue', { id: +el.dataset.id, status: el.dataset.arg })) render(); },
  qnext: async (el) => { const n = await tryCall('callNext', { employeeId: el.dataset.arg ? +el.dataset.arg : undefined }); if (n) { toast(`نداء: ${n.name} رقم ${n.no}`); render(); } },
});

/* ---------- prepaid gifts ---------- */
PAGES.gifts = async () => {
  const accs = await call('listGiftAccounts', { all: true }), sel = +qs().get('id') || (accs[0] && accs[0].id);
  const a = accs.find((x) => x.id === sel), moves = a ? await call('giftMoves', { accountId: a.id }) : [];
  const M = { bank: 'إيداع بنك', cash: 'إيداع كاش', use: 'فاتورة', refund: 'مرتجع' };
  return head('أرصدة الهدايا', 'جهات (جمعيات، مدارس) تدفع مسبقاً هدايا لموظفاتها. كل فاتورة بالدفع «هدية» تُخصم من رصيد الجهة، وتظهر منفصلة في التقارير.', `<button class="btn ink" data-act="giftacc">${svg('plus')}جهة جديدة</button>`) +
  `<div class="grid g2" style="grid-template-columns:1fr 1.4fr"><div class="card">${tbl([['الجهة'], ['المستخدم', 'n'], ['الرصيد', 'n']], accs.map((x) => `<tr class="click ${x.id === sel ? 'sel' : ''}" data-act="go" data-arg="gifts?id=${x.id}" ${x.active ? '' : 'style="opacity:.5"'}><td><b>${esc(x.name)}</b>${x.phone ? `<div class="faint small num">${esc(x.phone)}</div>` : ''}</td><td class="n">${money(x.used)}</td><td class="n"><b>${money(x.balance)}</b></td></tr>`))}</div>
  ${a ? `<div class="card"><div class="card-h"><h2>${esc(a.name)}</h2><span class="faint">الرصيد <b class="num">${fmt(a.balance)}</b></span><span class="actions"><button class="btn ink sm" data-act="giftdep" data-arg="${a.id}">إيداع</button><button class="btn sm ghost" data-act="giftacc" data-arg='${esc(JSON.stringify(a))}'>تعديل</button></span></div>
    ${tbl([['التاريخ'], ['الحركة'], ['الفاتورة'], ['المبلغ', 'n']], moves.map((m) => `<tr><td class="num">${fmtDate(m.date)} ${fmtTime(m.at || '')}</td><td>${M[m.method] || m.method}${m.note ? ` <span class="faint small">${esc(m.note)}</span>` : ''}</td><td>${m.no ? `<span class="docno num">${esc(m.no)}</span>` : ''}</td><td class="n">${money(m.amount)}</td></tr>`))}</div>` : '<div class="card"><div class="empty">أضيفي جهة أولاً</div></div>'}</div>`;
};
Object.assign(ACTIONS, {
  giftacc: (el) => {
    const a = el.dataset.arg ? JSON.parse(el.dataset.arg) : { name: '', phone: '', note: '', active: 1 };
    openDialog(a.id ? esc(a.name) : 'جهة جديدة', `<div class="form-grid"><div class="field span4"><label>اسم الجهة</label><input class="input" name="name" value="${esc(a.name)}" placeholder="مثال: مدرسة النور"></div><div class="field span2"><label>الجوال</label><input class="input num" dir="ltr" name="phone" value="${esc(a.phone || '')}"></div><div class="field span2"><label>ملاحظة</label><input class="input" name="note" value="${esc(a.note || '')}"></div>
      ${a.id ? `<div class="field span4"><label class="check"><input type="checkbox" name="active" ${a.active ? 'checked' : ''}> مفعّلة</label></div>` : ''}</div>`, `<button class="btn ink" id="ga-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    $('#ga-ok').onclick = async () => { try { const id = await call('saveGiftAccount', { ...formData(), id: a.id }); closeDialog(); go('gifts', { id }); } catch (e) { dlgErr(e.message); } };
  },
  giftdep: (el) => {
    openDialog('إيداع هدايا', `<div class="form-grid"><div class="field span2"><label>المبلغ</label><input class="input num" dir="ltr" name="amount" inputmode="decimal"></div><div class="field span2"><label>الاستلام</label><select class="input" name="method"><option value="bank">تحويل بنكي</option><option value="cash">كاش في الدرج</option></select></div><div class="field span4"><label>ملاحظة</label><input class="input" name="note" placeholder="مثال: هدايا 10 معلمات"></div></div>`,
      `<button class="btn ink" id="gd-ok">إيداع</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    $('#gd-ok').onclick = async () => { try { const b = await call('giftDeposit', { accountId: +el.dataset.arg, ...formData() }); closeDialog(); toast('الرصيد الآن ' + fmt(b)); render(); } catch (e) { dlgErr(e.message); } };
  },
});

/* ---------- approvals ---------- */
PAGES.approvals = async () => {
  const st = qs().get('s') || 'pending', rows = await call('listChanges', { status: st }), approver = can('approve');
  const S = { pending: 'بانتظار الاعتماد', approved: 'معتمد', rejected: 'مرفوض' };
  const detail = (c) => {
    const p = c.payload;
    if (c.kind === 'service') return `${esc(p.cat || '')} · ${p.dims && p.dims.length ? Object.entries(p.prices || {}).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${esc(k.replace(/\|/g, ' · '))}: <span class="num">${v}</span>`).join('، ') : `السعر <span class="num">${p.price}</span>`}${p.homePct !== '' && p.homePct != null ? ` · البيت ${p.homePct}%` : ''}`;
    if (c.kind === 'expense_cat') return GRP[p.grp] || '';
    return '';
  };
  return head('طلبات الاعتماد', approver ? 'تعديلات الكاشير على الخدمات والأسعار وتصنيفات المصروفات لا تُطبَّق حتى يعتمدها المالك أو المدير.' : 'طلباتك المرسلة للاعتماد.',
    `<div class="seg">${Object.entries(S).map(([k, l]) => `<button class="${k === st ? 'on' : ''}" data-act="go" data-arg="approvals?s=${k}">${l}</button>`).join('')}</div>`) +
  `<div class="card">${tbl([['الطلب'], ['التفاصيل'], ['من'], ['الوقت'], ['']], rows.map((c) => `<tr><td><b>${esc(c.title)}</b></td><td class="small">${detail(c)}</td><td>${esc(c.user || '')}</td><td class="num small">${fmtDate(c.at)} ${fmtTime(c.at)}</td>
    <td class="act">${c.status === 'pending' && approver ? `<button class="btn sm ink" data-act="decide" data-id="${c.id}" data-arg="1">اعتماد</button><button class="btn sm ghost" data-act="decide" data-id="${c.id}" data-arg="0">رفض</button>` : `<span class="tag ${c.status === 'approved' ? 'solid' : ''}">${S[c.status]}</span>${c.decider ? ` <span class="faint small">${esc(c.decider)}</span>` : ''}`}</td></tr>`))}</div>`;
};
ACTIONS.decide = async (el) => { if (await tryCall('decideChange', { id: +el.dataset.id, approve: el.dataset.arg === '1' }, el.dataset.arg === '1' ? 'اعتُمد وطُبّق التعديل' : 'رُفض الطلب')) { APP.pending = await call('pendingCount'); render(); } };

/* ---------- performance analysis (charts) ---------- */
PAGES.analytics = async () => {
  const p = qs(), from = p.get('from') || thisMonth() + '-01', to = p.get('to') || todayISO(), r = await call('analytics', { from, to });
  const cat = p.get('cat') || '';
  const stylists = {};
  for (const x of r.byStylist) { const o = stylists[x.name] = stylists[x.name] || { name: x.name, total: 0, n: 0, cats: {} }; o.total += x.revenue; o.n += x.n; o.cats[x.cat] = { revenue: x.revenue, n: x.n }; }
  const list = Object.values(stylists).map((o) => ({ ...o, val: cat ? (o.cats[cat] || { revenue: 0 }).revenue : o.total, cnt: cat ? (o.cats[cat] || { n: 0 }).n : o.n })).filter((o) => o.val > 0).sort((a, b) => b.val - a.val);
  const max = Math.max(1, ...list.map((o) => o.val));
  const bar = (label, v, mx, extra = '') => `<div class="bar-row"><span>${label}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(v / mx * 100)}%"></div></div><span class="num" style="text-align:left">${fmt(v, 0)}${extra}</span></div>`;
  // best stylist in each kind of work
  const best = r.cats.map((c) => { const top = Object.values(stylists).filter((o) => o.cats[c]).sort((a, b) => b.cats[c].revenue - a.cats[c].revenue)[0]; return top ? { cat: c, name: top.name, revenue: top.cats[c].revenue, n: top.cats[c].n } : null; }).filter(Boolean);
  // weekdays: top service and revenue per day
  const days = [0, 1, 2, 3, 4, 5, 6].map((wd) => { const rows = r.byWeekday.filter((x) => x.wd === wd); const rev = rows.reduce((a, x) => a + x.revenue, 0); const top = [...rows].sort((a, b) => b.n - a.n)[0]; return { wd, rev, top }; });
  const dmax = Math.max(1, ...days.map((d) => d.rev)), tmax = Math.max(1, ...r.top.map((x) => x.revenue));
  setPrint('تحليل الأداء', `${fmtDate(from)} — ${fmtDate(to)}`, ptable([['الكوافيرة'], ['الخدمات', 'n'], ['الدخل', 'n']], list.map((o) => `<tr><td>${esc(o.name)}</td><td class="n">${o.cnt}</td>${pcell(o.val)}</tr>`)) +
    ptable([['اليوم'], ['أكثر خدمة'], ['الدخل', 'n']], days.map((d) => `<tr><td>${WD[d.wd]}</td><td>${d.top ? esc(d.top.service) + ' (' + d.top.n + ')' : '—'}</td>${pcell(d.rev)}</tr>`)) +
    ptable([['الخدمة'], ['العدد', 'n'], ['الدخل', 'n']], r.top.map((x) => `<tr><td>${esc(x.service)}</td><td class="n">${x.n}</td>${pcell(x.revenue)}</tr>`)));
  return head('تحليل الأداء', 'مقارنة الكوافيرات في كل نوع شغل، وأكثر خدمة في كل يوم، وأكثر الخدمات دخلاً، ومتوسط وقت الخدمة من الطابور.', printBtns()) + `<div class="card"><div class="filters">
    <div class="field"><label>من</label><input class="input num" type="date" lang="en-GB" id="f-from" value="${from}"></div><div class="field"><label>إلى</label><input class="input num" type="date" lang="en-GB" id="f-to" value="${to}"></div><button class="btn" data-act="anfilter">عرض</button></div></div>
  <div class="grid g2 mt"><div class="card"><div class="card-h"><h2>مقارنة الكوافيرات</h2><div class="seg sm">${['', ...r.cats].map((c) => `<button class="${c === cat ? 'on' : ''}" data-act="navq" data-k="cat" data-arg="${esc(c)}">${c ? esc(c) : 'كل الدخل'}</button>`).join('')}</div></div>
      <div class="card-b"><div class="bars">${list.map((o, i) => bar(`${i === 0 ? '<b>' : ''}${esc(o.name)}${i === 0 ? '</b>' : ''} <span class="faint small num">${o.cnt}</span>`, o.val, max)).join('') || '<div class="empty">لا بيانات</div>'}</div></div></div>
    <div class="card"><div class="card-h"><h2>الأميز في كل نوع شغل</h2></div>${tbl([['النوع'], ['الكوافيرة'], ['عدد', 'n'], ['الدخل', 'n']], best.map((b) => `<tr><td>${esc(b.cat)}</td><td><b>${esc(b.name)}</b></td><td class="n">${b.n}</td><td class="n">${money(b.revenue)}</td></tr>`))}</div>
    <div class="card"><div class="card-h"><h2>أيام الأسبوع</h2><span class="faint small">الدخل وأكثر خدمة في كل يوم</span></div><div class="card-b"><div class="bars">${days.map((d) => bar(`${WD[d.wd]} <span class="faint small">${d.top ? esc(d.top.service) : ''}</span>`, d.rev, dmax)).join('')}</div></div></div>
    <div class="card"><div class="card-h"><h2>أكثر الخدمات دخلاً</h2></div><div class="card-b"><div class="bars">${r.top.slice(0, 10).map((x) => bar(`${esc(x.service)} <span class="faint small num">${x.n}</span>`, x.revenue, tmax)).join('') || '<div class="empty">لا بيانات</div>'}</div></div></div>
    <div class="card"><div class="card-h"><h2>متوسط وقت الخدمة</h2><span class="faint small">من «نداء» إلى «انتهت» في الطابور</span></div>${tbl([['الكوافيرة'], ['خدمات', 'n'], ['المتوسط', 'n']], r.durations.map((d) => `<tr><td>${esc(d.name)}</td><td class="n">${d.n}</td><td class="n"><span class="num">${d.avg}</span> د</td></tr>`))}</div></div>`;
};
ACTIONS.anfilter = () => { const p = qs(); p.set('from', $('#f-from').value); p.set('to', $('#f-to').value); goQuery('analytics', p); };
ACTIONS.helpgo = (el) => { closeDialog(); go(el.dataset.arg); };

/* ---------- customers (1.4.3) ---------- */
PAGES.customers = async () => {
  const q = qs().get('q') || '';
  const rows = await call('listCustomers', { q });
  return head('العملاء', 'كل عميلة لها جوال تُحفظ تلقائياً مع الفاتورة، ويظهر اسمها عند كتابة رقمها في البيع. من هنا تضيفين عميلة أو تصحّحين اسمها ورقمها.', `<button class="btn ink" data-act="editcust">${svg('plus')}عميلة جديدة</button>`) +
  `<div class="card"><div class="filters"><div class="field" style="flex:1;min-width:220px"><label>بحث بالاسم أو الجوال</label><input class="input" id="cu-q" value="${esc(q)}"></div><button class="btn" data-act="custfilter">عرض</button></div>
  ${tbl([['الاسم'], ['الجوال'], ['الزيارات', 'n'], ['المجموع', 'n'], ['آخر زيارة']], rows.map((c) => `<tr class="click" data-act="editcust" data-arg="${c.id}"><td><b>${esc(c.name || '—')}</b></td><td class="num" dir="ltr" style="text-align:right">${esc(c.phone)}</td><td class="n">${c.visits}</td><td class="n">${money(c.spent)}</td><td class="num">${c.last_visit ? fmtDate(c.last_visit) : '<span class="faint">—</span>'}</td></tr>`))}</div>`;
};
ACTIONS.custfilter = () => goQuery('customers', new URLSearchParams({ q: $('#cu-q').value }));
ACTIONS.editcust = async (el) => {
  const id = +el.dataset.arg || 0;
  const c = id ? (await call('listCustomers', {})).find((x) => x.id === id) || {} : {};
  openDialog(id ? esc(c.name || 'عميلة') : 'عميلة جديدة', `<div class="form-grid">
    <div class="field span2"><label>اسم العميلة</label><input class="input" name="name" value="${esc(c.name || '')}"></div>
    <div class="field span2"><label>الجوال</label><input class="input num" dir="ltr" name="phone" value="${esc(c.phone || '')}" placeholder="05xxxxxxxx" inputmode="numeric"></div></div>
    <p class="faint small" style="margin:8px 0 0">الفواتير السابقة تبقى بالاسم الذي صدرت به.</p>`,
  `<button class="btn ink" id="cu-ok">حفظ</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
  $('#cu-ok').onclick = async () => { try { await call('saveCustomer', { ...formData(), id }); closeDialog(); toast('حُفظت العميلة'); render(); } catch (err) { dlgErr(err.message); } };
};
