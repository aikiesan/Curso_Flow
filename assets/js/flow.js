/* ============================================================
   FLOW — Shared JavaScript
   ============================================================ */

// ── 1. NAV: Mobile hamburger toggle ──────────────────────────
(function () {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.textContent = isOpen ? '✕' : '☰';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-nav') && !e.target.closest('.nav-mobile')) {
      mobileNav.classList.remove('open');
      hamburger.textContent = '☰';
    }
  });
})();

// ── 2. NAV: Mark active page link ────────────────────────────
(function () {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.dataset.page === page) a.classList.add('active');
  });
})();

// ── 3. SCROLL REVEAL: IntersectionObserver ───────────────────
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.card, .pdf-card, .timeline-node, .stat-item').forEach(el => {
    observer.observe(el);
  });
})();

// ── 4. IMAGE LIGHTBOX ─────────────────────────────────────────
(function () {
  function openLightbox(src, alt) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    overlay.appendChild(img);

    const close = () => overlay.remove();
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); }
    });

    document.body.appendChild(overlay);
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.lightbox-trigger');
    if (!trigger) return;
    const img = trigger.querySelector('img') || trigger;
    openLightbox(img.src || trigger.dataset.src, img.alt);
  });
})();

// ── 5. LAZY PDF EMBED ─────────────────────────────────────────
(function () {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pdf-embed]');
    if (!btn) return;

    const src = btn.dataset.pdfEmbed;
    const wrap = btn.closest('.pdf-card');
    if (!wrap) return;

    // Replace button with inline iframe
    const embedDiv = document.createElement('div');
    embedDiv.className = 'pdf-embed-wrap';
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = 'Visualizador PDF';
    embedDiv.appendChild(iframe);

    // Insert after pdf-card, or replace btn with iframe below card
    btn.replaceWith(document.createTextNode(''));
    wrap.after(embedDiv);
  });
})();
