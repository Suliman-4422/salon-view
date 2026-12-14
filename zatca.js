/* «الفوترة الإلكترونية»: the shop's data for ZATCA, the rehearsal, the real link with the OTP, and what was sent.
   The work itself is in main/zatca-link.js. Only the owner, on the main device, can link. */
'use strict';
const Z_ST = { reported: ['أُرسلت للهيئة', ''], warned: ['أُرسلت مع ملاحظة', ''], pending: ['بانتظار الإرسال للهيئة', ''], rejected: ['رفضتها الهيئة', 'bad'], prelink: ['قبل الربط', ''] };
const zatcaTag = (st) => { const [t, c] = Z_ST[st] || Z_ST.pending; return c ? `<span class="st ${c}">${t}</span>` : `<span class="tag">${t}</span>`; };

PAGES.zatca = async () => {
  const [z, issues] = await Promise.all([call('zatcaStatus'), call('zatcaIssues')]), s = APP.settings = await call('getSettings');
  const host = APP.info.mode === 'host', owner = APP.me.role === 'owner', l = z.link, demo = l ? l.demo : APP.me.demo, miss = l ? l.missing : [];
  const v = (k) => (k === 'vatNo' && s[k] === '300000000000003' ? '' : k === 'crNo' && s[k] === '1010000000' ? '' : s[k] || ''), ro = owner && APP.info.mode !== 'viewer' ? '' : 'disabled';
  const f = (k, label, cls = 'span2', num = false, ph = '') => `<div class="field ${cls}"><label>${label}</label><input class="input ${num ? 'num' : ''}" ${num ? 'dir="ltr" inputmode="numeric"' : ''} name="${k}" value="${esc(v(k))}" placeholder="${ph}" ${ro || (k === 'vatNo' && z.linkedAt ? 'disabled' : '')} autocomplete="off"></div>`;
  const step = (n, done, title, body, btn = '') => `<li class="zstep ${done ? 'done' : ''}"><span class="zn num">${done ? svg('check') : n}</span><div><b>${title}</b><div class="small faint">${body}</div></div>${btn}</li>`;
  const t = l && l.test, can = host && owner && l, ready = can && !miss.length;
  const note = !owner ? 'الربط يقوم به المالك من جهاز المحل الرئيسي.' : !host ? 'الربط يتم من الجهاز الرئيسي في المحل. هنا تظهر الحالة فقط.' : '';
  return head('الفوترة الإلكترونية (فاتورة)', z.onboarded ? 'الجهاز مربوط بهيئة الزكاة، وكل فاتورة تُرسل تلقائياً خلال ثوانٍ من إصدارها.' : 'الفواتير تُختم وتُحفظ هنا. بعد الربط برمز OTP تُرسل كل فاتورة للهيئة تلقائياً.',
    can && z.onboarded ? `<button class="btn" data-act="zatcasend">${svg('refresh')}إرسال الآن</button>` : '') + `
  ${l && l.readErr ? `<div class="err show" style="margin-bottom:14px">${esc(l.readErr)}</div>` : ''}${l && z.onboarded && l.lastErr ? `<div class="err show" style="margin-bottom:14px">${esc(l.lastErr)} <span class="num faint">(${fmtTime(l.lastErrAt)})</span></div>` : ''}
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)"><div class="kpi hero"><span class="l">حالة الربط</span><span class="v" style="font-size:1.3rem">${z.onboarded ? 'مربوط بالهيئة' : 'بانتظار الربط'}</span><span class="s">${z.onboarded ? `منذ ${fmtDate(z.linkedAt)}${l && l.expires ? ` · الشهادة حتى ${fmtDate(l.expires)}` : ''}` : 'يحتاج رمز OTP من بوابة فاتورة'}</span></div>
    <div class="kpi"><span class="l">أُرسلت</span><span class="v num">${z.reported}</span><span class="s">${l && l.lastOkAt ? `آخر إرسال ${fmtDate(l.lastOkAt)} ${fmtTime(l.lastOkAt)}` : ''}</span></div>
    <div class="kpi"><span class="l">بانتظار الإرسال للهيئة</span><span class="v num">${z.onboarded ? z.pending : 0}</span><span class="s">المهلة 24 ساعة من إصدار الفاتورة</span></div>
    <div class="kpi"><span class="l">رفضتها الهيئة</span><span class="v num">${z.rejected}</span><span class="s">${z.prelink ? `قبل الربط: ${z.prelink}` : ''}</span></div></div>
  <div class="grid g2"><div class="card"><div class="card-h"><h2>بيانات المنشأة عند الهيئة</h2><span class="faint small">تُكتب في كل فاتورة</span></div><div class="card-b"><div class="form-grid" id="zatca-form">
      ${f('shopName', 'اسم المنشأة (كما في شهادة الضريبة)', 'span4')}${f('vatNo', 'الرقم الضريبي', 'span2', true, '3xxxxxxxxxxxxx3')}${f('crNo', 'السجل التجاري', 'span2', true)}
      ${f('street', 'الشارع')}${f('buildingNo', 'رقم المبنى', 'span2', true)}${f('district', 'الحي')}${f('address', 'المدينة')}${f('postalCode', 'الرمز البريدي', 'span2', true)}</div>
      ${ro ? '' : `<div style="margin-top:14px"><button class="btn ink" data-act="zatcainfo">حفظ البيانات</button></div>`}</div></div>
    <div class="card"><div class="card-h"><h2>خطوات الربط</h2></div><div class="card-b">${note ? `<p class="small faint" style="margin:0 0 10px">${note}</p>` : ''}<ol class="zsteps">
      ${step(1, l && !miss.length, 'بيانات المنشأة', !l ? 'تُراجع من الجهاز الرئيسي.' : miss.length ? `ينقص: ${miss.map(esc).join('، ')}` : 'مكتملة.')}
      ${step(2, !!(t && t.ok), 'تجربة الربط', t ? (t.ok ? `نجحت ${fmtDate(t.at)} ${fmtTime(t.at)}.` : `لم تنجح: ${esc(t.error)}`) : 'على بيئة المحاكاة لدى الهيئة. لا تؤثر على الفواتير.', can ? `<button class="btn" data-act="zatcaotp" data-arg="test" ${ready ? '' : 'disabled'}>تجربة</button>` : '')}
      ${step(3, !demo, 'التشغيل الفعلي', demo ? 'البرنامج على البيانات التجريبية. من الإعدادات اضغط «بدء التشغيل الفعلي».' : 'البرنامج على البيانات الفعلية.', demo && can ? '<a class="btn" href="#/settings">الإعدادات</a>' : '')}
      ${step(4, z.onboarded, z.onboarded ? 'مربوط بالهيئة' : 'الربط الفعلي', z.onboarded ? 'تُرسل الفواتير تلقائياً. لا حاجة لأي خطوة.' : 'برمز OTP من بوابة فاتورة. يتم مرة واحدة.', can ? `<button class="btn ${z.onboarded ? 'ghost' : 'ink'}" data-act="zatcaotp" data-arg="link" ${ready && !demo ? '' : 'disabled'}>${z.onboarded ? 'إعادة الربط' : 'ربط'}</button>` : '')}</ol></div></div></div>
  ${issues.length ? `<div class="card mt"><div class="card-h"><h2>ملاحظات الهيئة على الفواتير</h2>${can && z.rejected ? `<button class="btn sm" data-act="zatcaretry">إعادة إرسال المرفوضة</button>` : ''}</div>${tbl([['الفاتورة'], ['الوقت'], ['الإجمالي', 'n'], ['الحالة'], ['رد الهيئة']], issues.map((r) => `<tr><td class="num">${esc(r.no)}</td><td class="num small">${fmtDate(r.issued_at)} ${fmtTime(r.issued_at)}</td><td class="n">${fmt(r.total)}</td><td>${zatcaTag(r.zatca_status)}</td><td class="small" dir="auto" style="white-space:pre-line">${esc(r.zatca_note)}</td></tr>`))}</div>` : ''}
  <div class="card mt"><div class="card-b small faint spread"><span>عداد الفواتير ICV <b class="num">${z.icv}</b></span><span class="mono" dir="ltr" style="overflow:hidden;text-overflow:ellipsis">${esc(z.lastHash)}</span></div></div>`;
};

