  /* ---- LOADER ---- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
    }, 1200);
  });

  /* ---- CURSOR GLOW ---- */
  const cursorGlow = document.getElementById('cursor-glow');
  let mouseX = -500, mouseY = -500;
  let glowX = -500, glowY = -500;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top  = glowY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ---- AMBIENT CANVAS (Gold Dust Particles) ---- */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const PARTICLE_COUNT = 60;

  class Particle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 1.5 + 0.3;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.5 + 0.1;
      this.life = 0;
      this.maxLife = Math.random() * 400 + 200;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      const progress = this.life / this.maxLife;
      if (progress < 0.1) this.opacity = (progress / 0.1) * this.maxOpacity;
      else if (progress > 0.8) this.opacity = ((1 - progress) / 0.2) * this.maxOpacity;
      else this.opacity = this.maxOpacity;
      if (this.life >= this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#c9a84c';
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#c9a84c';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawAmbient() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(drawAmbient);
  }
  drawAmbient();

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* ---- MOD CARD PARALLAX ---- */
  document.querySelectorAll('.mod-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-5px) scale(1.01) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- NAVBAR SCROLL EFFECT ---- */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(4,4,6,0.96)';
    } else {
      navbar.style.background = 'rgba(6,6,8,0.88)';
    }
  });

  /* ---- PICK CARD HOVER TILT ---- */
  document.querySelectorAll('.pick-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- BUTTON RIPPLE ---- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;
        border-radius:50%;
        background:rgba(255,255,255,0.12);
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        transform:scale(0);
        animation:ripple-anim 0.5s ease-out forwards;
        pointer-events:none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* Ripple keyframes */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { transform:scale(2.5); opacity:0; }
    }
  `;
  document.head.appendChild(style);

    document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn'); // انتخاب همه دکمه‌هایی که کلاس 'btn' دارند

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        // در اینجا باید مسیر مورد نظر برای هر دکمه را مشخص کنی
        // مثال:
        if (button.classList.contains('btn-server')) {
          window.location.href = ''; // مسیر TeamSpeak
        } else if (button.classList.contains('btn-connect')) {
          window.location.href = 'ble.ir/join/B8VmCRusDK'; // مسیر بله
        } else if (button.classList.contains('btn-gold')) {
          window.location.href = 'https://soulsbaz.ir/pishnahad.html'; // مسیر ورود
        }
        // می‌توانی برای بقیه دکمه‌ها هم شرط اضافه کنی
      });
    });
  });

     const toggleBtn = document.getElementById("toggleVideoBtn");
const heroVideo = document.querySelector(".hero-video-background");

// *** اینجا رو اضافه می‌کنیم ***
heroVideo.classList.add("is-visible");
toggleBtn.textContent = "پنهان کردن ویدیو";
// ***************************

toggleBtn.addEventListener("click", function () {
    heroVideo.classList.toggle("is-visible");

    if (heroVideo.classList.contains("is-visible")) {
        toggleBtn.textContent = "پنهان کردن ویدیو";
    } else {
        toggleBtn.textContent = "نمایش ویدیو";
    }
});
   
 const toggleVideoBtn = document.getElementById('toggleVideoBtn');
  const video = document.querySelector('.hero-video');
  const heroSection = video.closest('.hero'); // فرض می‌کنیم ویدیو داخل یک section با کلاس hero هست

  // تابع برای آپدیت متن و استایل دکمه
  function updateButton() {
    // اگر ویدیو پنهان باشه (یا display: none داشته باشه)
    if (video.style.display === 'none') {
      toggleVideoBtn.textContent = 'نمایش ویدیو';
      // اینجا می‌تونید اگر بک‌گراند اصلی خاصی داره، اون رو فعال کنید.
      // اگر بک‌گراند اصلی سایت بخشی از CSS خود hero هست، نیازی به کد اضافه نیست.
    } else {
      toggleVideoBtn.textContent = 'پنهان کردن ویدیو';
    }
  }

  toggleVideoBtn.addEventListener('click', () => {
    if (video.style.display === 'none') {
      // اگر ویدیو پنهان بود، نمایش بده
      video.style.display = 'block'; // یا 'flex', 'inline-block' بسته به display اولیه ویدیو
      // اگر نیاز بود، صدا رو هم وصل کن
      // video.muted = false;
      // video.play(); // اگر autoplay فعال نبود، اینجا play رو صدا بزنید
      toggleVideoBtn.textContent = 'پنهان کردن ویدیو';
    } else {
      // اگر ویدیو نمایش داده شده بود، پنهانش کن
      video.style.display = 'none';
      toggleVideoBtn.textContent = 'نمایش ویدیو';
    }
  });

  // در ابتدا، مطمئن شو که ویدیو نمایش داده شده و متن دکمه درست است
  // اگر ویدیو در ابتدا باید پنهان باشه، این خط رو به video.style.display = 'none'; تغییر بدید
  video.style.display = 'block'; // یا display اولیه ویدیو
  updateButton();

  (function () {
  'use strict';

  /* ══════════════════════════════════════════
     EDITABLE DATA — change these freely
  ══════════════════════════════════════════ */
  var SDONATE = {
    goal:       "500,000",
    collected:  "244,999",
    supporters: 20,
    currency:   'تومان',
    topSupporters: [
      { name: 'Soerna', title: 'need dark 2 seamless',         amount: "149,999" },
      { name: 'juuzzou',       title: 'همینجوری', amount: "50,000"  },
      { name: 'Radolf',      title: '«واسه یه سولز پلیر هر سختی یه چالشه که رد شدن ازش غیر ممکن نیست»، جامعه سولز ایران باید متحول بشه ، و در کنار قابلیت «های سولز باز» دانشنامه از «سولز ها» به نظرم اضافه بشه اینجوری واقعاً قشنگ میشه ❤️',        amount: "25,000"  }
    ]
  };

  /* ── helpers ── */
  function fmt(n) {
    return SDONATE.currency + n.toLocaleString('en-US');
  }
  function el(id) { return document.getElementById(id); }

  /* ── compute percentage ── */
  var pct = "50";
  var remaining = "255,501";

  /* ── populate static text ── */
  function renderText() {
    el('sdonate-goal').textContent         = fmt(SDONATE.goal);
    el('sdonate-goal-inline').textContent  = fmt(SDONATE.goal);
    el('sdonate-collected').textContent    = fmt(SDONATE.collected);
    el('sdonate-remaining').textContent    = fmt(remaining);
    el('sdonate-supporters').textContent   = SDONATE.supporters.toLocaleString('en-US');
  }

  /* ── render supporter cards ── */
  function renderCards() {
    var list = el('sdonate-supporters-list');
    if (!list) return;

    var symbols = ['I', 'II', 'III'];
    var fallbackTitles = ['Sovereign of Embers', 'Keeper of the Flame', 'Wandering Ashen One'];

    SDONATE.topSupporters.forEach(function (sup, i) {
      var rank  = i + 1;
      var title = sup.title || fallbackTitles[i];

      var card = document.createElement('div');
      card.className = 'sdonate-card sdonate-card--rank-' + rank;
      card.setAttribute('role', 'listitem');
      card.innerHTML =
        '<div class="sdonate-card__corner sdonate-card__corner--tl"></div>' +
        '<div class="sdonate-card__corner sdonate-card__corner--tr"></div>' +
        '<div class="sdonate-card__corner sdonate-card__corner--bl"></div>' +
        '<div class="sdonate-card__corner sdonate-card__corner--br"></div>' +
        '<div class="sdonate-card__rank">' +
          '<div class="sdonate-card__rank-icon">' +
            '<span class="sdonate-card__rank-num">' + symbols[i] + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="sdonate-card__info">' +
          '<span class="sdonate-card__name">' + sup.name + '</span>' +
          '<span class="sdonate-card__title">' + title + '</span>' +
        '</div>' +
        '<span class="sdonate-card__amount">' + fmt(sup.amount) + '</span>';

      list.appendChild(card);

      /* stagger entrance */
      card.style.opacity   = '0';
      card.style.transform = 'translateX(-14px)';
      card.style.transition = 'opacity 0.55s ease ' + (0.55 + i * 0.14) + 's, transform 0.55s ease ' + (0.55 + i * 0.14) + 's';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.style.opacity   = '1';
          card.style.transform = 'translateX(0)';
        });
      });
    });
  }

  /* ── animate progress bar ── */
  function animateProgress(target) {
    var fill     = el('sdonate-fill');
    var label    = el('sdonate-pct-label');
    var track    = fill && fill.closest('.sdonate-progress-track');
    if (!fill || !label || !track) return;

    var start    = performance.now();
    var duration = 2000;

    function step(now) {
      var elapsed  = now - start;
      var t        = Math.min(elapsed / duration, 1);
      /* ease out expo */
      var eased    = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      var current  = eased * target;

      fill.style.width           = current.toFixed(2) + '%';
      label.textContent          = Math.round(current) + '%';
      track.setAttribute('aria-valuenow', isNaN(current) ? 0 : Math.round(current));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        fill.style.width  = target + '%';
       label.textContent = (isNaN(current) ? 0 : Math.round(current)) + '%';        startEmbers(fill);
      }
    }
    requestAnimationFrame(step);
  }

  /* ── ember particle system ── */
  function startEmbers(fillEl) {
    var container = el('sdonate-embers');
    if (!container) return;

    var alive = true;

    function spawnBatch(count) {
      if (!alive || !document.contains(container)) { alive = false; return; }
      var fillW = fillEl.offsetWidth;
      if (fillW < 8) return;
      for (var i = 0; i < count; i++) {
        (function () {
          var e    = document.createElement('div');
          e.className = 'sdonate-ember';
          var x    = Math.random() * fillW;
          var dur  = 1100 + Math.random() * 900;
          var del  = Math.random() * 300;
          var drft = (Math.random() - 0.5) * 14;
          var sz   = 1.2 + Math.random() * 2;
          e.style.cssText =
            'left:' + x + 'px;' +
            'width:' + sz + 'px;height:' + sz + 'px;' +
            'animation-duration:' + dur + 'ms;' +
            'animation-delay:' + del + 'ms;' +
            '--drift:' + drft + 'px;';
          container.appendChild(e);
          setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, del + dur + 80);
        }());
      }
    }

    /* burst on complete */
    spawnBatch(16);

    /* rolling spawn */
    var iv = setInterval(function () {
      if (!alive || !document.contains(container)) { clearInterval(iv); return; }
      spawnBatch(3);
    }, 550);
  }

  /* ── intersection observer boot ── */
  function boot() {
    renderText();
    renderCards();

    var root = document.querySelector('.sdonate-root');
    if (!root) return;

    var fired = false;
    function fire() {
      if (fired) return;
      fired = true;
      setTimeout(function () { animateProgress(pct); }, 260);
    }

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { fire(); obs.disconnect(); }
        });
      }, { threshold: 0.2 });
      obs.observe(root);
    }

    /* fallback */
    setTimeout(function () { fire(); }, 900);
  }

  /* ── init ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

}());