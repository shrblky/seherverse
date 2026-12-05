const CATEGORIES = ['Staj', 'Farmakoloji', 'Dermokozmetik', 'İlaç Bilgisi', 'Hasta Danışmanlığı', 'Günlük'];
const DEFAULT_PROFILE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 900">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffd8eb"/>
      <stop offset="55%" stop-color="#eadcff"/>
      <stop offset="100%" stop-color="#d7e7ff"/>
    </linearGradient>
  </defs>
  <rect width="800" height="900" rx="48" fill="url(#g)"/>
  <circle cx="400" cy="310" r="138" fill="#fff" opacity=".9"/>
  <rect x="205" y="490" width="390" height="230" rx="115" fill="#fff" opacity=".9"/>
  <circle cx="330" cy="280" r="18" fill="#b495dd"/><circle cx="470" cy="280" r="18" fill="#b495dd"/>
  <path d="M352 355c28 26 68 26 96 0" fill="none" stroke="#b495dd" stroke-width="16" stroke-linecap="round"/>
  <text x="400" y="120" text-anchor="middle" font-family="Verdana" font-size="42" fill="#ffffff">Seherverse</text>
  <text x="400" y="820" text-anchor="middle" font-family="Verdana" font-size="34" fill="#8d73be">pharmacist diary</text>
</svg>
`)}`;

const DEFAULT_COVER_SVGS = {
  blog: `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 650">
    <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffdcec"/><stop offset="100%" stop-color="#dde7ff"/></linearGradient></defs>
    <rect width="800" height="650" rx="38" fill="url(#a)"/>
    <rect x="90" y="90" width="620" height="470" rx="32" fill="#fff" opacity=".92"/>
    <rect x="140" y="150" width="250" height="220" rx="24" fill="#f7e6ff"/>
    <rect x="425" y="170" width="170" height="34" rx="17" fill="#ffd5eb"/>
    <rect x="425" y="230" width="220" height="22" rx="11" fill="#e7ddff"/>
    <rect x="425" y="270" width="190" height="22" rx="11" fill="#e7ddff"/>
    <rect x="425" y="310" width="140" height="22" rx="11" fill="#e7ddff"/>
    <circle cx="270" cy="470" r="54" fill="#fff0aa"/><path d="M255 470h30M270 455v30" stroke="#ba8fe6" stroke-width="10" stroke-linecap="round"/>
    <path d="M225 260c0-48 40-88 88-88s88 40 88 88" fill="none" stroke="#bf99ff" stroke-width="16" opacity=".85"/>
    <text x="400" y="605" text-anchor="middle" font-family="Verdana" font-size="36" fill="#9978c9">general blog</text>
  </svg>
  `)}`,
  case: `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 650">
    <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5efff"/><stop offset="100%" stop-color="#ffe1ef"/></linearGradient></defs>
    <rect width="800" height="650" rx="38" fill="url(#a)"/>
    <rect x="95" y="95" width="610" height="460" rx="34" fill="#fff" opacity=".94"/>
    <rect x="140" y="155" width="220" height="300" rx="24" fill="#eef4ff"/>
    <rect x="185" y="215" width="130" height="180" rx="16" fill="#fff"/>
    <path d="M250 235v140" stroke="#b5c9ff" stroke-width="12" stroke-linecap="round"/>
    <path d="M215 305h70" stroke="#ff9fc5" stroke-width="12" stroke-linecap="round"/>
    <rect x="405" y="175" width="220" height="26" rx="13" fill="#ffd3e7"/>
    <rect x="405" y="225" width="180" height="20" rx="10" fill="#e5ddff"/>
    <rect x="405" y="263" width="205" height="20" rx="10" fill="#e5ddff"/>
    <rect x="405" y="301" width="145" height="20" rx="10" fill="#e5ddff"/>
    <rect x="405" y="368" width="190" height="100" rx="20" fill="#f9f6ff" stroke="#d8ccef"/>
    <text x="500" y="426" text-anchor="middle" font-family="Verdana" font-size="32" fill="#9c7dd0">case note</text>
    <text x="400" y="606" text-anchor="middle" font-family="Verdana" font-size="36" fill="#9978c9">pharmacy cases</text>
  </svg>
  `)}`
};


const $ = (s, root=document)=>root.querySelector(s);
const $$ = (s, root=document)=>[...root.querySelectorAll(s)];
const state = window.SEHER_CONTENT || {profile:{name:'Seher',role:'Eczacı',intro:'',bio:'',photo:'',contactMail:'',contactInstagram:''},posts:[]};
let activeBlogFilter='Tümü';
function formatDate(iso) {
  return new Intl.DateTimeFormat('tr-TR', { day:'numeric', month:'short', year:'numeric' }).format(new Date(iso));
}
function readingMinutes(text) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 190));
}
function seriesLabel(series) {
  return series === 'case' ? 'vaka serisi' : 'genel blog';
}

function setImg(id, src) {
  $(id).src = src || DEFAULT_PROFILE_SVG;
}

