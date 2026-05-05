const allImages = [
  'images/florDeLoto.png','images/tulipan.png','images/cactus.png',
  'images/cat.png','images/niceCat.png','images/setCats.png',
  'images/Cleo.png','images/Shine.png','images/Tea.png',
  'images/hearty.png','images/lovely.png','images/relax.png'
];
function shuffle(arr){ return arr.sort(() => Math.random() - .5) }
const picked = shuffle([...allImages]).slice(0, 3);
document.querySelector('.hc-main').src   = picked[0];
document.querySelector('.hc-top').src    = picked[1];
document.querySelector('.hc-bottom').src = picked[2];

const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), {passive:true});

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => { hamburger.classList.toggle('open'); mobileMenu.classList.toggle('open'); });
document.querySelectorAll('.m-link, .mobile-menu a').forEach(a => a.addEventListener('click', () => { hamburger.classList.remove('open'); mobileMenu.classList.remove('open'); }));

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

document.querySelectorAll('.f-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('#productsGrid .prod-card').forEach(item => {
      const show = f === 'all' || item.dataset.cat === f;
      item.style.opacity       = show ? '1'    : '0.12';
      item.style.transform     = show ? '' : 'scale(.97)';
      item.style.pointerEvents = show ? 'auto' : 'none';
    });
    document.querySelectorAll('#productsGrid .upload-slot').forEach(s => { s.style.opacity = '1'; });
  });
});
