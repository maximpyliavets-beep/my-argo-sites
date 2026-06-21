/* ==========================================
   print.argo — JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- STICKY HEADER ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ---------- MOBILE BURGER ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('nav--open');
    burger.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close menu on nav link click
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      burger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });


  /* ---------- SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ---------- FADE-IN OBSERVER ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings
          const siblings = [...entry.target.parentElement.querySelectorAll('.fade-in')]
            .filter(el => !el.classList.contains('visible'));
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  fadeEls.forEach(el => observer.observe(el));


  /* ---------- GALLERY TABS ---------- */
  const tabs = document.querySelectorAll('.gallery__tab');
  const panels = document.querySelectorAll('.gallery__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('gallery__tab--active'));
      panels.forEach(p => p.classList.remove('gallery__panel--active'));

      tab.classList.add('gallery__tab--active');
      const target = document.getElementById('tab-' + tab.dataset.tab);
      if (target) {
        target.classList.add('gallery__panel--active');
        // Re-trigger fade-ins inside the newly active panel
        target.querySelectorAll('.fade-in').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => observer.observe(el), 10);
        });
      }
    });
  });


  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox] .gallery__thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Clone the SVG and show it enlarged
      const svg = thumb.querySelector('svg');
      if (!svg) return;
      lightboxContent.innerHTML = '';
      const clone = svg.cloneNode(true);
      clone.style.width = '100%';
      clone.style.height = 'auto';
      clone.style.maxHeight = '80vh';
      lightboxContent.appendChild(clone);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });


  /* ---------- HERO PARALLAX (subtle) ---------- */
  const shapes = document.querySelectorAll('.hero__shape');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    shapes.forEach((s, i) => {
      const speed = (i + 1) * 0.05;
      s.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });


  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const activateNav = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - header.offsetHeight - 60;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--green)' : '';
    });
  };

  window.addEventListener('scroll', activateNav, { passive: true });

});