function render() {
  renderProfile();
  renderHeroKeywords();
  renderKeywordCloud();
  renderBlogFilters();
  renderPosts();
}
function renderProfile() {
  const p = state.profile;
  $('#heroIntro').textContent = p.intro;
  $('#aboutName').textContent = p.name;
  $('#aboutRole').textContent = p.role;
  $('#aboutBio').textContent = p.bio;
  $('#profileRoleSmall').textContent = p.role;
  $('#contactMail').textContent = p.contactMail || 'belirtilmedi';
  $('#contactInstagram').textContent = p.contactInstagram || 'belirtilmedi';
  $('#footerName').textContent = p.name;
  setImg('#profilePhotoHero', p.photo || DEFAULT_PROFILE_SVG);
  setImg('#aboutPhoto', p.photo || DEFAULT_PROFILE_SVG);
}
function renderHeroKeywords() {
  const items = ['OTC notları', 'staj günü', 'ilaç etkileşimleri', 'dermokozmetik', 'hasta danışmanlığı', 'rx diary'];
  $('#heroPills').innerHTML = items.map(x => `<span>${x}</span>`).join('');
}
function renderKeywordCloud() {
  const keywords = ['farmakoloji', 'reçete', 'yan etki', 'kontrendikasyon', 'dermokozmetik', 'staj notu', 'eczane düzeni', 'etik', 'hasta iletişimi', 'güneş koruyucu', 'ilaç etkileşimi', 'danışmanlık', 'OTC', 'soğuk zincir', 'semptom dinleme'];
  $('#keywordCloud').innerHTML = keywords.map(k => `<span>${k}</span>`).join('');
}
function renderBlogFilters() {
  const filters = ['Tümü', ...CATEGORIES];
  $('#blogFilters').innerHTML = filters.map(item => `<button class="${item === activeBlogFilter ? 'active' : ''}" data-filter="${item}">${item}</button>`).join('');
  $$('#blogFilters button').forEach(btn => btn.addEventListener('click', () => {
    activeBlogFilter = btn.dataset.filter;
    renderBlogFilters();
    renderPosts();
  }));
}
function getPublishedPosts(series) {
  return state.posts
    .filter(p => p.status === 'published' && p.series === series)
    .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
}
function renderPosts() {
  let blogPosts = getPublishedPosts('blog');
  if (activeBlogFilter !== 'Tümü') blogPosts = blogPosts.filter(p => p.category === activeBlogFilter);
  const casePosts = getPublishedPosts('case');

  renderPostGrid('#blogPostGrid', blogPosts, 'blog');
  renderPostGrid('#casePostGrid', casePosts, 'case');
  $('#blogEmpty').hidden = blogPosts.length > 0;
  $('#caseEmpty').hidden = casePosts.length > 0;
}
function renderPostGrid(target, posts, series) {
  const root = $(target);
  root.innerHTML = posts.map(post => `
    <article class="post-card">
      <div class="post-cover">
        <img src="${escapeHtml(post.cover || DEFAULT_COVER_SVGS[series])}" alt="${escapeHtml(post.title)} kapağı" />
        <span class="series-badge">${seriesLabel(post.series)}</span>
        <span class="category-badge">${escapeHtml(post.category)}</span>
      </div>
      <div class="post-content">
        <div class="post-meta">${formatDate(post.createdAt)} • ${readingMinutes(post.body)} dk</div>
        <h4>${escapeHtml(post.title)}</h4>
        <p>${escapeHtml(post.excerpt)}</p>
        <div class="post-actions">
          <button class="read-btn" data-open-post="${escapeHtml(post.id)}">yazıyı oku →</button>
          <span class="ghost-link">${post.gallery.length} görsel</span>
        </div>
      </div>
    </article>
  `).join('');
}
function escapeHtml(text) {
  return String(text)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#039;');
}

function openPost(id) {
  const post = state.posts.find(p => p.id === id && p.status === 'published');
  if (!post) return;
  $('#dialogSeriesLabel').textContent = seriesLabel(post.series);
  $('#dialogTitle').textContent = post.title;
  $('#dialogContent').innerHTML = `
    <img src="${escapeHtml(post.cover || DEFAULT_COVER_SVGS[post.series])}" alt="${escapeHtml(post.title)}" />
    <div class="dialog-meta">
      <span>${seriesLabel(post.series)}</span>
      <span>${escapeHtml(post.category)}</span>
      <span>${formatDate(post.createdAt)}</span>
      <span>${readingMinutes(post.body)} dk okuma</span>
    </div>
    <p class="dialog-text">${escapeHtml(post.body)}</p>
    ${post.gallery.length ? `<div class="dialog-gallery">${post.gallery.map(src => `<img src="${escapeHtml(src)}" alt="Yazı görseli" />`).join('')}</div>` : ''}
  `;
  $('#postDialog').showModal();
}
function closeDialog(id) {
  $(`#${id}`).close();
}


$('#menuToggle').addEventListener('click',()=>$('#navLinks').classList.toggle('open'));
$$('[data-target]').forEach(btn=>btn.addEventListener('click',()=>{$(btn.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'});$('#navLinks').classList.remove('open');}));
document.addEventListener('click',e=>{const id=e.target.closest('[data-open-post]')?.dataset.openPost;if(id)openPost(id);});
$$('.close-dialog').forEach(btn=>btn.addEventListener('click',()=>closeDialog(btn.dataset.close)));
const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:.15});
$$('.reveal').forEach(e=>observer.observe(e));
render();
