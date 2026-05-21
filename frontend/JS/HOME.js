/* ---- AMBIENT CANVAS (Gold Dust Particles) ---- */
(function initAmbient() {
  var canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  var particles = [];
  var PARTICLE_COUNT = 75;

  function Particle(initial) {
    this.reset = function(initial) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 4 + 0.3;
      this.speedY = -(Math.random() * 0.9 + 0.1);
      this.speedX = (Math.random() - 0.6) * 0.2;
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.7 + 0.1;
      this.life = 0;
      this.maxLife = Math.random() * 500 + 200;
    };
    this.reset(initial !== undefined ? initial : true);
    this.update = function() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      var progress = this.life / this.maxLife;
      if (progress < 0.1) this.opacity = (progress / 0.1) * this.maxOpacity;
      else if (progress > 0.8) this.opacity = ((1 - progress) / 0.2) * this.maxOpacity;
      else this.opacity = this.maxOpacity;
      if (this.life >= this.maxLife || this.y < -10) this.reset(false);
    };
    this.draw = function() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#c94c4c';
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#c9864c';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
  }

  for (var i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle(true));

  function drawAmbient() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(drawAmbient);
  }
  drawAmbient();
})();

/* ---- CURSOR GLOW ---- */
(function initCursorGlow() {
  var cursorGlow = document.getElementById('cursor-glow');
  if (!cursorGlow) return;
  var mouseX = -500, mouseY = -500;
  var glowX = -500, glowY = -500;

  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.09;
    glowY += (mouseY - glowY) * 0.09;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
})();

/* ---- SCROLL REVEAL ---- */
(function initScrollReveal() {
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length === 0) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  for (var i = 0; i < revealEls.length; i++) observer.observe(revealEls[i]);
})();

