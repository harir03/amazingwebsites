// Hello Monday — Interactive Spring Dot Field Canvas, Rotating Type, Case Cards & Elastic Drawer
(() => {
  const ready = (fn) => (document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn));

  ready(() => {
    // 1. Fade out Intro Curtain
    const intro = document.querySelector('.Intro');
    if (intro) {
      setTimeout(() => intro.classList.add('is-hidden'), 650);
    }

    // 2. Spring-Physics Fluid Dot Canvas in #BackgroundRenderer
    const canvas = document.querySelector('#BackgroundRenderer canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (canvas && ctx) {
      const spacing = 26;
      let w = 0, h = 0, n = 0;
      let x0 = new Float32Array(0), y0 = x0, dx = x0, dy = x0, vx = x0, vy = x0;
      const pointer = { x: -999, y: -999, vx: 0, vy: 0, last: 0 };

      const rebuild = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const cols = Math.ceil(w / spacing) + 1;
        const rows = Math.ceil(h / spacing) + 1;
        n = cols * rows;
        x0 = new Float32Array(n); y0 = new Float32Array(n);
        dx = new Float32Array(n); dy = new Float32Array(n);
        vx = new Float32Array(n); vy = new Float32Array(n);
        for (let r = 0, i = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++, i++) {
            x0[i] = c * spacing;
            y0[i] = r * spacing;
          }
        }
      };
      rebuild();
      window.addEventListener('resize', rebuild);
      window.addEventListener('pointermove', (e) => {
        pointer.vx = (e.clientX - pointer.x) * 0.45;
        pointer.vy = (e.clientY - pointer.y) * 0.45;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.last = performance.now();
      }, { passive: true });

      let t = 0;
      const tick = () => {
        t += 0.016;
        if (performance.now() - pointer.last > 1400) {
          const gx = w * (0.5 + 0.28 * Math.sin(t * 0.7));
          const gy = h * (0.5 + 0.22 * Math.sin(t * 1.4));
          pointer.vx = gx - pointer.x;
          pointer.vy = gy - pointer.y;
          pointer.x = gx;
          pointer.y = gy;
        }
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(25,25,25,0.22)';
        const R2 = 120 * 120;
        for (let i = 0; i < n; i++) {
          const rx = x0[i] + dx[i] - pointer.x;
          const ry = y0[i] + dy[i] - pointer.y;
          const d2 = rx * rx + ry * ry;
          if (d2 < R2) {
            const f = (1 - Math.sqrt(d2) / 120) * 0.28;
            vx[i] += pointer.vx * f;
            vy[i] += pointer.vy * f;
          }
          vx[i] = (vx[i] - dx[i] * 0.05) * 0.88;
          vy[i] = (vy[i] - dy[i] * 0.05) * 0.88;
          dx[i] += vx[i];
          dy[i] += vy[i];
          ctx.beginPath();
          ctx.arc(x0[i] + dx[i], y0[i] + dy[i], 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    // 3. Hydrate Hero Video & Poster
    const heroVideo = document.querySelector('.HeroModule .animationContainer video');
    if (heroVideo) {
      heroVideo.poster = '/assets/images/landing/hm-hero-desktop.png';
      heroVideo.src = '/assets/video/animations/hm-hero-desktop.mp4';
      heroVideo.play().catch(() => {});
    }

    // 4. Rotating Hero Headline
    const headline = document.querySelector('.HeroModule .headlineText .headline');
    if (headline) {
      const words = ['Experiences', 'Branding', 'Products', 'Campaigns'];
      let idx = 0;
      setInterval(() => {
        idx = (idx + 1) % words.length;
        headline.classList.add('is-switching');
        setTimeout(() => {
          headline.textContent = words[idx];
          headline.classList.remove('is-switching');
        }, 280);
      }, 2500);
    }

    // 5. Hydrate Lazy Images & Case Study Cards (from data-src / data-landscape-image)
    document.querySelectorAll('img[data-src]').forEach((img) => {
      const ds = img.getAttribute('data-src');
      if (ds) img.src = ds;
    });
    document.querySelectorAll('.CaseGridModule .entry').forEach((entry) => {
      const imgUrl = entry.getAttribute('data-landscape-image') || entry.getAttribute('data-portrait-image');
      const box = entry.querySelector('.imageContainer');
      if (box && imgUrl) {
        const cleanUrl = imgUrl.startsWith('//') ? 'https:' + imgUrl : imgUrl;
        box.style.backgroundImage = `url("${cleanUrl}")`;
      }
      entry.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          entry.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    });

    // 6. Elastic Menu Drawer & Back to Top
    const menu = document.querySelector('.MainMenu');
    const burger = document.querySelector('.burgers');
    const closeBtn = document.querySelector('.closeBulge');
    const toggleMenu = (open) => {
      if (!menu) return;
      menu.classList.toggle('is-open', open);
      closeBtn?.classList.toggle('is-open', open);
      if (burger) burger.style.display = open ? 'none' : 'grid';
    };
    burger?.addEventListener('click', () => toggleMenu(true));
    closeBtn?.addEventListener('click', () => toggleMenu(false));
    menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); toggleMenu(false); }));

    document.querySelector('.Footer .innerContainer.bottom')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
