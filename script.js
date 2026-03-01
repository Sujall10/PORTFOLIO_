/* =========================================
   SUJAL RAJPUT — script.js v2
   ========================================= */

'use strict';

/* ─── PAGE ENTER ─────────────────────────── */
document.body.classList.add('pg-enter');

/* ─── THEME ──────────────────────────────── */
const THEME = 'sr-theme';
const toggle = document.querySelector('.theme-toggle');

function setTheme(t) {
  document.body.classList.toggle('light', t === 'light');
  localStorage.setItem(THEME, t);
}

const saved = localStorage.getItem(THEME) || 'dark';
setTheme(saved);

if (toggle) {
  toggle.addEventListener('click', () => {
    setTheme(document.body.classList.contains('light') ? 'dark' : 'light');
  });
}

/* ─── CURSOR ─────────────────────────────── */
const isTouchDevice = !window.matchMedia('(hover: hover)').matches;

if (!isTouchDevice) {
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cur-dot';
  ring.className = 'cur-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = 0, my = 0, rx = 0, ry = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    raf = requestAnimationFrame(animRing);
  }
  animRing();

  const hovers = document.querySelectorAll('a, button, [data-hover]');
  hovers.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('c-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('c-hover'));
  });

  document.addEventListener('mouseleave', () => cancelAnimationFrame(raf));
  document.addEventListener('mouseenter', () => { raf = requestAnimationFrame(animRing); });
}

/* ─── NAVIGATION ─────────────────────────── */
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* Active link */
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

/* Mobile menu */
const burger   = document.querySelector('.nav__burger');
const mPanel   = document.querySelector('.nav__mobile-panel');

if (burger && mPanel) {
  burger.addEventListener('click', () => {
    const open = mPanel.classList.toggle('open');
    document.body.style.overflow = open ? 'hidden' : '';
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  mPanel.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mPanel.classList.remove('open');
      document.body.style.overflow = '';
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* ─── SCROLL REVEAL ──────────────────────── */
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -56px 0px' });

document.querySelectorAll('[data-v], [data-vstag]').forEach(el => ro.observe(el));

/* Skill bars trigger */
const sro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      sro.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-cols, .sc-list').forEach(el => sro.observe(el));

/* ─── HERO LOAD SEQUENCE ─────────────────── */
function heroReveal() {
  const items = [
    { el: '.hero__eyebrow',    delay: 80  },
    { el: '.hero__headline',   delay: 160 },
    { el: '.hero__disciplines',delay: 280 },
    { el: '.hero__actions',    delay: 360 },
  ];
  items.forEach(({ el, delay }) => {
    const node = document.querySelector(el);
    if (!node) return;
    node.style.opacity = '0';
    node.style.transform = 'translateY(20px)';
    setTimeout(() => {
      node.style.transition = 'opacity .85s cubic-bezier(0.16,1,0.3,1), transform .85s cubic-bezier(0.16,1,0.3,1)';
      node.style.opacity = '1';
      node.style.transform = 'none';
    }, delay);
  });
}

if (document.querySelector('.hero')) heroReveal();

/* ─── CONTACT FORM ───────────────────────── */
const form = document.getElementById('cform');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      form.reset();
      const ok = document.getElementById('form-ok');
      if (ok) {
        ok.style.display = 'block';
        setTimeout(() => { ok.style.display = 'none'; }, 5000);
      }
    }, 1400);
  });
}

/* ─── PAGE TRANSITIONS ───────────────────── */
document.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
  a.addEventListener('click', e => {
    e.preventDefault();
    document.body.style.transition = 'opacity .28s ease';
    document.body.style.opacity = '0';
    setTimeout(() => { window.location.href = href; }, 280);
  });
});

/* ─── MARQUEE DUPLICATE ──────────────────── */
document.querySelectorAll('.marquee-inner').forEach(el => {
  const clone = el.cloneNode(true);
  el.parentNode.appendChild(clone);
});



/* =========================================
   HERO STATS COUNTER
========================================= */

function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K+';
  }
  return num + '+';
}

function animateCounter(el, target) {
  let current = 0;
  const duration = 1200;
  const increment = target / (duration / 16);

  function update() {
    current += increment;
    if (current < target) {
      el.textContent = formatNumber(Math.floor(current));
      requestAnimationFrame(update);
    } else {
      el.textContent = formatNumber(target);
    }
  }

  update();
}

function initStatsObserver() {
  const statsSection = document.querySelector('[data-stats]');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = statsSection.querySelectorAll('[data-count]');
        counters.forEach(counter => {
          const target = parseInt(counter.dataset.count);
          animateCounter(counter, target);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(statsSection);
}

document.addEventListener('DOMContentLoaded', initStatsObserver);