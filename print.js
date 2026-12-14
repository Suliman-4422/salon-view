/* Printable HTML: thermal customer invoice (72 mm printable on 80 mm paper, 48 mm on 58 mm), one service ticket per beautician, and A4 reports. */
'use strict';
const Print = (() => {
  const base = new URL('fonts/', location.href).href;
  const fonts = `@font-face{font-family:TS;src:url(${base}thmanyahsans-Regular.woff2)}@font-face{font-family:TS;font-weight:700;src:url(${base}thmanyahsans-Bold.woff2)}
    @font-face{font-family:TSe;font-weight:700;src:url(${base}thmanyahserifdisplay-Bold.woff2)}`;
  const e = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f = (n) => (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dt = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)} ${iso.slice(11, 16)}`;
  const doc = (css, body) => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${fonts}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{margin:0;background:#fff;color:#000}${css}</style></head><body>${body}</body></html>`;

  /* The body never gets wider than the printer prints: in a right-to-left page anything wider is lost on the left.
     Thermal heads print grey as speckles, so everything is pure black and most text is bold. */
  const thermalFor = (s) => { const w = s && +s.receiptWidth === 48 ? 48 : 72, sm = w === 48; return `html{overflow:hidden}body{width:100%;max-width:${w}mm;padding:2mm 1mm 5mm;font-family:TS,Tahoma,sans-serif;font-size:${sm ? 11 : 12.5}px;line-height:1.35;font-weight:700}
    .c{text-align:center}.n{font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate}.lt{font-weight:400}
    h1{font-family:TSe,TS,serif;font-size:${sm ? 17 : 20}px;margin:0;line-height:1.2}.sub{font-size:${sm ? 10 : 11}px;font-weight:400}
    .band{background:#000;color:#fff;text-align:center;padding:3px 4px;margin:5px 0;font-size:${sm ? 12 : 13.5}px}.band span{font-weight:400;font-size:${sm ? 9.5 : 10.5}px;margin-inline-start:6px}
    table{width:100%;border-collapse:collapse}.grid td,.grid th{border:1.2px solid #000;padding:3px 4px;vertical-align:top}
    .grid th{font-size:${sm ? 9.5 : 10.5}px;text-align:center;line-height:1.15}.grid th small{display:block;font-weight:400;font-size:${sm ? 8 : 9}px}
    .info td{font-size:${sm ? 10.5 : 11.5}px}.info td:first-child{width:30%;font-weight:400}
    td.a{text-align:left;white-space:nowrap}td.q{text-align:center;width:9%}.emp{font-weight:400;font-size:${sm ? 9.5 : 10.5}px}
    .grand td{font-size:${sm ? 15 : 17}px;background:#000;color:#fff}.pay td{font-weight:400}
    .qr{display:flex;justify-content:center;margin:6px 0 2px}.qr svg{width:${sm ? 28 : 31}mm;height:${sm ? 28 : 31}mm}.qr.big svg{width:${sm ? 38 : 42}mm;height:${sm ? 38 : 42}mm}
    .foot{display:flex;justify-content:space-between;gap:6px;font-size:${sm ? 9.5 : 10.5}px;font-weight:400;border-top:1.2px solid #000;padding-top:3px;margin-top:3px}
    .thanks{text-align:center;margin-top:4px;font-size:${sm ? 11 : 12}px}
    .copy{border:2px solid #000;text-align:center;font-size:13px;padding:2px;margin-bottom:5px}
    .calls{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:2px 0 5px}.call{border:2px solid #000;padding:2px 8px;display:inline-flex;align-items:center;gap:8px}
    .call span{font-size:11px}.call b{font-family:TSe,TS,serif;font-size:${sm ? 22 : 26}px;line-height:1}
    .tk-no{display:flex;align-items:stretch;border:2px solid #000;margin:5px 0}.tk-no span{flex:1;display:flex;align-items:center;justify-content:center;font-size:13px}
    .tk-no b{background:#000;color:#fff;font-family:TSe,TS,serif;font-size:${sm ? 34 : 42}px;line-height:1;padding:4px 14px;min-width:40%;text-align:center}
    .tk-emp{font-family:TSe,TS,serif;font-size:${sm ? 22 : 26}px;text-align:center;line-height:1.15;margin:2px 0 4px}
    .svc td{font-size:${sm ? 12 : 14}px;padding:5px 4px}`; };

  const day = (iso) => new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { weekday: 'long' });
  const nowIso = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString();
  const head = (s) => `<div class="c"><h1>${e(s.shopName)}</h1><div class="sub">${[s.branch, s.address].filter(Boolean).map(e).join(' · ')}</div>${s.vatNo ? `<div class="sub">الرقم الضريبي <span class="n">${e(s.vatNo)}</span></div>` : ''}</div>`;
  const row = (k, v) => `<tr><td>${k}</td><td>${v}</td></tr>`;

  /* Customer invoice. copyLabel marks which of the printed copies this is when more than one is printed. */
  function receipt(inv, s, qrSvg, copyLabel) {
    const credit = inv.type === 'credit', A = Math.abs;
    const pay = [inv.pay_cash && ['كاش', inv.pay_cash], inv.pay_card && ['شبكة', inv.pay_card], inv.pay_transfer && ['تحويل', inv.pay_transfer], inv.pay_gift && [`هدية مدفوعة مسبقاً${inv.giftName ? ' · ' + inv.giftName : ''}`, inv.pay_gift]].filter(Boolean);
    // each line at its menu amount; the offer is shown once as a discount row
    const lines = inv.lines.map((l) => `<tr><td>${e(l.name)}${l.employee ? `<div class="emp">${e(l.employee)}</div>` : ''}</td><td class="q n">${+l.qty > 1 ? +l.qty : 1}</td><td class="a n">${f(A(l.gross) + A(l.discount || 0))}</td></tr>`).join('');
    const calls = credit ? '' : inv.queue && inv.queue.length ? inv.queue.map((q) => `<div class="call"><span>${inv.queue.length > 1 ? e(q.name) : 'رقم النداء'}</span><b class="n">${q.no}</b></div>`).join('') : inv.queue_no ? `<div class="call"><span>رقم النداء</span><b class="n">${inv.queue_no}</b></div>` : '';
    return doc(thermalFor(s), `${copyLabel ? `<div class="copy">${e(copyLabel)}</div>` : ''}${head(s)}
      <div class="band">${credit ? 'إشعار دائن' : 'فاتورة ضريبية مبسطة'}<span>${credit ? 'Credit Note' : 'Simplified Tax Invoice'}</span></div>
      ${calls ? `<div class="calls">${calls}</div>` : ''}
      <table class="grid info">${row(credit ? 'رقم الإشعار' : 'رقم الفاتورة', `<span class="n">${e(inv.no)}</span>`)}${row('التاريخ', `${day(inv.issued_at)} <span class="n">${dt(inv.issued_at)}</span>`)}
        ${credit ? row('عن الفاتورة', `<span class="n">${e(inv.refNo)}</span>`) + row('السبب', e(inv.note)) : ''}
        ${row('العميلة', e(inv.customer_name || '—'))}${inv.customer_phone ? row('الجوال', `<span class="n">${e(inv.customer_phone)}</span>`) : ''}${inv.home ? row('نوع الخدمة', 'في البيت') : ''}</table>
      <table class="grid" style="margin-top:4px"><tr><th>الخدمة<small>Service</small></th><th>العدد<small>Qty</small></th><th>المبلغ<small>Incl. VAT</small></th></tr>${lines}</table>
      <table class="grid" style="margin-top:4px">${inv.discount ? `<tr><td>خصم: ${e(inv.offer_name || 'عرض')}</td><td class="a n">−${f(A(inv.discount))}</td></tr>` : ''}
        <tr><td class="lt">المبلغ قبل الضريبة</td><td class="a n">${f(A(inv.net))}</td></tr><tr><td class="lt">ضريبة القيمة المضافة ${Math.round(s.vatRate * 100)}%</td><td class="a n">${f(A(inv.vat))}</td></tr>
        <tr class="grand"><td>الإجمالي ر.س</td><td class="a n">${f(A(inv.total))}</td></tr>${pay.map(([k, v]) => `<tr class="pay"><td>${k}</td><td class="a n">${f(A(v))}</td></tr>`).join('')}</table>
      <div class="qr${String(inv.qr || '').length > 460 ? ' big' : ''}">${qrSvg || ''}</div>
      <div class="foot"><span>الكاشير: ${e(inv.user || '')}</span><span>طُبعت <span class="n">${dt(nowIso())}</span></span></div>
      <div class="thanks">شكراً لزيارتكم</div>`);
  }

  /* Service ticket for one beautician: her call number, the customer and only her services from this invoice. */
  function slip(inv, emp, lines, s) {
    const total = lines.reduce((a, l) => a + l.gross, 0);
    const q = (inv.queue || []).find((x) => x.name === emp);
    return doc(thermalFor(s), `<div class="c sub">${e(s.shopName)}</div>
      <div class="band">تذكرة الخدمة<span>Service Ticket</span></div>
      <div class="tk-emp">${e(emp)}</div>
      ${q ? `<div class="tk-no"><span>رقم النداء</span><b class="n">${q.no}</b></div>` : ''}
      <table class="grid info">${row('العميلة', e(inv.customer_name || '—'))}${row('الفاتورة', `<span class="n">${e(inv.no)}</span>`)}${row('الوقت', `<span class="n">${dt(inv.issued_at)}</span>`)}${inv.home ? row('المكان', 'في البيت') : ''}</table>
      <table class="grid svc" style="margin-top:4px">${lines.map((l) => `<tr><td>${e(l.name)}</td><td class="a n">${f(l.gross)}</td></tr>`).join('')}
        ${lines.length > 1 ? `<tr class="grand"><td>${lines.length} خدمات</td><td class="a n">${f(total)}</td></tr>` : ''}</table>`);
  }

  /* A4 report page, same look for every report. */
  function a4(title, sub, body, s) {
    return doc(`body{font-family:TS,Tahoma,sans-serif;font-size:12px;padding:0 4px;color:#0e0e0d}
      .top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #0e0e0d;padding-bottom:10px;margin-bottom:14px}
      .top b{font-family:TSe,TS,serif;font-size:20px;display:block}.top span{color:#55554f;font-size:11px}
      h1{font-family:TSe,TS,serif;font-size:22px;margin:0;text-align:left}
      table{width:100%;border-collapse:collapse;margin:8px 0}th{font-size:10.5px;color:#55554f;font-weight:400;text-align:right;border-bottom:1.5px solid #0e0e0d;padding:6px}
      td{padding:6px;border-bottom:1px solid #d2d2cd}td.n,th.n{text-align:left;font-variant-numeric:tabular-nums}tfoot td{font-weight:700;border-top:1.5px solid #0e0e0d;border-bottom:0}
      .grid td,.grid th{border:1px solid #a9a9a4;padding:4px 5px;font-size:10px}
      .sig{height:26px;min-width:90px}.muted{color:#55554f}.neg{color:#000}
      .kv{display:grid;grid-template-columns:1fr auto;max-width:420px;margin:10px 0}.kv div{padding:7px 4px;border-bottom:1px solid #d2d2cd}.kv .t{font-weight:700;border-bottom:1.5px solid #0e0e0d}
      .cols{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.foot{margin-top:18px;font-size:10px;color:#7d7d79;display:flex;justify-content:space-between}`,
    `<div class="top"><div><b>${e(s.shopName)}</b><span>${e(s.branch)} · الرقم الضريبي ${e(s.vatNo)}</span></div><div><h1>${e(title)}</h1><span>${e(sub || '')}</span></div></div>${body}
      <div class="foot"><span>طُبع من نظام الصالون</span><span>${new Date().toLocaleString('en-GB')}</span></div>`);
  }

  /* «ملخص المبيعات»: the day's totals by payment type on the receipt printer (like the old system's closing slip) */
  function summary(d, s) {
    const dd = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
    const when = (date, at) => `${day(date)} <span class="n">${dd(date)}</span>${at && at.slice(0, 10) === date ? ` <span class="n">${at.slice(11, 16)}</span>` : ''}`;
    const pays = [['كاش', 'Cash', d.cash], ['شبكة', 'Card (mada)', d.card], ['تحويل', 'Transfer', d.transfer], ['رصيد الهدايا', 'Gift balance', d.gift]];
    return doc(thermalFor(s), `${head(s)}
      <div class="band">ملخص المبيعات<span>Sales Summary</span></div>
      <table class="grid info">${row('من', when(d.from, d.firstAt))}${row('إلى', when(d.to, d.lastAt))}${row('عدد الفواتير', `<span class="n">${d.count}</span>`)}
        ${d.credits ? row('إشعارات دائنة', `<span class="n">${d.credits}</span>`) : ''}</table>
      <table class="grid" style="margin-top:4px"><tr><th>طريقة الدفع<small>Payment</small></th><th>المبلغ<small>Amount</small></th></tr>
        ${pays.map(([a, b, v]) => `<tr><td>${a}<div class="emp">${b}</div></td><td class="a n">${f(v)}</td></tr>`).join('')}</table>
      <table class="grid" style="margin-top:4px"><tr class="grand"><td>الإجمالي ر.س</td><td class="a n">${f(d.total)}</td></tr>
        <tr><td>الإجمالي بدون رصيد الهدايا<div class="emp">Total without gift balance</div></td><td class="a n">${f(d.total - d.gift)}</td></tr>
        ${d.credits ? `<tr class="pay"><td>المرتجعات (مخصومة أعلاه)</td><td class="a n">${f(d.creditTotal)}</td></tr>` : ''}
        <tr class="pay"><td>منها ضريبة القيمة المضافة</td><td class="a n">${f(d.vat)}</td></tr></table>
      <div class="foot"><span>طبعه: ${e(d.user)}</span><span>طُبع <span class="n">${dt(nowIso())}</span></span></div>`);
  }

  return { receipt, slip, a4, summary };
})();