/* ---- MOD CARD PARALLAX TILT ---- */
(function initModCards() {
  var modCards = document.querySelectorAll('.mod-card');
  for (var i = 0; i < modCards.length; i++) {
    var card = modCards[i];
    card.addEventListener('mousemove', function(e) {
      var rect = this.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      this.style.transform = 'translateY(-5px) scale(1.01) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  }
})();

/* ---- PICK CARD HOVER TILT ---- */
(function initPickCards() {
  var pickCards = document.querySelectorAll('.pick-card');
  for (var i = 0; i < pickCards.length; i++) {
    var card = pickCards[i];
    card.addEventListener('mousemove', function(e) {
      var rect= this.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      this.style.transform = 'translateY(-4px) rotateX(' + (-y * 3) + 'deg) rotateY(' + (x * 3) + 'deg)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  }
})();

/* ---- NAVBAR SCROLL EFFECT ---- */
(function initNavbar() {
  var navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(4,4,6,0.96)';
    } else {
      navbar.style.background = 'rgba(6,6,8,0.88)';
    }
  });
})();

/* ---- BUTTON RIPPLE EFFECT ---- */
(function initRipple() {
  var buttons = document.querySelectorAll('.btn, .pick-btn');
  for (var i = 0; i < buttons.length; i++) {
    var btn = buttons[i];
    btn.addEventListener('click', function(e) {
      var ripple = document.createElement('span');
      var rect = this.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      ripple.style.cssText = 'position:absolute; border-radius:50%; background:rgba(255,255,255,0.12); width:' + size + 'px; height:' + size + 'px; left:' + (e.clientX - rect.left - size/2) + 'px; top:' + (e.clientY - rect.top - size/2) + 'px; transform:scale(0); animation:ripple-anim 0.5s ease-out forwards; pointer-events:none;';
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(function() { ripple.remove(); }, 600);
    });
  }
  if (!document.querySelector('#ripple-style')) {
    var style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = '@keyframes ripple-anim { to { transform:scale(2.5); opacity:0; } }';
    document.head.appendChild(style);
  }
})();

/* ---- VIDEO TOGGLE ---- */
(function initVideoToggle() {
  var toggleBtn = document.getElementById('toggleVideoBtn');
  var heroVideo = document.querySelector('.hero-video');
  if (!toggleBtn || !heroVideo) return;
  heroVideo.style.display = 'block';
  toggleBtn.textContent = 'پنهان کردن ویدیو';
  toggleBtn.addEventListener('click', function() {
    if (heroVideo.style.display === 'none') {
      heroVideo.style.display = 'block';
      toggleBtn.textContent = 'پنهان کردن ویدیو';
    } else {
      heroVideo.style.display = 'none';
      toggleBtn.textContent = 'نمایش ویدیو';
    }
  });
})();

/* ---- DONATION PANEL ---- */
(function initDonation() {
  var SDONATE = {
    goal: 500000,
    collected: 224999,
    supporters: 20,
    currency: 'تومان',
    topSupporters: [
      { name: 'Soerna', title: 'need dark 2 seamless', amount: 149999 },
      { name: 'juuzzou', title: 'همینجوری', amount: 50000 },
      { name: 'Radolf', title: 'واسه یه سولز پلیر هر سختی یه چالش...', amount: 25000 }
    ]
  };

  function fmt(value) {
    var num = typeof value === 'string' ? parseInt(value.replace(/,/g, ''), 10) : value;
    if (isNaN(num)) num = 0;
    return SDONATE.currency + num.toLocaleString('en-US');
  }
  function el(id) { return document.getElementById(id); }

  var pct = (SDONATE.collected / SDONATE.goal) * 100;
  pct = Math.min(100, Math.max(0, pct));
  var remaining = SDONATE.goal - SDONATE.collected;

  function renderText() {
    var goalEl = el('sdonate-goal');
    var goalInlineEl = el('sdonate-goal-inline');
    var collectedEl = el('sdonate-collected');
    var remainingEl = el('sdonate-remaining');
    var supportersEl = el('sdonate-supporters');
    if (goalEl) goalEl.textContent = fmt(SDONATE.goal);
    if (goalInlineEl) goalInlineEl.textContent = fmt(SDONATE.goal);
    if (collectedEl) collectedEl.textContent = fmt(SDONATE.collected);
    if (remainingEl) remainingEl.textContent = fmt(remaining);
    if (supportersEl) supportersEl.textContent = SDONATE.supporters.toLocaleString('en-US');
  }

  function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
      if (m === '&') return '&amp;';
      if (m=== '<') return '&lt;';
      if (m === '>') return '&gt;';
      return m;
    });
  }

  function renderCards() {
    var list = el('sdonate-supporters-list');
    if (!list) return;
    list.innerHTML = '';
    var symbols = ['I', 'II', 'III'];
    var fallbackTitles = ['Sovereign of Embers', 'Keeper of the Flame', 'Wandering Ashen One'];
    for (var i = 0; i < SDONATE.topSupporters.length; i++) {
      var sup = SDONATE.topSupporters[i];
      var rank = i + 1;
      var title = sup.title || fallbackTitles[i];
      var card = document.createElement('div');
      card.className = 'sdonate-card sdonate-card--rank-' + rank;
      card.setAttribute('role', 'listitem');
      card.innerHTML = '<div class="sdonate-card__rank"><div class="sdonate-card__rank-icon"><span class="sdonate-card__rank-num">' + symbols[i] + '</span></div></div><div class="sdonate-card__info"><span class="sdonate-card__name">' + escapeHtml(sup.name) + '</span><span class="sdonate-card__title">' + escapeHtml(title) + '</span></div><span class="sdonate-card__amount">' + fmt(sup.amount) + '</span>';
      list.appendChild(card);
      card.style.opacity = '0';
      card.style.transform = 'translateX(-14px)';
      card.style.transition = 'opacity 0.55s ease ' + (0.55 + i * 0.14) + 's, transform 0.55s ease ' + (0.55 + i * 0.14) + 's';
      requestAnimationFrame(function(card) {
        return function() {
          requestAnimationFrame(function() {
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
          });
        };
      }(card));
    }
  }

  function animateProgress(targetPercent) {
    var fill = el('sdonate-fill');
    var label = el('sdonate-pct-label');
    var track = fill ? fill.closest('.sdonate-progress-track') : null;
    if (!fill || !label || !track) {
      return;
    }
    var start = performance.now();
    var duration = 2000;
    var startPercent = 0;
    var target = Math.min(100, Math.max(0, targetPercent));
    function step(now) {
      var elapsed = now - start;
      var t = Math.min(elapsed / duration, 1);
      var eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      var current = startPercent + (target - startPercent) * eased;
      fill.style.width = current.toFixed(2) + '%';
      label.textContent = Math.round(current) + '%';
      track.setAttribute('aria-valuenow', Math.round(current));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        fill.style.width = target + '%';
        label.textContent = Math.round(target) + '%';
        startEmbers(fill);
      }
    }
    requestAnimationFrame(step);
  }

  function startEmbers(fillEl) {
    var container = el('sdonate-embers');
    if (!container) return;
    var alive = true;
    function spawnBatch(count) {
      if (!alive || !document.contains(container)) { alive = false; return; }
      var fillW = fillEl.offsetWidth;
      if (fillW < 8) return;
      for (var i = 0; i < count; i++) {
        (function() {
          var e = document.createElement('div');
          e.className = 'sdonate-ember';
          var x = Math.random() * fillW;
          var dur = 1100 + Math.random() * 900;
          var del = Math.random() * 300;
          var drft = (Math.random() - 0.5) * 14;
          var sz = 1.2 + Math.random() * 2;
          e.style.cssText = 'left:' + x + 'px; width:' + sz + 'px; height:' + sz + 'px; animation-duration:' + dur + 'ms; animation-delay:' + del + 'ms; --drift:' + drft + 'px;';
          container.appendChild(e);
          setTimeout(function() { if (e.parentNode) e.parentNode.removeChild(e); }, del + dur + 80);
        }());
      }
    }
    spawnBatch(16);
    var iv = setInterval(function() {
      if (!alive || !document.contains(container)) { clearInterval(iv); return; }
      spawnBatch(3);
    }, 550);
  }

  function boot() {
    renderText();
    renderCards();
    var root = document.querySelector('.sdonate-root');
    if (!root) return;
    var fired = false;
    function fire() {
      if (fired) return;
      fired = true;
      setTimeout(function() { animateProgress(pct); }, 260);
    }
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) { fire(); obs.disconnect(); }
        });
      }, { threshold: 0.2 });
      obs.observe(root);
    }
    setTimeout(function() { fire(); }, 900);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();


(function initSmoothScroll() {
  var btn = document.getElementById('scrollToPicksBtn');
  if (!btn) return;
  var targetSection = document.querySelector('.picks-section');
  if (!targetSection) return;

  btn.addEventListener('click', function(e) {
    e.preventDefault();
    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
})();


(function initNavSmoothScroll() {
  var aboutLink = document.querySelector('a[href="#about"]');
  var contactLink = document.querySelector('a[href="#contact"]');
  var aboutSection = document.getElementById('about');
  var contactSection = document.getElementById('contact');

  function smoothScrollToElement(element) {
    if (!element) return;
    var navbar = document.querySelector('.navbar');
    var navbarHeight = navbar ? navbar.offsetHeight : 70;
    var elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    var offsetPosition = elementPosition - navbarHeight - 10;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }

  if (aboutLink && aboutSection) {
    aboutLink.addEventListener('click', function(e) {
      e.preventDefault();
      smoothScrollToElement(aboutSection);
    });
  }
  if (contactLink && contactSection) {
    contactLink.addEventListener('click', function(e) {
      e.preventDefault();
      smoothScrollToElement(contactSection);
    });
  }
})();