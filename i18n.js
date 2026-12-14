/* Arabic / English on the same screen (owner's note, 27 Nov 2026: two cashiers share one device,
   one reads Arabic and one English). The screens are written in Arabic; in English mode every text
   on screen is translated as it appears (pages, windows, messages). Printed invoices stay Arabic. */
'use strict';
const I18N = (() => {
  let lang = 'ar';
  try { lang = localStorage.getItem('salon.lang') === 'en' ? 'en' : 'ar'; } catch (_) { /* ignore */ }
  const AR = /[؀-ۿ]/;
  const DICT = new Map(), PHRASES = new Map(), PATTERNS = [];
  let phraseList = null;

  function add(obj) { for (const [k, v] of Object.entries(obj)) DICT.set(k, v); phraseList = null; }
  /* Data names (services, categories, options): translated also inside longer text. */
  function phrase(ar, en) { if (ar && en && ar !== en) { PHRASES.set(String(ar), String(en)); DICT.set(String(ar), String(en)); phraseList = null; } }
  function pattern(re, fn) { PATTERNS.push([re, fn]); }

  /* Whole words only: «صبغة» must not change inside «الصبغة». */
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const B = '[\u0600-\u06FF]';
  function words() {
    if (!phraseList) {
      const m = new Map(PHRASES);
      for (const [k, v] of DICT) if (k.length <= 40 && k.split(' ').length <= 4) m.set(k, v);
      phraseList = [...m.entries()].sort((a, b) => b[0].length - a[0].length).map(([a, e]) => [new RegExp(`(?<!${B})${esc(a)}(?!${B})`, 'g'), e]);
    }
    return phraseList;
  }
  function one(core) {
    if (DICT.has(core)) return DICT.get(core);
    const p = core.match(/^(.*?)([.:،؟!]+)$/);
    if (p && DICT.has(p[1])) return DICT.get(p[1]) + p[2].replace('،', ',').replace('؟', '?');
    for (const [re, fn] of PATTERNS) { const m = core.match(re); if (m) { const out = fn(m, tr); if (out != null) return out; } }
    return null;
  }
  function tr(s) {
    if (lang !== 'en' || !s || !AR.test(s)) return s;
    const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim();
    // last resort: known words and names inside the sentence
    // all or nothing: a sentence that would come out half English stays Arabic
    const wordy = (x) => { let y = x; for (const [re, e] of words()) if (AR.test(y)) y = y.replace(re, e); return AR.test(y) ? x : y; };
    let out = one(core);
    if (out == null && core.includes('·')) out = core.split(/(\s*·\s*)/).map((x, i) => (i % 2 || !AR.test(x) ? x : (one(x.trim()) ?? wordy(x)))).join('');
    if (out == null) out = wordy(core);
    out = out.replace(/،\s*/g, ', ').replace(/؟/g, '?');
    return lead + out + tail;
  }
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const ORIG = new Map(); // text node -> Arabic text, to switch back without reloading
  const setText = (n, v) => {
    if (ORIG.size > 4000) for (const k of ORIG.keys()) if (!k.isConnected) ORIG.delete(k);
    ORIG.set(n, n.nodeValue); n.nodeValue = v; // only called while the node holds Arabic: that is its original
  };
  const setAttr = (el, a, v) => { el.setAttribute('data-ar-' + a, el.getAttribute(a)); el.setAttribute(a, v); };
  function walk(root) {
    if (lang !== 'en' || !root) return;
    if (root.nodeType === 3) { const v = tr(root.nodeValue); if (v !== root.nodeValue) setText(root, v); return; }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (root.closest && root.closest('[data-keep-lang],iframe,script,style,textarea')) return;
      for (const a of ATTRS) { const v = root.getAttribute && root.getAttribute(a); if (v && AR.test(v)) { const t = tr(v); if (t !== v) setAttr(root, a, t); } }
      if (root.tagName === 'INPUT' && (root.type === 'button' || root.type === 'submit') && AR.test(root.value)) { const t = tr(root.value); if (t !== root.value) root.value = t; }
    }
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => (n.nodeType === 1 && (n.hasAttribute('data-keep-lang') || /^(IFRAME|SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    let n;
    while ((n = it.nextNode())) {
      if (n.nodeType === 3) { if (AR.test(n.nodeValue)) { const v = tr(n.nodeValue); if (v !== n.nodeValue) setText(n, v); } }
      else {
        for (const a of ATTRS) { const v = n.getAttribute(a); if (v && AR.test(v)) { const t = tr(v); if (t !== v) setAttr(n, a, t); } }
        if (n.tagName === 'OPTION' && AR.test(n.label)) { const t = tr(n.label); if (t !== n.label) n.label = t; }
      }
    }
  }
  const obs = new MutationObserver((list) => {
    if (lang !== 'en') return;
    for (const m of list) {
      if (m.type === 'characterData') { if (AR.test(m.target.nodeValue)) walk(m.target); }
      else if (m.type === 'attributes') walk(m.target);
      else m.addedNodes.forEach((n) => walk(n));
    }
  });
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.dataset.lang = lang;
  }
  function start() {
    apply();
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    walk(document.body);
  }
  function set(l) {
    lang = l === 'en' ? 'en' : 'ar';
    try { localStorage.setItem('salon.lang', lang); } catch (_) { /* ignore */ }
    apply();
    if (lang === 'en') { walk(document.body); return; }
    for (const [n, v] of ORIG) if (n.isConnected) n.nodeValue = v;
    ORIG.clear();
    for (const a of ATTRS) document.querySelectorAll(`[data-ar-${a}]`).forEach((el) => { el.setAttribute(a, el.getAttribute('data-ar-' + a)); el.removeAttribute('data-ar-' + a); });
  }
  return { add, phrase, pattern, tr, walk, start, set, get lang() { return lang; }, AR };
})();
const T = (s) => I18N.tr(s);
