/* ============================================
   EMBER & OAK RESTAURANT — JavaScript
   ============================================ */

/* --- Navbar scroll effect --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

/* --- Mobile hamburger --- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* --- Menu Tabs --- */
const tabs     = document.querySelectorAll('.tab-btn');
const menuRows = document.querySelectorAll('.menu-row');

tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.tab;

    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    menuRows.forEach(row => {
      if (row.dataset.cat === cat) {
        row.style.display = 'flex';
        row.style.animation = 'fadeInLeft .35s ease forwards';
      } else {
        row.style.display = 'none';
      }
    });
  });
});

/* --- Reservation Form --- */
const reserveForm = document.getElementById('reserveForm');
if (reserveForm) {
  // Set min date to today
  const dateInput = reserveForm.querySelector('input[type="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  reserveForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✓ Reservation Confirmed!';
    btn.style.background = '#2d9d5c';
    btn.style.borderColor = '#2d9d5c';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.disabled = false;
      this.reset();
    }, 3500);
  });
}

/* --- Scroll reveal --- */
const reveals = document.querySelectorAll(
  '.story-grid, .menu-row, .event-card, .testi-card, .amb-item, .amb-main, .exp-item, .chef-grid, .reserve-grid'
);

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .55s ease ${i * 0.06}s, transform .55s ease ${i * 0.06}s`;
  revealObs.observe(el);
});

/* --- Inject animation keyframes --- */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-16px); }
    to   { opacity: 1; transform: translateX(0); }
  }
`;
document.head.appendChild(style);

/* --- Smooth active nav link highlighting --- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
});
