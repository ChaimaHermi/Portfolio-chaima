/* Portfolio Chaima Hermi — interactions */
(function () {
  const root = document.documentElement;

  /* ---------- Langue FR / EN ---------- */
  const phrases = {
    fr: "De l'idée à la production : je transforme vos idées en solutions intelligentes, prêtes à l'emploi.",
    en: "From idea to production: I turn ideas into intelligent, ready-to-use solutions."
  };
  let typingTimer = null;

  function typeText(text) {
    const el = document.getElementById('typed');
    if (!el) return;
    clearTimeout(typingTimer);
    el.textContent = '';
    let i = 0;
    (function step() {
      el.textContent = text.slice(0, i++);
      if (i <= text.length) typingTimer = setTimeout(step, 32);
    })();
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('active', b.dataset.set === lang));
    try { localStorage.setItem('ch-lang', lang); } catch (e) {}
    typeText(phrases[lang]);
  }

  let start = 'fr';
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'fr') start = q;
  else {
    try { const s = localStorage.getItem('ch-lang'); if (s === 'en' || s === 'fr') start = s; } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  setLang(start);

  /* ---------- Navigation ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', document.body.classList.contains('inner') || window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const links = document.getElementById('links');
  document.getElementById('burger').addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* ---------- Apparition au scroll + compteurs ---------- */
  const countUp = el => {
    const target = +el.dataset.count, t0 = performance.now(), dur = 1400;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* ---------- Pipeline Brand AI (les agents s'allument un par un) ---------- */
  const pipe = document.getElementById('pipe');
  if (pipe) {
    const parts = [...pipe.children];
    let k = 0;
    setInterval(() => {
      if (k === 0) parts.forEach(p => p.classList.remove('lit'));
      if (parts[k]) parts[k].classList.add('lit');
      k = (k + 1) % (parts.length + 3);
    }, 550);
  }

  /* ---------- Frise du parcours : boutons et flèches ---------- */
  const track = document.getElementById('jTrack');
  if (track) {
    const step = d => track.scrollBy({ left: d * (track.querySelector('.j-item').offsetWidth + 16), behavior: 'smooth' });
    const prev = document.getElementById('jPrev'), next = document.getElementById('jNext');
    if (prev) prev.addEventListener('click', () => step(-1));
    if (next) next.addEventListener('click', () => step(1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  /* ---------- Publication LinkedIn affichée à la demande ---------- */
  document.querySelectorAll('.pr-embed-btn').forEach(btn => btn.addEventListener('click', () => {
    const box = btn.nextElementSibling;
    if (box.firstChild) { box.innerHTML = ''; return; }
    const f = document.createElement('iframe');
    f.src = btn.dataset.embed; f.title = 'LinkedIn'; f.loading = 'lazy'; f.allowFullscreen = true;
    box.appendChild(f);
  }));

  /* ---------- Filtres des projets académiques ---------- */
  document.querySelectorAll('.flt').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.flt').forEach(b => b.classList.toggle('on', b === btn));
    const f = btn.dataset.f;
    document.querySelectorAll('.pj').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f));
  }));

  /* ---------- Cartes du bootcamp : toucher pour retourner ---------- */
  document.querySelectorAll('.flip').forEach(f => f.addEventListener('click', () => f.classList.toggle('on')));

  /* ---------- Visionneuse d'images ---------- */
  const lb = document.getElementById('lb');
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('.zoom').forEach(el => el.addEventListener('click', () => {
    lbImg.src = el.dataset.src;
    lb.classList.add('open');
  }));
  lb.addEventListener('click', () => lb.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

  /* ---------- Réseau animé (agents / pipelines) ---------- */
  const cv = document.getElementById('net');
  if (cv && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = cv.getContext('2d');
    let W, H, pts = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, W * H / 18000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        c: Math.random() < .25 ? '#E8B4BC' : '#9CC5A1'
      }));
    };
    resize();
    window.addEventListener('resize', resize);
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) {
          ctx.strokeStyle = 'rgba(156,197,161,' + (0.22 * (1 - d / 140)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      for (const p of pts) {
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    })();
  }
})();
