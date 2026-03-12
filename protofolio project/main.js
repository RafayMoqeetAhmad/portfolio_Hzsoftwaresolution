/* ============================================================
   Rafay Moqeet Ahmad — Portfolio Scripts
   File: js/main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document
    .querySelectorAll('a, button, .project-item, .skill-card, .stat')
    .forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorRing.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorRing.classList.remove('hover');
      });
    });


  /* ── NAV SCROLL EFFECT ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });


  /* ── MOBILE NAV TOGGLE ── */
  window.toggleNav = function () {
    document.getElementById('navLinks').classList.toggle('open');
  };

  document.getElementById('navLinks').addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      document.getElementById('navLinks').classList.remove('open');
    }
  });


  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.skill-card').forEach(el => revealObserver.observe(el));


  /* ── ACTIVE NAV LINK ── */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    navAnchors.forEach(a => {
      a.style.color =
        a.getAttribute('href') === `#${current}` ? 'var(--blue)' : '';
    });
  });


  /* ── HERO PARALLAX ── */
  const heroGrid = document.querySelector('.hero-grid-bg');
  document.addEventListener('mousemove', e => {
    if (!heroGrid) return;
    const x = (e.clientX / window.innerWidth  - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    heroGrid.style.transform = `translate(${x}px, ${y}px)`;
  });


  /* ── CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit span');
      btn.textContent = 'Sent ✓';
      contactForm.reset();
      setTimeout(() => (btn.textContent = 'Send Message →'), 3000);
    });
  }

}); // end DOMContentLoaded
