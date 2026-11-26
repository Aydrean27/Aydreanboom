// Navegación entre páginas HTML independientes.
document.querySelectorAll('[data-key]').forEach(link => {
  const current = document.body.dataset.page;
  link.classList.toggle('active', link.dataset.key === current);
});
if (typeof renderBag === 'function') renderBag();
