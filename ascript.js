// Mobile menu
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
function setMenu(open) {
  sidebar.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight current section in the menu
const links = [...document.querySelectorAll('.nav a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => s && spy.observe(s));

// Show floating WhatsApp button only after scrolling past the banner (#home)
const whatsappFloat = document.getElementById('whatsappFloat');
const heroSection = document.getElementById('home');
if (whatsappFloat && heroSection) {
  const toggleWhatsApp = () => {
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    whatsappFloat.classList.toggle('visible', heroBottom <= window.innerHeight * 0.25);
  };
  window.addEventListener('scroll', toggleWhatsApp, { passive: true });
  window.addEventListener('resize', toggleWhatsApp, { passive: true });
  toggleWhatsApp();
}

// Rotating role text
const roles = ['Web Developer', 'WordPress Developer', 'Problem Solver'];
const rotator = document.getElementById('rotator');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  setInterval(() => {
    i = (i + 1) % roles.length;
    rotator.textContent = roles[i];
  }, 2500);
}

// Mobile Projects Carousel
const track = document.getElementById('projectsTrack');
const prevBtn = document.getElementById('prevProject');
const nextBtn = document.getElementById('nextProject');
const dotsWrap = document.getElementById('projectDots');

if (track && prevBtn && nextBtn && dotsWrap) {
  const cards = [...track.children];
  const dots = cards.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to project ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dotsWrap.appendChild(dot);
    return dot;
  });

  let activeIndex = 0;

  function updateDots(index) {
    activeIndex = index;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === index));
  }

  function goToSlide(index) {
    const wrapped = (index + cards.length) % cards.length;
    const targetCard = cards[wrapped];
    track.scrollTo({
      left: targetCard.offsetLeft - track.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
    updateDots(wrapped);
  }

  prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));

  let scrollTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const currentLeft = track.scrollLeft + track.offsetLeft;
      let closestIdx = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const dist = Math.abs(card.offsetLeft - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      updateDots(closestIdx);
    }, 60);
  }, { passive: true });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Click the profile photo to view it larger
const avatarBtn = document.getElementById('avatarBtn');
const lightbox = document.getElementById('lightbox');
const lbClose = document.getElementById('lbClose');
function openLightbox() {
  setMenu(false);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add('show'));
  document.body.style.overflow = 'hidden';
  lbClose.focus();
}
function closeLightbox() {
  lightbox.classList.remove('show');
  document.body.style.overflow = '';
  setTimeout(() => { lightbox.hidden = true; }, 250);
  avatarBtn.focus();
}
avatarBtn.addEventListener('click', openLightbox);
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