function zatcaResult(r, test) {
  openDialog(test ? 'نجحت التجربة' : 'تم الربط بهيئة الزكاة', `<ul class="zlist">${r.steps.map((x) => `<li>${svg('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
    ${r.warnings.length ? `<p class="small" style="margin:12px 0 4px"><b>ملاحظات من الهيئة</b></p><div class="small" dir="auto" style="white-space:pre-line">${esc(r.warnings.join('\n'))}</div>` : ''}
    <p class="small faint" style="margin:12px 0 0">${test ? 'لم يتغير شيء في فواتير المحل. الخطوة التالية هي الربط الفعلي.' : 'من الآن تُرسل كل فاتورة للهيئة تلقائياً. الفواتير التي صدرت قبل الربط تبقى محفوظة ولا تُرسل.'}</p>`, '<button class="btn ink" data-act="closedlg">تم</button>');
}
Object.assign(ACTIONS, {
  zatcainfo: async () => {
    try { APP.settings = await call('saveZatcaInfo', formData($('#zatca-form'))); toast('حُفظت بيانات المنشأة'); render(); } catch (e) { toast(e.message); }
  },
  zatcaotp: async (el) => {
    const test = el.dataset.arg === 'test', z = await call('zatcaStatus');
    const go = [
      'افتح <b dir="ltr">fatoora.zatca.gov.sa</b> وادخل بحساب المنشأة في هيئة الزكاة (المالك بنفسه).',
      test ? 'ادخل على «بوابة محاكاة فاتورة» (Fatoora Simulation Portal).' : 'اختر «تسجيل وحدة تقنية جديدة» (Onboard New Solution Unit/Device).',
      test ? 'اختر «تسجيل وحدة تقنية جديدة» (Onboard New Solution Unit/Device)، ثم أنشئ رمز OTP واحداً.' : 'أنشئ رمز OTP لجهاز واحد.',
      'اكتب الرمز هنا مباشرة. صلاحيته ساعة واحدة.'];
    openDialog(test ? 'تجربة الربط' : 'الربط الفعلي بهيئة الزكاة', `<ol class="zhow">${go.map((x) => `<li>${x}</li>`).join('')}</ol>
      ${!test && !(z.link.test && z.link.test.ok) ? '<p class="small" style="margin:0 0 12px"><b>لم تنجح تجربة الربط بعد.</b> الأفضل تجربتها أولاً.</p>' : ''}
      <div class="field"><label>رمز OTP (6 أرقام)</label><input class="input num" dir="ltr" name="otp" inputmode="numeric" maxlength="8" autocomplete="off" style="font-size:1.4rem;letter-spacing:.2em;text-align:center"></div>
      <div class="err" id="dlg-err"></div>`, `<button class="btn ink" id="z-go">${test ? 'ابدأ التجربة' : 'اربط الآن'}</button><button class="btn ghost" data-act="closedlg">إلغاء</button>`);
    const b = $('#z-go');
    b.onclick = async () => {
      const { otp } = formData(); if (!/^[\d٠-٩]{6}$/.test(String(otp).replace(/\s/g, ''))) return dlgErr('رمز OTP من 6 أرقام');
      b.disabled = true; b.textContent = 'جارٍ الاتصال بالهيئة…';
      const r = await window.salon.zatca[test ? 'test' : 'link'](otp);
      if (r.error) { b.disabled = false; b.textContent = test ? 'ابدأ التجربة' : 'اربط الآن'; return dlgErr(r.error); }
      closeDialog(); zatcaResult(r.data, test); render();
    };
  },
  zatcasend: async (el) => { el.disabled = true; const r = await window.salon.zatca.send(); if (r.error || r.data.lastErr) toast(r.error || r.data.lastErr); else toast(r.data.pending ? 'ما زالت فواتير بانتظار الإرسال' : 'كل الفواتير وصلت للهيئة'); render(); },
  zatcaretry: async (el) => { el.disabled = true; const r = await window.salon.zatca.retry(); if (r.error) toast(r.error); render(); },
});
