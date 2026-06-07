/* ═══════════════════════════════════════════
   TRIPGENIUS — app.js
   Navigation, Toast, Modal, Shared Utils
═══════════════════════════════════════════ */

// ── NAVIGATION ─────────────────────────────
const PAGES = {
  'index.html':    'Home',
  'search.html':   'Explore',
  'itinerary.html':'Itinerary',
  'hotels.html':   'Hotels',
  'flights.html':  'Flights',
  'dayplan.html':  'Day Plan',
  'packing.html':  'Packing',
};

function goTo(page) {
  // Smooth fade out then navigate
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .2s ease';
  setTimeout(() => { window.location.href = page; }, 200);
}

// Fade in on load
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .35s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  });

  // Mark active nav link
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === current) a.classList.add('active');
  });

  // Sticky nav shadow
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    });
  }
});

// ── TOAST ──────────────────────────────────
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ── MODAL ──────────────────────────────────
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}
// Close on overlay click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});
// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
});

// ── FILTER CHIPS ───────────────────────────
document.addEventListener('click', e => {
  if (e.target.classList.contains('chip')) {
    const group = e.target.closest('[data-chip-group]');
    if (group) {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
      e.target.classList.add('on');
    }
  }
});

// ── BUDGET TABS ────────────────────────────
document.addEventListener('click', e => {
  if (e.target.closest('.bgt-btn')) {
    const btn = e.target.closest('.bgt-btn');
    const group = btn.closest('.budget-tabs');
    if (group) {
      group.querySelectorAll('.bgt-btn').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
    }
  }
});

// ── UNSPLASH IMAGE LAZY LOAD ────────────────
function loadUnsplashImages() {
  document.querySelectorAll('[data-unsplash]').forEach(img => {
    const query = img.dataset.unsplash;
    const w = img.dataset.w || 800;
    const h = img.dataset.h || 500;
    // Use picsum with seed based on query for consistent images
    const seed = [...query].reduce((a,c) => a + c.charCodeAt(0), 0);
    img.src = `https://picsum.photos/seed/${seed}/${w}/${h}`;
    img.alt = query;
    img.loading = 'lazy';
  });
}

// ── INTERSECTION OBSERVER (scroll reveal) ──
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.style.opacity = '1';
        el.target.style.transform = 'translateY(0)';
        io.unobserve(el.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    io.observe(el);
  });
}

// ── CURRENCY DATA ───────────────────────────
const RATES = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  JPY: 1.78,
  IDR: 190.5,
  AED: 0.044,
  SGD: 0.016,
};

function convertCurrency(amount, from, to) {
  const inINR = amount / RATES[from];
  return (inINR * RATES[to]).toFixed(2);
}

// ── WEATHER MOCK DATA ───────────────────────
const WEATHER = {
  bali:      { temp: 28, desc: 'Sunny & Humid',    icon: '☀️', humidity: 75, wind: 12, rain: 20 },
  paris:     { temp: 18, desc: 'Partly Cloudy',    icon: '⛅', humidity: 60, wind: 18, rain: 35 },
  tokyo:     { temp: 22, desc: 'Clear Skies',      icon: '🌤️', humidity: 55, wind: 8,  rain: 15 },
  dubai:     { temp: 38, desc: 'Hot & Sunny',      icon: '☀️', humidity: 40, wind: 10, rain: 2  },
  singapore: { temp: 30, desc: 'Tropical Showers', icon: '🌦️', humidity: 85, wind: 14, rain: 60 },
  istanbul:  { temp: 20, desc: 'Mild & Breezy',    icon: '🌬️', humidity: 65, wind: 22, rain: 25 },
};

window.addEventListener('DOMContentLoaded', () => {
  loadUnsplashImages();
  initScrollReveal();
});
