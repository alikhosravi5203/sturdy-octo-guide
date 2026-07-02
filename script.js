/* =============================================
   ALI KHOSRAVI — CYBERPUNK NEON RESUME
   script.js — v1.0
   ============================================= */

'use strict';

/* ============================================================
   LOADER + TYPEWRITER
   ============================================================ */
(function initLoader() {
  const loader     = document.getElementById('loader');
  const fill       = document.getElementById('loaderFill');
  const pct        = document.getElementById('loaderPct');
  const loaderText = loader.querySelector('.loader-text');
  const twWrap     = document.getElementById('twWrap');
  const twName     = document.getElementById('twName');
  const twTitle    = document.getElementById('twTitle');

  const messages = [
    'LOADING ASSETS...',
    'COMPILING MODULES...',
    'INITIALIZING UI...',
    'CONNECTING SYSTEMS...',
    'READY.'
  ];

  let progress = 0;
  let msgIdx = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 14 + 4;
    if (progress >= 100) { progress = 100; clearInterval(interval); showTypewriter(); }

    fill.style.width = progress + '%';
    pct.textContent  = Math.round(progress) + '%';

    const newIdx = Math.min(Math.floor(progress / 22), messages.length - 1);
    if (newIdx !== msgIdx) {
      msgIdx = newIdx;
      loaderText.textContent = messages[msgIdx];
    }
  }, 80);

  function showTypewriter() {
    setTimeout(() => {
      loaderText.style.opacity = '0';
      twWrap.style.display = 'block';

      typeText(twName, 'علی خسروی', 80, () => {
        setTimeout(() => {
          typeText(twTitle, 'توسعه دهنده بک‌اند', 60, () => {
            setTimeout(() => {
              loader.classList.add('hidden');
              document.body.style.overflow = '';
              initHeroTyped();
              revealOnScroll();
              animateCounters();
            }, 700);
          });
        }, 300);
      });
    }, 300);
  }

  function typeText(el, text, speed, cb) {
    el.innerHTML = '<span class="tw-cursor"></span>';
    let i = 0;

    const t = setInterval(() => {
      if (i < text.length) {
        el.innerHTML = text.slice(0, ++i) + '<span class="tw-cursor"></span>';
      } else {
        clearInterval(t);
        el.innerHTML = text + '<span class="tw-cursor"></span>';
        if (cb) cb();
      }
    }, speed);
  }
})();

// Block scroll during load
document.body.style.overflow = 'hidden';

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animTrail() {
    tx += (mx - tx) * 0.13;
    ty += (my - ty) * 0.13;
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
    requestAnimationFrame(animTrail);
  }
  animTrail();

  document.querySelectorAll('a, button, .skill-card, .project-card, .srv-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
      trail.style.transform  = 'translate(-50%,-50%) scale(1.4)';
      trail.style.borderColor = 'rgba(191,0,255,.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      trail.style.transform  = 'translate(-50%,-50%) scale(1)';
      trail.style.borderColor = 'rgba(0,212,255,.4)';
    });
  });
})();

/* ============================================================
   HERO CANVAS — NEON PARTICLES
   ============================================================ */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLS = ['#00d4ff', '#bf00ff', '#00ffea', '#0098c8', '#9000cc'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - .5) * .5;
      this.vy = (Math.random() - .5) * .5;
      this.r  = Math.random() * 2.5 + .5;
      this.alpha = Math.random() * .6 + .2;
      this.col = COLS[Math.floor(Math.random() * COLS.length)];
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.life++;
      if (this.life > this.maxLife || this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      const progress = this.life / this.maxLife;
      const a = this.alpha * Math.sin(progress * Math.PI);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col;
      ctx.globalAlpha = a;
      ctx.shadowColor = this.col;
      ctx.shadowBlur  = 12;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  // Connection lines
  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < maxDist) {
          const a = (1 - d / maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#00d4ff';
          ctx.globalAlpha = a;
          ctx.lineWidth   = .5;
          ctx.shadowBlur  = 0;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    ctx.globalAlpha = 1;
    ctx.shadowBlur  = 0;
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ============================================================
   HEADER — SCROLL + MOBILE NAV
   ============================================================ */
(function initHeader() {
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');
  const links  = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }
})();

/* ============================================================
   HERO TYPED TEXT
   ============================================================ */
function initHeroTyped() {
  const el = document.getElementById('typedHero');
  if (!el) return;

  const texts = ['توسعه‌دهنده بک‌اند', 'Python Developer', 'Flask Expert', 'AI Enthusiast', 'Cyber Security'];
  let ti = 0, ci = 0, deleting = false;

  function tick() {
    const full = texts[ti];
    if (!deleting) {
      el.textContent = full.slice(0, ++ci);
      if (ci === full.length) { deleting = true; setTimeout(tick, 1800); return; }
    } else {
      el.textContent = full.slice(0, --ci);
      if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; setTimeout(tick, 400); return; }
    }
    setTimeout(tick, deleting ? 45 : 75);
  }
  tick();
}

