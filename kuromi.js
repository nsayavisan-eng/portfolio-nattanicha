/* kuromi.js — โหลดดิ้ง, แสงตามเมาส์, แถบวิ่ง, สลับโทน, กล่องส่งข้อความ */
(() => {
  /* ===== ตั้งค่าการส่งข้อความ =====
     ใส่ลิงก์ Formspree (เช่น 'https://formspree.io/f/xxxxxxx') เพื่อให้ข้อความเข้าอีเมลโดยตรง
     ถ้าเว้นว่าง จะเปิดแอปอีเมลของผู้ส่งพร้อมข้อความที่กรอกไว้แทน */
  const ENDPOINT = '';
  const TO = 'nsayavisan@gmail.com';

  const root = document.documentElement;
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- สลับโทนมืด/สว่าง ---------- */
  const applyTheme = t => {
    root.dataset.theme = t;
    if (btn) { btn.textContent = t === 'dark' ? '☀' : '☾';
      btn.setAttribute('aria-label', t === 'dark' ? 'เปลี่ยนเป็นโทนสว่าง' : 'เปลี่ยนเป็นโทนมืด'); }
  };
  let btn = null;
  const nav = document.querySelector('.nav');
  if (nav) {
    btn = document.createElement('button');
    btn.className = 'theme-btn';
    btn.type = 'button';
    nav.insertBefore(btn, nav.querySelector('.menu-btn'));
    btn.onclick = () => {
      root.classList.add('k-fade');
      const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(t); store.set('k-theme', t);
      setTimeout(() => root.classList.remove('k-fade'), 600);
    };
  }
  applyTheme(store.get('k-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));

  /* ---------- หน้าโหลด ---------- */
  const ld = document.createElement('div');
  ld.className = 'k-loader';
  ld.innerHTML = '<div><b>☠</b>loading ♡</div>';
  document.body.appendChild(ld);
  const done = () => { ld.classList.add('hide'); setTimeout(() => ld.remove(), 800); };
  addEventListener('load', () => setTimeout(done, 600));
  setTimeout(done, 3000);

  /* ---------- แสงตามเมาส์ ---------- */
  addEventListener('pointermove', e => {
    root.style.setProperty('--mx', e.clientX + 'px');
    root.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });

  /* ---------- แถบตัวอักษรวิ่ง ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const t = '☠ PORTFOLIO ♥ WEB &amp; UI ✦ GRAPHIC DESIGN ★ CANVA LOVER ♡ ';
    const m = document.createElement('div');
    m.className = 'marquee';
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div>' + t.repeat(8) + '</div>';
    hero.after(m);
  }

  /* ---------- กล่องส่งข้อความ ---------- */
  const top = document.querySelector('.footer-top');
  if (top) {
    const f = document.createElement('form');
    f.className = 'k-form';
    f.innerHTML = `
      <h3>ฝากข้อความถึงฉัน ♡</h3>
      <div class="k-row">
        <label class="k-field"><input name="name" required maxlength="60" placeholder=" "><span>ชื่อของคุณ</span></label>
        <label class="k-field"><input name="email" type="email" required placeholder=" "><span>อีเมลสำหรับตอบกลับ</span></label>
      </div>
      <label class="k-field"><textarea name="message" required maxlength="500" placeholder=" "></textarea><span>ข้อความ</span><em class="k-count" style="font-style:normal">0/500</em></label>
      <input class="k-hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="k-send" type="submit">ส่งข้อความ ♥</button>
      <p class="k-status" role="status" aria-live="polite"></p>`;
    top.appendChild(f);
    const msg = f.message, cnt = f.querySelector('.k-count'), st = f.querySelector('.k-status'), go = f.querySelector('.k-send');
    msg.addEventListener('input', () => cnt.textContent = msg.value.length + '/500');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (f._gotcha.value) return;
      const d = { name: f.name.value.trim(), email: f.email.value.trim(), message: msg.value.trim() };
      if (!ENDPOINT) {
        location.href = `mailto:${TO}?subject=${encodeURIComponent('ข้อความจากเว็บพอร์ตโฟลิโอ: ' + d.name)}` +
          `&body=${encodeURIComponent(d.message + '\n\n— ' + d.name + ' (' + d.email + ')')}`;
        st.textContent = 'กำลังเปิดแอปอีเมลของคุณ… กดส่งในแอปอีกครั้งนะคะ ♡';
        return;
      }
      go.disabled = true; st.textContent = 'กำลังส่ง…';
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        f.reset(); cnt.textContent = '0/500';
        st.textContent = 'ส่งข้อความแล้ว ขอบคุณมากค่ะ ♡';
      } catch (err) {
        st.textContent = 'ส่งไม่สำเร็จ ลองใหม่อีกครั้ง หรืออีเมลมาที่ ' + TO;
      }
      go.disabled = false;
    });
  }
})();
