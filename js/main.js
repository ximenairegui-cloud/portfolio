// ── Custom Cursor (desktop only) ──
if (window.matchMedia('(pointer: fine)').matches) {
  const c = document.getElementById('cursor');
  const cr = document.getElementById('cursorRing');

  document.addEventListener('mousemove', (e) => {
    c.style.left = e.clientX + 'px';
    c.style.top = e.clientY + 'px';
    setTimeout(() => {
      cr.style.left = e.clientX + 'px';
      cr.style.top = e.clientY + 'px';
    }, 60);
  });

  document.querySelectorAll('a, button, .project-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      c.style.width = '20px';
      c.style.height = '20px';
      cr.style.width = '56px';
      cr.style.height = '56px';
    });
    el.addEventListener('mouseleave', () => {
      c.style.width = '10px';
      c.style.height = '10px';
      cr.style.width = '36px';
      cr.style.height = '36px';
    });
  });
}

// ── Nav scroll effect ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 60);
});

// ── Mobile nav toggle ──
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
    });
  });
}

// ── Scroll reveal ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ── Generic Modal System ──
const swiperInstances = {};

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  // Init Swiper on first open (one per modal)
  if (!swiperInstances[modalId]) {
    const swiperEl = modal.querySelector('.case-swiper');
    if (swiperEl) {
      swiperInstances[modalId] = new Swiper(swiperEl, {
        loop: true,
        speed: 500,
        autoplay: false,
        keyboard: { enabled: true },
        pagination: { el: swiperEl.querySelector('.swiper-pagination'), clickable: true },
        navigation: {
          nextEl: swiperEl.querySelector('.swiper-button-next'),
          prevEl: swiperEl.querySelector('.swiper-button-prev'),
        },
      });
    }
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

// ── Lightbox ──
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  if (!lb || !img) return;
  img.src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.getElementById('lightbox-img').src = '';
  // Keep overflow hidden if a modal is still open
  const anyModalOpen = document.querySelector('.modal-overlay[style*="display: block"]');
  if (!anyModalOpen) {
    document.body.style.overflow = '';
  }
}

// ── Init after DOM ready ──
document.addEventListener('DOMContentLoaded', () => {
  // Project cards → open their modal
  document.querySelectorAll('.project-card[data-modal]').forEach((card) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => openModal(card.dataset.modal));
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  // Swiper image click → lightbox
  document.querySelectorAll('.case-swiper img').forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(img.src);
    });
  });

  // Lightbox close
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('lightbox-close')) {
        closeLightbox();
      }
    });
  }

  // Keyboard: Escape (lightbox first, then modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const lbEl = document.getElementById('lightbox');
      if (lbEl && lbEl.classList.contains('open')) {
        closeLightbox();
        return;
      }
      const openModal = document.querySelector('.modal-overlay[style*="display: block"]');
      if (openModal) closeModal(openModal.id);
    }
  });
});