/* ============================================================
   REVEAL ON SCROLL
   ============================================================ */
function revealOnScroll() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Animate skill bars when visible
        const bar = e.target.querySelector?.('.sk-fill');
        if (bar) {
          const pct = e.target.querySelector('.sk-bar')?.dataset.pct || '0';
          setTimeout(() => { bar.style.width = pct + '%'; }, 200);
        }
        // Animate all skill bars inside a visible skills grid
        e.target.querySelectorAll?.('.sk-fill').forEach(b => {
          const pct = b.closest('.sk-bar')?.dataset.pct || '0';
          setTimeout(() => { b.style.width = pct + '%'; }, 200);
        });
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

/* ============================================================
   COUNTERS
   ============================================================ */
function animateCounters() {
  const counters = document.querySelectorAll('.counter, .hs-num');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = '1';
      const target = +e.target.dataset.target;
      const duration = 1800;
      const start = performance.now();

      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const val = Math.round(easeOutExpo(t) * target);
        e.target.textContent = val.toLocaleString('fa');
        if (t < 1) requestAnimationFrame(step);
        else e.target.textContent = target.toLocaleString('fa');
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
}

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function sendForm() {
  const name    = document.getElementById('fname')?.value.trim();
  const email   = document.getElementById('femail')?.value.trim();
  const subject = document.getElementById('fsubject')?.value.trim();
  const message = document.getElementById('fmessage')?.value.trim();
  const btn     = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');

  if (!name || !email || !message) {
    shakeElement(btn);
    return;
  }

  btn.textContent = 'در حال ارسال...';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.display = 'none';
    success.style.display = 'block';
    ['fname','femail','fsubject','fmessage'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  }, 1400);
}

function shakeElement(el) {
  el.style.animation = 'none';
  void el.offsetHeight;
  el.style.animation = 'shake .4s ease';
  el.addEventListener('animationend', () => el.style.animation = '', { once: true });
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   GLITCH EFFECT on logo click
   ============================================================ */
document.querySelector('.logo')?.addEventListener('click', () => {
  const logo = document.querySelector('.logo');
  logo.style.animation = 'glitch .4s';
  logo.addEventListener('animationend', () => logo.style.animation = '', { once: true });
});

/* ============================================================
   INJECT DYNAMIC KEYFRAMES
   ============================================================ */
const dynCSS = document.createElement('style');
dynCSS.textContent = `
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-8px); }
  40%      { transform: translateX(8px); }
  60%      { transform: translateX(-6px); }
  80%      { transform: translateX(6px); }
}
@keyframes glitch {
  0%   { text-shadow: 2px 0 var(--blue), -2px 0 var(--purple); }
  25%  { text-shadow: -4px 0 var(--blue), 4px 0 var(--purple); transform: skewX(-4deg); }
  50%  { text-shadow: 4px 0 var(--cyan), -4px 0 var(--purple); transform: skewX(4deg); }
  75%  { text-shadow: -2px 0 var(--blue), 2px 0 var(--purple); transform: skewX(0); }
  100% { text-shadow: none; }
}
`;
document.head.appendChild(dynCSS);
