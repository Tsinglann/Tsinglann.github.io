(() => {
  'use strict';
  const q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, media = window.matchMedia('(prefers-color-scheme: dark)');
  const get = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const labels = all('[data-en]').map(e => [e, e.textContent]);
  const names = all('[data-en-label]').map(e => [e, e.getAttribute('aria-label')]);
  const sections = {home:'Research Atlas',research:'Research plates',notes:'Reader’s notes',books:'Bibliography',missing:'Leaf not found'};
  const title = document.title, current = document.body.dataset.section;
  const active = q(`[data-nav="${current}"]`); if (active) active.setAttribute('aria-current', 'page');
  const dark = () => root.dataset.paper ? root.dataset.paper === 'dark' : media.matches;
  const refreshPaper = () => q('#paper').setAttribute('aria-pressed', String(dark()));
  q('#paper').addEventListener('click', () => { root.dataset.paper = dark() ? 'light' : 'dark'; set('folio-paper', root.dataset.paper); refreshPaper(); });
  media.addEventListener('change', refreshPaper); refreshPaper();
  let english = get('folio-language') === 'en';
  const search = q('#lookup');
  const entries = all('[data-terms]').map(el => [el, [el.textContent, el.dataset.terms, ...[...el.querySelectorAll('[data-en]')].map(n => n.dataset.en)].join(' ').normalize('NFKC').toLowerCase()]);
  function filter() {
    if (!search) return;
    const words = search.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const [el, text] of entries) { el.hidden = !words.every(w => text.includes(w)); if (!el.hidden) n++; }
    all('.shelf').forEach(s => { s.hidden = !s.querySelector('li:not([hidden])'); });
    q('#count').textContent = english ? `${n} of ${entries.length}` : `${n} / ${entries.length} 条`;
    q('#no-match').hidden = n !== 0;
  }
  function translate() {
    root.lang = english ? 'en' : 'zh-CN';
    for (const [el, zh] of labels) el.textContent = english ? el.dataset.en : zh;
    for (const [el, zh] of names) el.setAttribute('aria-label', english ? el.dataset.enLabel : zh);
    document.title = english ? `${sections[current]} · Fu Wenxin` : title;
    q('#reader-language').textContent = english ? '中文' : 'EN';
    q('#reader-language').setAttribute('aria-label', english ? '切换到中文' : 'Switch to English');
    if (search) search.placeholder = english ? 'Title, author, year or keyword' : '题名、作者、年份或关键词';
    filter();
  }
  q('#reader-language').addEventListener('click', () => { english = !english; set('folio-language', english ? 'en' : 'zh'); translate(); });
  if (search) {
    search.addEventListener('input', filter);
    search.form.addEventListener('submit', e => e.preventDefault());
    search.form.addEventListener('reset', e => { e.preventDefault(); search.value = ''; filter(); search.focus(); });
  }
  // The links remain an ordinary contents list on paper and without JS.
  const sequence = q('.sequence');
  if (sequence) {
    const tabs = all('[data-take]'), panels = all('[data-leaf]');
    q('.reel').setAttribute('role', 'tablist');
    function select(key, userTurn = false) {
      if (userTurn && sequence.dataset.lens !== key) sequence.dataset.turned = '';
      sequence.dataset.lens = key;
      for (const tab of tabs) {
        const on = tab.dataset.take === key;
        tab.setAttribute('aria-selected', String(on)); tab.tabIndex = on ? 0 : -1;
      }
      for (const panel of panels) panel.hidden = panel.dataset.leaf !== key;
      for (const voice of all('[data-voice]')) voice.hidden = voice.dataset.voice !== key;
    }
    tabs.forEach((tab, i) => {
      tab.setAttribute('role', 'tab'); tab.setAttribute('aria-controls', tab.hash.slice(1));
      tab.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault(); select(tab.dataset.take, true);
      });
      tab.addEventListener('keydown', e => {
        if (e.key === ' ') { e.preventDefault(); select(tab.dataset.take, true); return; }
        const target = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
        if (target === undefined) return;
        e.preventDefault(); select(tabs[target].dataset.take, true); tabs[target].focus();
      });
    });
    panels.forEach(panel => { panel.setAttribute('role', 'tabpanel'); panel.tabIndex = 0; });
    const fromHash = () => { const tab = tabs.find(t => t.hash === location.hash || '#' + t.id === location.hash); if (tab) select(tab.dataset.take); };
    select('grain'); fromHash(); window.addEventListener('hashchange', fromHash);
  }
  function bindRange(id, draw) { const input = q(id); if (input) { const update = () => draw(Number(input.value)); input.addEventListener('input', update); update(); } }
  bindRange('#theta', a => {
    q('#vane-set').setAttribute('transform', `rotate(${-a})`);
    const r = a * Math.PI / 180;
    q('#angle-arc').setAttribute('d', a ? `M72 0 A72 72 0 0 0 ${72*Math.cos(r)} ${-72*Math.sin(r)}` : 'M72 0');
    q('#theta-val').value = `${a}°`;
  });
  bindRange('#position', i => { q('#query-row').setAttribute('transform', `translate(0 ${(i-1)*26})`); q('#pos-val').value = `i = ${i}`; });
  translate(); all('[data-enhance]').forEach(el => { el.hidden = false; });
})();
