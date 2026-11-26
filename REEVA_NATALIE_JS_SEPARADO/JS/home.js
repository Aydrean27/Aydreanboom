// ===== 4. HOME =====
(() => {
  const hero = document.getElementById('hero');
  const heroModel = document.getElementById('heroModel');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width - .5;
      heroModel.style.translate = `${(mx * 18).toFixed(1)}px 0`;
      hero.style.setProperty('--wx', (mx * -24).toFixed(1) + 'px');
    });
  }
  const waste = document.getElementById('waste');
  const wasteImg = document.getElementById('wasteImg');
  function parallax() {
    const r = waste.getBoundingClientRect();
    const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    wasteImg.style.transform = `translateY(${-8 + k * -10}%)`;
  }
  addEventListener('scroll', parallax, { passive: true });
  parallax();
  const HERO_IDS = [];
  document.getElementById('drops').innerHTML =
    PRODUCTS.filter(p => p.isNew && !HERO_IDS.includes(p.id)).slice(0, 4).map(productCard).join('');
  observeReveals();
  const look = document.getElementById('look');
  const people = [...look.querySelectorAll('.look__p')];
  const lio = new IntersectionObserver(([en]) => { if (en.isIntersecting) { look.classList.add('in'); lio.disconnect(); } }, { threshold: .3 });
  lio.observe(look);
  function lookParallax() {
    const r = look.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = (r.top + r.height / 2 - innerHeight / 2);
    people.forEach(p => { p.style.translate = `0 ${(k * +p.dataset.speed).toFixed(1)}px`; });
  }
  addEventListener('scroll', lookParallax, { passive: true });
  lookParallax();
})();

