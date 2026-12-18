/* script.js — ลูกเล่นเว็บพอร์ตโฟลิโอ ✦ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const COLORS = ['#FF7EB6', '#B28DFF', '#FFFFFF', '#FF5FA2', '#D9C2FF'];
  const GLYPHS = ['☠', '♥', '✦', '★', '♡'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const make = (cls, tag = 'div') => {
    const e = document.createElement(tag);
    e.className = cls;
    document.body.appendChild(e);
    return e;
  };

  /* ---------- แถบความคืบหน้า + ปุ่มกลับขึ้นบน ---------- */
  const bar = make('scroll-progress');
  const topBtn = make('to-top', 'button');
  topBtn.textContent = '↑';
  topBtn.setAttribute('aria-label', 'กลับขึ้นบน');
  topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    topBtn.classList.toggle('show', scrollY > 300);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- เมนูมือถือ ---------- */
  const header = $('.site-header');
  const menuBtn = $('.menu-btn');
  if (menuBtn) {
    const setOpen = o => {
      header.classList.toggle('nav-open', o);
      menuBtn.setAttribute('aria-expanded', o);
    };
    menuBtn.onclick = () => setOpen(!header.classList.contains('nav-open'));
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  }

  /* ---------- เมนูไฮไลต์ตามส่วนที่กำลังดู ---------- */
  if ($('#home')) {
    const links = $$('.nav-links a');
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'about', 'works', 'contact'].forEach(id => $('#' + id) && spy.observe($('#' + id)));
  }

  /* ---------- ค่อยๆ โผล่ตอนเลื่อน + ตัวเลขทักษะนับขึ้น ---------- */
  const countUp = list => {
    if (reduce) return;
    $$('.skill-percent', list).forEach(el => {
      const to = parseInt(el.textContent, 10);
      const t0 = performance.now();
      const step = t => {
        const p = Math.min((t - t0) / 1300, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + '%';
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = '0%';
      requestAnimationFrame(step);
    });
  };
  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.matches('.toc-list')) countUp(e.target);
    reveal.unobserve(e.target);
  }), { threshold: 0.15 });
  $$('.section-title, .paper, .toc-list, .card-link, .cover-info, .detail-img, .detail-info')
    .forEach((el, i) => {
      el.classList.add('reveal');
      if (el.matches('.card-link')) el.style.setProperty('--d', (i % 4) * 0.12 + 's');
      reveal.observe(el);
    });

  /* ---------- ข้อความพิมพ์ตัวอักษรในหน้าแรก ---------- */
  const typed = $('#typed');
  if (typed && !reduce) {
    const words = ['Web & UI Design', 'Graphic Design', 'Canva Lover ♡'];
    let w = 0, c = 0, del = false;
    (function tick() {
      const word = words[w];
      c += del ? -1 : 1;
      typed.textContent = word.slice(0, c);
      let d = del ? 40 : 90;
      if (!del && c === word.length) { del = true; d = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      setTimeout(tick, d);
    })();
  }

  /* ---------- ดาวระยิบระยับในหน้าแรก ---------- */
  const hero = $('.hero');
  if (hero && !reduce) {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.className = 'deco';
      s.textContent = pick(GLYPHS);
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;` +
        `font-size:${12 + Math.random() * 20}px;color:${pick(COLORS)};` +
        `animation-delay:${Math.random() * 4}s;animation-duration:${3 + Math.random() * 3}s`;
      hero.appendChild(s);
    }
  }

  /* ---------- กดอีเมลเพื่อคัดลอก ---------- */
  const toast = msg => {
    const t = make('toast');
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 1800);
  };
  const mail = $('.social-text');
  if (mail) {
    mail.title = 'กดเพื่อคัดลอกอีเมล';
    mail.onclick = () => {
      navigator.clipboard && navigator.clipboard.writeText(mail.textContent.trim());
      toast('คัดลอกอีเมลแล้ว ♡');
    };
  }

  if (reduce) return;

  /* ---------- ประกายตามเมาส์ + ระเบิดหัวใจตอนคลิก ---------- */
  const particle = (cls, x, y, vars, size) => {
    const s = make(cls, 'span');
    s.textContent = pick(GLYPHS);
    s.style.cssText = `left:${x}px;top:${y}px;color:${pick(COLORS)};font-size:${size}px;${vars}`;
    s.addEventListener('animationend', () => s.remove());
  };
  const spark = (x, y) =>
    particle('spark', x, y, `--dx:${(Math.random() - 0.5) * 50}px`, 10 + Math.random() * 12);
  const burst = (x, y) => {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, d = 40 + Math.random() * 50;
      particle('burst', x, y, `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`, 12 + Math.random() * 10);
    }
  };
  addEventListener('pointerdown', e => burst(e.clientX, e.clientY));

  if (!fine) return;

  /* ---------- เคอร์เซอร์น่ารัก (จุด + วงแหวนตามนุ่มๆ) ---------- */
  document.documentElement.classList.add('has-cursor');
  const dot = make('cursor-dot'), ring = make('cursor-ring');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, lx = mx, ly = my;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    if (Math.hypot(mx - lx, my - ly) > 34) { lx = mx; ly = my; spark(mx, my); }
  });
  (function loop() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e =>
    ring.classList.toggle('hover', !!e.target.closest('a, button, .card, .social-text')));
  addEventListener('mousedown', () => ring.classList.add('down'));
  addEventListener('mouseup', () => ring.classList.remove('down'));
  document.documentElement.addEventListener('mouseleave', () => { dot.style.opacity = ring.style.opacity = 0; });
  document.documentElement.addEventListener('mouseenter', () => { dot.style.opacity = ring.style.opacity = 1; });

  /* ---------- การ์ดผลงานเอียงตามเมาส์ ---------- */
  $$('.card').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-12px)`;
    });
    c.addEventListener('mouseleave', () => { c.style.transform = ''; });
  });

  /* ---------- ปุ่มถูกดึงดูดเข้าหาเมาส์ ---------- */
  $$('.btn, .social-link').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    });
    b.addEventListener('mouseleave', () => { b.style.translate = ''; });
  });
})();
