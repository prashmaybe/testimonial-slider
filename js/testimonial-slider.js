/**
 * Boodoo Testimonial Slider — Responsive carousel grouping.
 * Shows 1 tile on mobile (<768px), 2 on tablet (<992px), and 3 on desktop (>=992px),
 * cycling cleanly with prev/next buttons.
 */

function getPerSlide() {
  const w = window.innerWidth;
  if (w < 768) return 1;
  if (w < 992) return 2;
  return 3;
}

function initTestimonialCarousels(root = document) {
  root.querySelectorAll('.carousel').forEach((carousel) => {
    const inner = carousel.querySelector('.carousel-inner');
    if (!inner) return;

    const allCols = Array.from(inner.querySelectorAll('.carousel-item .row > div'));
    if (!allCols.length) return;

    let currentPerSlide = 0;
    let activeIndex = 0;
    let items = [];

    const show = (nextIndex) => {
      if (!items.length) return;
      activeIndex = (nextIndex + items.length) % items.length;
      items.forEach((item, i) => item.classList.toggle('active', i === activeIndex));
    };

    const rebuild = () => {
      const perSlide = getPerSlide();
      if (perSlide === currentPerSlide) return;
      currentPerSlide = perSlide;

      const colClass = perSlide === 1 ? 'col-12' : perSlide === 2 ? 'col-6' : 'col-4';
      inner.innerHTML = '';
      items = [];

      for (let i = 0; i < allCols.length; i += perSlide) {
        const slide = document.createElement('div');
        slide.className = 'carousel-item';
        const row = document.createElement('div');
        row.className = 'row g-1';

        allCols.slice(i, i + perSlide).forEach((col) => {
          col.className = colClass;
          row.appendChild(col);
        });

        slide.appendChild(row);
        inner.appendChild(slide);
        items.push(slide);
      }

      show(Math.min(activeIndex, items.length - 1));
    };

    carousel.querySelectorAll('[data-boodoo-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = btn.getAttribute('data-boodoo-slide');
        show(dir === 'prev' ? activeIndex - 1 : activeIndex + 1);
      });
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(rebuild, 120);
    });

    rebuild();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initTestimonialCarousels());
  } else {
    initTestimonialCarousels();
  }
}
