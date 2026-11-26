const $ = id => document.getElementById(id);
const scrim = $('scrim'), modal = $('modal'), drawer = $('drawer');
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2200);
}
const store = {
  get() { try { return JSON.parse(localStorage.getItem('reeva-bag')) || []; } catch (e) { return this._mem || []; } },
  set(v) { this._mem = v; try { localStorage.setItem('reeva-bag', JSON.stringify(v)); } catch (e) {} }
};
let bag = store.get().filter(id => typeof findProduct === 'function' && findProduct(id));
function renderBag(bump) {
  const c = $('bagCount');
  c.textContent = bag.length;
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  const list = $('dList');
  if (!bag.length) {
    list.innerHTML = '<li class="drawer__empty">Your bag is empty.<br>Every piece here is one of one, so don\'t wait too long.</li>';
  } else {
    list.innerHTML = bag.map(id => {
      const p = findProduct(id);
      return `<li class="drawer__item"><img src="${productImg(p)}" alt=""><div><b>${p.name}</b><small>$${p.price} · Size ${p.size}</small></div>
              <button class="drawer__rm" data-rm="${p.id}" aria-label="Remove ${p.name}">&times;</button></li>`;
    }).join('');
  }
  $('dTotal').textContent = '$' + bag.reduce((s, id) => s + findProduct(id).price, 0);
  $('dCheckout').disabled = !bag.length;
  $('dCheckout').style.opacity = bag.length ? 1 : .5;
}
function addToBag(id) {
  const p = findProduct(id);
  if (!p) return false;
  if (bag.includes(id)) { toast('Already in your bag — it\'s one of one!'); return false; }
  bag.push(id);
  store.set(bag);
  renderBag(true);
  toast(p.name + ' added to your bag');
  return true;
}
window.addToBag = addToBag;
window.inBag = id => bag.includes(id);
$('dList').addEventListener('click', e => {
  const b = e.target.closest('[data-rm]');
  if (!b) return;
  bag = bag.filter(id => id !== b.dataset.rm);
  store.set(bag);
  renderBag();
});
$('dCheckout').addEventListener('click', () => {
  $('dNote').textContent = 'Checkout is coming soon — thanks for shopping circular!';
});
function openLayer(el) { scrim.classList.add('open'); el.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLayers() {
  [scrim, modal, drawer].forEach(el => el.classList.remove('open'));
  document.body.style.overflow = '';
  $('dNote').textContent = '';
}
$('bagBtn').addEventListener('click', () => { renderBag(); openLayer(drawer); });
$('dClose').addEventListener('click', closeLayers);
$('mClose').addEventListener('click', closeLayers);
scrim.addEventListener('click', closeLayers);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLayers(); mmenu.classList.remove('open'); } });
function quickView(id) {
  const p = findProduct(id);
  if (!p) return;
  $('mImg').src = productImg(p);
  $('mImg').alt = p.name;
  $('mCat').textContent = CATS[p.cat] + ' · one of one';
  $('mName').textContent = p.name;
  $('mPrice').textContent = '$' + p.price;
  $('mChips').innerHTML = `<span class="chip on">Size ${p.size}</span><span class="chip">Upcycled</span><span class="chip">Made in Panamá</span>`;
  $('mStory').textContent = p.story;
  $('mMade').textContent = 'Made from: ' + p.made;
  const add = $('mAdd');
  add.innerHTML = inBag(id) ? 'In your bag ✓' : 'Add to bag <span class="arr">&rarr;</span>';
  add.onclick = () => { if (addToBag(id)) add.innerHTML = 'In your bag ✓'; };
  openLayer(modal);
}
window.quickView = quickView;
window.productCard = p => `
  <button class="pcard reveal" type="button" data-qv="${p.id}" data-cat="${p.cat}">
    <span class="pcard__tile">
      ${p.isNew ? '<span class="pcard__badge">NEW DROP</span>' : ''}
      <img src="${productImg(p)}" alt="${p.name}" loading="lazy">
      <span class="pcard__quick">Quick view +</span>
    </span>
    <span class="pcard__meta"><span class="pcard__name">${p.name}</span><span class="pcard__price">$${p.price}</span></span>
    <span class="pcard__sub">${CATS[p.cat]} · Size ${p.size}</span>
  </button>`;
document.addEventListener('click', e => {
  const c = e.target.closest('[data-qv]');
  if (c) quickView(c.dataset.qv);
});
