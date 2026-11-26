// ===== 6. MARKETPLACE =====
(() => {
  const grid = document.getElementById('grid');
  const chipsEl = document.getElementById('chips');
  const q = document.getElementById('q');
  const sortEl = document.getElementById('sort');
  let cat = 'all';
  document.getElementById('fCount').textContent = PRODUCTS.length;
  document.getElementById('fFrom').textContent = '$' + Math.min(...PRODUCTS.map(p => p.price));
  const strip = document.getElementById('strip');
  strip.innerHTML = '<div class="phead__track">' +
    [...PRODUCTS, ...PRODUCTS].map(p => `<img src="${productImg(p)}" alt="">`).join('') + '</div>';
  const cats = [['all', 'All'], ...Object.entries(CATS)];
  chipsEl.innerHTML = cats.map(([k, label]) => {
    const n = k === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === k).length;
    return `<button type="button" class="chip ${k === 'all' ? 'on' : ''}" data-cat="${k}" role="tab">${label} <span>${n}</span></button>`;
  }).join('');
  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    cat = b.dataset.cat;
    chipsEl.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
    render();
  });
  q.addEventListener('input', render);
  sortEl.addEventListener('change', render);
  function render() {
    const term = q.value.trim().toLowerCase();
    let list = PRODUCTS.filter(p =>
      (cat === 'all' || p.cat === cat) &&
      (!term || (p.name + ' ' + p.story + ' ' + p.made).toLowerCase().includes(term)));
    const s = sortEl.value;
    if (s === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (s === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (s === 'new') list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    grid.innerHTML = list.map(productCard).join('');
    [...grid.children].forEach((c, i) => { c.classList.remove('reveal'); c.style.animationDelay = (i % 8) * 45 + 'ms'; c.classList.add('pop'); });
    document.getElementById('empty').hidden = list.length > 0;
    document.getElementById('resCount').textContent = `Showing ${list.length} of ${PRODUCTS.length} pieces`;
  }
  render();
})();

