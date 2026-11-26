// ===== 5. CLOSET (Collections Centers) =====
(() => {
  const closet = document.getElementById('closet');
  const rack = document.getElementById('rack');
  const tagsEl = document.getElementById('tags');
  const info = document.getElementById('info');
  const arrL = document.getElementById('arrL');
  const arrR = document.getElementById('arrR');
  const btnFront = document.getElementById('btnFront');
  const btnStory = document.getElementById('btnStory');
  document.getElementById('count').textContent = CLOSET.length;
  const HOOK = `<svg class="piece__hook" viewBox="0 0 28 34" aria-hidden="true">
    <defs><linearGradient id="hk" x1="0" x2="1"><stop offset="0" stop-color="#8e8e8e"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset="1" stop-color="#7d7d7d"/></linearGradient></defs>
    <path d="M14 34V23c0-5 8-6.5 8-13.5a8 8 0 1 0-16 0" fill="none" stroke="url(#hk)" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  const WOOD = `<svg viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcab78"/><stop offset=".55" stop-color="#a96f3d"/><stop offset="1" stop-color="#7a4b25"/></linearGradient></defs>
    <path d="M100 1C76 2 38 11 6 18.5Q.5 20 2 23.5Q3 25 8 25H192Q197 25 198 23.5Q199.5 20 194 18.5C162 11 124 2 100 1Z" fill="url(#wd)"/>
    <path d="M100 3.2C78 4.2 42 12 11 19.2M100 3.2C122 4.2 158 12 189 19.2" fill="none" stroke="#f3cf9f" stroke-width="1.1" opacity=".75"/>
    <rect x="95.5" y="0" width="9" height="5" rx="1.5" fill="#c4c4c4"/></svg>`;
  const CLIP = `<svg viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="cl" x1="0" x2="1"><stop offset="0" stop-color="#7f7f7f"/><stop offset=".5" stop-color="#e6e6e6"/><stop offset="1" stop-color="#7a7a7a"/></linearGradient></defs>
    <rect x="2" y="2" width="196" height="7" rx="3.5" fill="url(#wd)"/>
    <rect x="96" y="0" width="8" height="5" rx="1.5" fill="#c4c4c4"/>
    <rect x="9" y="6" width="17" height="23" rx="3" fill="url(#cl)"/><rect x="174" y="6" width="17" height="23" rx="3" fill="url(#cl)"/>
    <path d="M12 12h11M177 12h11" stroke="#666" stroke-width="1.4"/></svg>`;
  const pieces = CLOSET.map((p, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'piece' + (p.hanger === 'clip' ? ' piece--clip' : '');
    el.style.setProperty('--i', i);
    el.setAttribute('aria-label', `${p.name}, ${p.type}`);
    el.innerHTML = `
      <span class="piece__swing">
        ${HOOK}
        <span class="piece__bar">${p.hanger === 'clip' ? CLIP : WOOD}</span>
        <span class="piece__card"><span class="piece__flip">
          <img class="piece__img" src="../../IMG/marketplace/${p.id}.png" alt="${p.name}" draggable="false">
          <span class="piece__back"><small>THE STORY</small><strong>${p.name}</strong><p>${p.story}</p><em>Made from: ${p.made}</em></span>
        </span></span>
      </span>`;
    rack.appendChild(el);
    el._p = p;
    el._sw = el.querySelector('.piece__swing');
    el._a = 0; el._v = 0;
    el._ph = Math.random() * 6.28;
    el._w = .8 + Math.random() * .6;
    el.addEventListener('click', () => {
      if (moved > 6) return;
      i === sel ? toggleStory() : open(i);
    });
    return el;
  });
  let W, H, ROD, FH, sel = -1;
  let pan = 0, panTarget = 0, minPan = 0, maxPan = 0;
  function measure() {
    W = closet.clientWidth;
    H = closet.clientHeight;
    ROD = closet.querySelector('.closet__rod').offsetTop;
    const mobile = W < 700;
    FH = Math.min(600, H - ROD - 60 - (mobile ? 190 : 175));
    const avail = H - ROD - 60 - 70;
    const maxW = Math.min(520, W * (mobile ? .58 : .48));
    pieces.forEach(el => {
      const img = el.querySelector('img');
      const r = (img.naturalWidth / img.naturalHeight) || .7;
      let fh = FH, fw = fh * r;
      if (fw > maxW) { fw = maxW; fh = fw / r; }
      const clip = el._p.hanger === 'clip';
      const barW = Math.max(110, Math.min(330, fw * (clip ? .7 : .7)));
      el._fw = fw; el._fh = fh;
      el._bw = Math.max(fw, barW);
      el._head = clip ? 34 + 30 - 3 - 10 : 34 + 30 - 3 - 24;
      el._rail = Math.min(1.08, (el._p.len * avail * (mobile ? .8 : 1)) / fh);
      el.style.width = el._bw + 'px';
      el.querySelector('.piece__bar').style.width = barW + 'px';
      const card = el.querySelector('.piece__card');
      card.style.width = fw + 'px';
      card.style.height = fh + 'px';
    });
  }
  function place(el, x, y, s, z) {
    el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    el.style.zIndex = z;
    el._x = x; el._s = s;
  }
  function layoutRail() {
    const ov = .1;
    let x = W < 700 ? 30 : 90, prevW = 0;
    pieces.forEach((el, i) => {
      const s = el._rail, w = el._bw * s;
      if (i) x += prevW - ov * Math.min(w, prevW);
      place(el, x, ROD - 3 * s, s, i + 1);
      prevW = w;
    });
    const total = x + prevW + (W < 700 ? 30 : 90);
    if (total <= W) { minPan = maxPan = (W - total) / 2; }
    else { minPan = W - total; maxPan = 0; }
    panTarget = clamp(panTarget, minPan, maxPan);
    updateArrows();
  }
  function layoutOpen() {
    const a = pieces[sel];
    const mobile = W < 700;
    const cx = mobile ? W / 2 - 26 : W / 2;
    place(a, cx - a._bw / 2 - pan, ROD - 3, 1, 100);
    let edge = cx - a._fw / 2 - (mobile ? 20 : 50);
    for (let i = sel - 1; i >= 0; i--) {
      const el = pieces[i], s = el._rail * .82, w = el._bw * s;
      place(el, edge - w - pan, ROD - 3 * s, s, i + 1);
      edge -= w * .62;
    }
    edge = cx + a._fw / 2 + (mobile ? 70 : 150);
    for (let i = sel + 1; i < pieces.length; i++) {
      const el = pieces[i], s = el._rail * .82, w = el._bw * s;
      place(el, edge - pan, ROD - 3 * s, s, 60 - (i - sel));
      edge += w * .62;
    }
    tagsEl.style.left = (cx + a._fw / 2 + 4) + 'px';
    info.style.top = (ROD - 3 + a._head + a._fh + 24) + 'px';
    updateArrows();
  }
  function layout() {
    measure();
    sel < 0 ? layoutRail() : layoutOpen();
  }
  function updateArrows() {
    if (sel >= 0) { arrL.disabled = arrR.disabled = false; return; }
    arrL.disabled = panTarget >= maxPan - 2;
    arrR.disabled = panTarget <= minPan + 2;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function open(i) {
    if (sel >= 0) pieces[sel].classList.remove('flipped');
    sel = i;
    const p = CLOSET[i];
    pieces.forEach((el, k) => {
      el.classList.toggle('active', k === i);
      el.classList.toggle('blur', k !== i);
    });
    document.getElementById('infoName').textContent = p.name;
    document.getElementById('tagType').textContent = p.type;
    document.getElementById('tagMat').textContent = p.material;
    document.getElementById('infoMade').textContent = 'Made from ' + p.made;
    setStory(false);
    closet.classList.remove('intro', 'open');
    void closet.offsetWidth;
    closet.classList.add('open');
    layout();
    pieces[i]._v += 60;
  }
  function close() {
    if (sel < 0) return;
    const last = pieces[sel];
    last.classList.remove('flipped');
    sel = -1;
    pieces.forEach(el => el.classList.remove('active', 'blur'));
    closet.classList.remove('open');
    measure();
    layoutRail();
    panTarget = clamp(W / 2 - (last._x + last._bw * last._s / 2), minPan, maxPan);
    updateArrows();
    last.focus({ preventScroll: true });
  }
  const step = d => open((sel + d + pieces.length) % pieces.length);
  function setStory(on) {
    if (sel < 0) return;
    pieces[sel].classList.toggle('flipped', on);
    btnFront.classList.toggle('on', !on);
    btnStory.classList.toggle('on', on);
  }
  function toggleStory() { setStory(!pieces[sel].classList.contains('flipped')); }
  btnFront.addEventListener('click', () => setStory(false));
  btnStory.addEventListener('click', () => setStory(true));
  tagsEl.querySelectorAll('.tag').forEach(t => t.addEventListener('click', () => {
    t.classList.remove('jiggle'); void t.offsetWidth; t.classList.add('jiggle');
  }));
  arrL.addEventListener('click', () => sel >= 0 ? step(-1) : (panTarget = clamp(panTarget + W * .6, minPan, maxPan), updateArrows()));
  arrR.addEventListener('click', () => sel >= 0 ? step(1) : (panTarget = clamp(panTarget - W * .6, minPan, maxPan), updateArrows()));
  document.getElementById('btnBack').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (page !== 'collections' || document.querySelector('.modal.open, .drawer.open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') sel >= 0 ? step(1) : arrR.click();
    if (e.key === 'ArrowLeft') sel >= 0 ? step(-1) : arrL.click();
  });
  let down = false, startX = 0, lastX = 0, lastT = 0, vel = 0, moved = 0;
  const ignore = e => e.target.closest('.info, .tags, .closet__arrow, .closet__back');
  closet.addEventListener('pointerdown', e => {
    if (e.button !== 0 || ignore(e)) return;
    down = true; moved = 0; vel = 0;
    startX = lastX = e.clientX; lastT = performance.now();
  });
  window.addEventListener('pointermove', e => {
    const dx = e.clientX - lastX;
    if (!down && sel < 0 && e.target.closest && e.target.closest('#closet')) brush(e.clientX, e.clientY, e.movementX || 0);
    if (!down) return;
    const now = performance.now();
    vel = dx / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    moved += Math.abs(dx);
    if (sel < 0 && moved > 5) {
      closet.classList.add('dragging');
      const over = pan > maxPan || pan < minPan;
      pan += over ? dx * .35 : dx;
      panTarget = pan;
      pieces.forEach(el => { el._v -= dx * .9; });
    }
  });
  window.addEventListener('pointerup', e => {
    if (!down) return;
    down = false;
    closet.classList.remove('dragging');
    if (sel < 0) {
      panTarget = clamp(pan + vel * 320, minPan, maxPan);
      updateArrows();
    } else {
      const total = e.clientX - startX;
      if (Math.abs(total) > 60) step(total < 0 ? 1 : -1);
    }
    setTimeout(() => { moved = 0; }, 0);
  });
  closet.addEventListener('wheel', e => {
    if (sel >= 0) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!d) return;
    e.preventDefault();
    panTarget = clamp(panTarget - d, minPan, maxPan);
    pieces.forEach(el => { el._v += d * .4; });
    updateArrows();
  }, { passive: false });
  function brush(x, y, mx) {
    if (!mx) return;
    pieces.forEach(el => {
      const r = el.getBoundingClientRect();
      if (x > r.left && x < r.right && y > r.top && y < r.bottom) el._v += clamp(mx, -30, 30) * 5;
    });
  }
  closet.addEventListener('click', e => {
    if (sel >= 0 && moved <= 6 && (e.target === closet || e.target === rack)) close();
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const K = 26, C = 2.6;
  let last = performance.now();
  function tick(t) {
    if (page !== 'collections') { last = t; requestAnimationFrame(tick); return; }
    const dt = Math.min(.033, (t - last) / 1000);
    last = t;
    if (!down || sel >= 0) pan += (panTarget - pan) * Math.min(1, dt * 8);
    rack.style.transform = `translateX(${pan.toFixed(2)}px)`;
    if (!reduce) {
      const sec = t / 1000;
      pieces.forEach(el => {
        const amp = el.classList.contains('blur') ? .5 : 1.1;
        const target = amp * Math.sin(sec * el._w + el._ph);
        el._v += (-K * (el._a - target) - C * el._v) * dt;
        el._a = clamp(el._a + el._v * dt, -10, 10);
        el._sw.style.transform = `rotate(${el._a.toFixed(3)}deg)`;
      });
    }
    requestAnimationFrame(tick);
  }
  let rT;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (page === 'collections') layout(); }, 120); });
  let started = false;
  onShow.collections = () => {
    if (started) { requestAnimationFrame(layout); return; }
    started = true;
    Promise.all(pieces.map(el => {
      const img = el.querySelector('img');
      return img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; });
    })).then(() => {
      measure();
      layoutRail();
      panTarget = pan = maxPan;
      rack.style.transform = `translateX(${pan}px)`;
      pieces.forEach(el => { el.style.transition = 'none'; el.style.transform += ' translateY(-120px)'; });
      void rack.offsetWidth;
      pieces.forEach(el => { el.style.transition = ''; });
      closet.classList.add('intro');
      requestAnimationFrame(() => {
        closet.classList.add('ready');
        layoutRail();
        pieces.forEach((el, i) => setTimeout(() => { el._v += 90; }, 450 + i * 55));
      });
      setTimeout(() => closet.classList.remove('intro'), 2000);
      requestAnimationFrame(tick);
    });
  };
})();

