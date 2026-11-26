const nav = document.createElement('header');
nav.className = 'nav';
nav.innerHTML = `
  <div class="wrap nav__in">
    <a href="../home/index.html" class="nav__logo" aria-label="REEVA home"><img src="../../IMG/shared/logo.png" alt="REEVA"></a>
    <ul class="nav__links">
      ${PAGES.map(p => `<li><a href="${p.href}" data-key="${p.key}">${p.label}</a></li>`).join('')}
    </ul>
    <div class="nav__icons">
      <a href="#join" class="icon-btn" aria-label="Account">${ICONS.user}</a>
      <button class="icon-btn" id="bagBtn" type="button" aria-label="Open bag">${ICONS.bag}<span class="bag-count" id="bagCount">0</span></button>
      <button class="icon-btn nav__burger" id="burger" type="button" aria-label="Open menu">${ICONS.menu}</button>
    </div>
  </div>`;
document.body.prepend(nav);
const mmenu = document.createElement('nav');
mmenu.className = 'mmenu';
mmenu.innerHTML =
  `<button class="icon-btn mmenu__close" id="mclose" type="button" aria-label="Close menu">${ICONS.close}</button>` +
  PAGES.map(p => `<a href="${p.href}" data-key="${p.key}">${p.label}</a>`).join('');
document.body.appendChild(mmenu);
document.getElementById('burger').addEventListener('click', () => mmenu.classList.add('open'));
document.getElementById('mclose').addEventListener('click', () => mmenu.classList.remove('open'));
