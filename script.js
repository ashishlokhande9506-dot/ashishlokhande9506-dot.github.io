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

// Skill bars fill when they scroll into view
const bars = document.querySelectorAll('.bar');
const barObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelector('i').style.setProperty('--w', entry.target.dataset.level + '%');
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => barObs.observe(b));

// Rotating role text (edit the list below)
const roles = ['Web Developer', 'Frontend Engineer', 'UI Designer', 'Problem Solver'];
const rotator = document.getElementById('rotator');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  setInterval(() => {
    i = (i + 1) % roles.length;
    rotator.textContent = roles[i];
  }, 2500);
}

// Contact form: opens the visitor's email app with the message filled in.
// Change the address below to your own.
const MY_EMAIL = 'you@example.com';
const form = document.getElementById('form');
const status = document.getElementById('status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const name = d.get('name').trim(), email = d.get('email').trim(), message = d.get('message').trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    status.textContent = 'Please fill in your name, a valid email and a message.';
    return;
  }
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = 'Opening your email app…';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
