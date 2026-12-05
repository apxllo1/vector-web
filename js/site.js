(() => {
  // Decorative live-decoding texture; it never reads or executes page content.
  const decodeCanvas = document.getElementById('hero-decode');
  if (decodeCanvas) {
    const ctx = decodeCanvas.getContext('2d', { alpha: true });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, columns = [], frame = 0, raf = 0;
    const glyphs = '0123456789abcdef:;{}[]()<>/\\\\=+-_*';
    const resize = () => {
      const rect = decodeCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      decodeCanvas.width = Math.round(width * dpr);
      decodeCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.ceil(width / 13);
      columns = Array.from({ length: count }, (_, i) => ({
        x: i * 13 + 3, y: Math.random() * height,
        speed: .12 + Math.random() * .42, length: 5 + Math.floor(Math.random() * 15),
        seed: Math.random() * 1000
      }));
      draw(true);
    };
    const draw = (still = false) => {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.font = '10px "DM Mono", ui-monospace, monospace';
      ctx.textBaseline = 'top';
      columns.forEach((col, index) => {
        const head = (Math.floor(frame / 5 + col.seed) % 16).toString(16);
        for (let n = 0; n < col.length; n++) {
          const y = ((col.y - n * 13) % (height + col.length * 13) + height + col.length * 13) % (height + col.length * 13);
          const fade = Math.max(0, 1 - n / col.length);
          const alpha = (n === 0 ? .42 : .08 + fade * .13) * (0.7 + .3 * Math.sin(frame * .025 + index));
          ctx.fillStyle = 'rgba(76, 48, 59,' + alpha.toFixed(3) + ')';
          const char = n === 0 ? head : glyphs[Math.floor((col.seed + frame * .03 + n * 7) % glyphs.length)];
          ctx.fillText(char, col.x, y);
        }
        if (!still) {
          col.y += col.speed;
          if (col.y - col.length * 13 > height) {
            col.y = -Math.random() * height * .35;
            col.seed = Math.random() * 1000;
          }
        }
      });
      if (!still) frame++;
    };
    const tick = () => {
      draw();
      raf = window.requestAnimationFrame(tick);
    };
    const start = () => {
      window.cancelAnimationFrame(raf);
      if (reduced.matches) draw(true);
      else raf = window.requestAnimationFrame(tick);
    };
    if (ctx) {
      const observer = new ResizeObserver(resize);
      observer.observe(decodeCanvas);
      resize();
      start();
      reduced.addEventListener?.('change', start);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) window.cancelAnimationFrame(raf);
        else start();
      });
    }
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') menu.open = false; });
    document.addEventListener('click', event => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
  }

  const copyButton = document.getElementById('copy-link');
  const toast = document.getElementById('toast');
  let toastTimer;
  if (copyButton && toast) {
    copyButton.addEventListener('click', async () => {
      const url = window.location.href.split('#')[0];
      try {
        await navigator.clipboard.writeText(url);
        toast.textContent = 'Store link copied';
      } catch {
        toast.textContent = url;
      }
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
    });
  }

  const revealItems = document.querySelectorAll('.catalog-panel, .department, .standard-item, .faq-item');
  revealItems.forEach(item => item.classList.add('js-reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();