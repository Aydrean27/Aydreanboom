document.querySelectorAll('.marquee__track').forEach(t => { t.innerHTML += t.innerHTML; });
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
window.observeReveals = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
