// Prefetch target pages when their thumbnails are visible to speed up nav
(function () {
  if (!('IntersectionObserver' in window)) return;

  const links = document.querySelectorAll('.card[href$=".html"]');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const href = entry.target.getAttribute('href');
        if (href) {
          const l = document.createElement('link');
          l.rel = 'prefetch';
          l.href = href;
          document.head.appendChild(l);
        }
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px' });

  links.forEach(link => io.observe(link));
})();