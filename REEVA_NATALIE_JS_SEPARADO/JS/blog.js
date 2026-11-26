// ===== 8. BLOG =====
(() => {
  const POSTS = [
    {
      id: 'waste', cat: 'Impact', date: 'Nov 10, 2026', mins: 4, img: '../../IMG/about/clasificacion.jpg',
      title: 'Where do 92 million tons of clothes go every year?',
      excerpt: 'Most of what we throw away never gets a second chance. Here\'s what happens to it — and how we can change that.',
      body: [
        'Every year the world throws away around 92 million tons of textiles. Most of it ends up buried in landfills or burned, and a lot of it was still perfectly wearable.',
        'Clothes made from synthetic fibers can take hundreds of years to break down. Meanwhile, producing new garments uses huge amounts of water and energy.',
        'Upcycling flips the script: instead of making something new, we take what already exists and make it better. Every piece in the REEVA closet is one less garment in a landfill and one less new garment that needed to be produced.'
      ]
    },
    {
      id: 'corset', cat: 'Makers', date: 'Nov 3, 2026', mins: 5, img: '../../IMG/marketplace/halter-pelo.png', tint: '#f6d9cf',
      title: 'Inside the workshop: how a suede skirt became a halter',
      excerpt: 'Seams, ribbons and a lot of patience. We followed one piece from donation bag to hanger.',
      body: [
        'It started as a suede skirt that nobody wanted anymore. Our designer saw the structure first: a soft but firm fabric, good stitching, enough length to rebuild.',
        'The skirt was opened along the seams and re-cut into an asymmetric halter. The fur trim came from the collar of an old winter coat.',
        'The result is the Fur Trim Halter you can find in the closet — a piece that exists only once, with its story stitched in.'
      ]
    },
    {
      id: 'style', cat: 'Style', date: 'Oct 27, 2026', mins: 3, img: '../../IMG/marketplace/jeans-tiras.png', tint: '#e3eef4',
      title: '5 ways to wear patchwork denim this season',
      excerpt: 'Loud pieces, easy outfits. Our favorite ways to style upcycled denim without overthinking it.',
      body: [
        '1. Let one piece talk: pair statement jeans with a plain white tee.',
        '2. Denim on denim works when the washes are different — mix light and dark.',
        '3. Add a cropped jacket to balance wide-leg pants. 4. Use a corset or halter to dress denim up for the night. 5. Keep shoes simple: white sneakers go with everything in the closet.'
      ]
    },
    {
      id: 'inadeh', cat: 'Community', date: 'Oct 18, 2026', mins: 4, img: '../../IMG/community/centros-comunitarios.jpg',
      title: 'Learning by doing with INADEH',
      excerpt: 'Our partnership brings upcycling techniques into technical training for young designers.',
      body: [
        'INADEH trains young people in technical and professional skills across Panamá. Together, we bring upcycling into the workshop.',
        'Students learn to take apart a garment, read its fabric and rebuild it into something new — skills that turn creativity into real income.',
        'Some of the pieces in our Marketplace were made by students as part of this program.'
      ]
    },
    {
      id: 'crew', cat: 'Community', date: 'Oct 9, 2026', mins: 2, img: '../../IMG/about/equipo.jpg',
      title: 'Meet the REEVA crew',
      excerpt: 'Red hoodies, patchwork jeans and a lot of ideas. Say hi to the people behind the project.',
      body: [
        'REEVA is run by a team of young people from Panamá who got tired of seeing good clothes go to waste.',
        'Between classes and workshops we sort donations, photograph every piece and write the stories you read in the closet.',
        'Want to join us? Head to the About page and sign up to the designer network.'
      ]
    },
    {
      id: 'oneofone', cat: 'Style', date: 'Sep 30, 2026', mins: 3, img: '../../IMG/marketplace/look-cierres.jpg',
      title: 'Why one-of-one pieces matter',
      excerpt: 'In a world of mass production, wearing something that exists only once feels different.',
      body: [
        'Fast fashion makes thousands of copies of the same shirt. Upcycling can\'t — and that\'s the point.',
        'Because every REEVA piece starts from a different garment, no two are ever the same. When you buy one, nobody else will ever have it.',
        'It\'s a small way to dress like yourself while doing something good for the planet.'
      ]
    }
  ];
  const feature = document.getElementById('feature');
  const postsEl = document.getElementById('posts');
  const chipsEl = document.getElementById('bchips');
  let current = 'All';
  const media = p => p.img.endsWith('.png')
    ? `<span class="post__media post__media--cut" style="background:${p.tint || 'var(--papel)'}"><img src="${p.img}" alt=""></span>`
    : `<span class="post__media"><img src="${p.img}" alt=""></span>`;
  const f = POSTS[0];
  feature.dataset.post = f.id;
  feature.innerHTML = `${media(f)}
    <div class="feature__copy">
      <span class="eyebrow">${f.cat} · ${f.date} · ${f.mins} min read</span>
      <h2>${f.title}</h2>
      <p class="lead">${f.excerpt}</p>
      <span class="btn">Read the story <span class="arr">&rarr;</span></span>
    </div>`;
  const cats = ['All', ...new Set(POSTS.map(p => p.cat))];
  chipsEl.innerHTML = cats.map(c => `<button type="button" class="chip ${c === 'All' ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    current = b.dataset.c;
    chipsEl.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
    renderPosts();
  });
  function renderPosts() {
    const list = POSTS.slice(1).filter(p => current === 'All' || p.cat === current);
    postsEl.innerHTML = list.map(p => `
      <article class="post pop" data-post="${p.id}" tabindex="0">
        ${media(p)}
        <span class="eyebrow">${p.cat} · ${p.mins} min</span>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
        <span class="post__more">Read more &rarr;</span>
      </article>`).join('') || '<p class="lead">No stories in this category yet.</p>';
  }
  renderPosts();
  const reader = document.getElementById('reader');
  let openId = null;
  function openPost(id) {
    const p = POSTS.find(x => x.id === id);
    openId = id;
    document.getElementById('rMeta').textContent = `${p.cat} · ${p.date} · ${p.mins} min read`;
    document.getElementById('rTitle').textContent = p.title;
    document.getElementById('rImg').innerHTML = media(p);
    document.getElementById('rBody').innerHTML = p.body.map(t => `<p>${t}</p>`).join('');
    reader.classList.add('open');
    reader.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closePost() { reader.classList.remove('open'); document.body.style.overflow = ''; }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-post]');
    if (c) openPost(c.dataset.post);
  });
  document.addEventListener('keydown', e => {
    const c = e.target.closest && e.target.closest('[data-post]');
    if (c && e.key === 'Enter') openPost(c.dataset.post);
    if (e.key === 'Escape') closePost();
  });
  document.getElementById('rClose').addEventListener('click', closePost);
  document.getElementById('rNext').addEventListener('click', () => {
    const i = POSTS.findIndex(p => p.id === openId);
    openPost(POSTS[(i + 1) % POSTS.length].id);
  });
  reader.addEventListener('scroll', () => {
    const k = reader.scrollTop / Math.max(1, reader.scrollHeight - reader.clientHeight);
    document.getElementById('rProgress').style.width = (k * 100) + '%';
  });
  document.getElementById('nform').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('nmsg').textContent = 'You\'re subscribed — see you next drop ✦';
    e.target.reset();
  });
})();

