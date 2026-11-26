// ===== 7. ABOUT =====
(() => {
  const man = document.getElementById('manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
  const words = [...man.querySelectorAll('span')];
  function paint() {
    const r = man.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const n = Math.round(k * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  addEventListener('scroll', paint, { passive: true });
  paint();
  const collage = document.getElementById('collage');
  addEventListener('scroll', () => {
    const y = scrollY;
    collage.style.setProperty('--y1', (y * -.06) + 'px');
    collage.style.setProperty('--y2', (y * .08) + 'px');
  }, { passive: true });
  document.getElementById('dform').addEventListener('submit', e => {
    e.preventDefault();
    const name = e.target.name.value.split(' ')[0];
    document.getElementById('dmsg').textContent = `Thanks, ${name}! We'll email you the details to drop off your ${e.target.bags.value}.`;
    e.target.reset();
  });
  document.getElementById('jform').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('jmsg').textContent = 'You\'re on the list — we\'ll be in touch soon ✂';
    e.target.reset();
  });
})();

