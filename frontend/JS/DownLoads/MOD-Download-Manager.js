const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
    });
  });

  function triggerDownload(btn) {
    btn.classList.add('downloading');
    const origHTML = btn.innerHTML;
    btn.innerHTML = `<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:#c9a84c;z-index:1;position:relative"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>`;
    setTimeout(() => {
      btn.classList.remove('downloading');
      btn.innerHTML = origHTML;
    }, 1800);
  }

  (function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], rafId;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    const GOLD_COLORS = [
      'rgba(255,102,0,',
      'rgba(255,102,0,',
      'rgba(255,102,0,',
      'rgba(v255,102,0,',
    ];

    class Particle {
      constructor() { this.reset(true); }
      reset(initial) {
        this.x = Math.random() * W;
        this.y = initial ? Math.random() * H : H + 20;
        this.size = Math.random() * 1.7 + 0.4;
        this.speedY = -(Math.random() * 0.50 + 0.08);
        this.speedX = (Math.random() - 0.10) * 0.12;
        this.opacity = 0;
        this.maxOpacity = Math.random() * 0.60 + 0.08;
        this.fadeIn = true;
        this.life = 0;
        this.maxLife = Math.random() * 600 + 200;
        this.color = GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)];
        this.twinkle = Math.random() * Math.PI * 3;
        this.twinkleSpeed = (Math.random() * 0.020 + 0.005) * (Math.random() < 0.5 ? 1 : -1);
        this.glow = Math.random() < 0.50;
      }
      update() {
        this.life++;
        this.x += this.speedX;
        this.y += this.speedY;
        this.twinkle += this.twinkleSpeed;

        const progress = this.life / this.maxLife;
        if (progress < 0.12) {
          this.opacity = (progress / 0.12) * this.maxOpacity;
        } else if (progress > 0.75) {
          this.opacity = ((1 - progress) / 0.25) * this.maxOpacity;
        } else {
          this.opacity = this.maxOpacity;
        }
        this.opacity *= (0.75 + 0.25 * Math.sin(this.twinkle));

        if (this.life >= this.maxLife || this.y < -20 || this.x < -20 || this.x > W + 20) {
          this.reset(false);
        }
      }
      draw() {
        ctx.save();
        if (this.glow) {
          ctx.shadowColor = this.color + '0.6)';
          ctx.shadowBlur = 8;
        }
        ctx.fillStyle = this.color + this.opacity.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function init() {
      resize();
      const count = Math.min(120, Math.floor((W * H) / 14000));
      particles = [];
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => {
      cancelAnimationFrame(rafId);
      init();
      loop();
    });

    init();
    loop();
  })();

  (function initStreaks() {
    const scene = document.querySelector('.bg-scene');
    const streakCount = 10;

    function createStreak() {
      const s = document.createElement('div');
      s.className = 'light-streak';
      const x = Math.random() * 100;
      const height = Math.random() * 130 + 70;
      const dur = Math.random() * 15 + 10;
      const delay = Math.random() * -20;
      const opacity = Math.random() * 0.6 + 0.2;
      s.style.cssText = `
        left: ${x}%;
        height: ${height}px;
        opacity: ${opacity};
        animation-duration: ${dur}s;
        animation-delay: ${delay}s;
      `;
      scene.appendChild(s);
    }

    for (let i = 0; i < streakCount; i++) createStreak();
  })();


(function initGallery() {
  const mainImg = document.getElementById('mainShowcaseImg');
  const thumbs = document.querySelectorAll('.showcase-thumb');

  if (!mainImg || thumbs.length === 0) return;

  const setMainImage = (imgUrl) => {
    mainImg.src = imgUrl;
  };

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const largeUrl = thumb.getAttribute('data-img');
      if (largeUrl) {
        setMainImage(largeUrl);
      }
    });
  });

  const firstThumb = thumbs[0];
  if (firstThumb && firstThumb.getAttribute('data-img')) {
  }
})();



(function initGallery() {
  const mainImg = document.getElementById('mainShowcaseImg');
  const thumbs = document.querySelectorAll('.showcase-thumb');

  if (!mainImg || thumbs.length === 0) return;

  const setActiveThumb = (activeThumb) => {
    thumbs.forEach(thumb => thumb.classList.remove('active'));
    activeThumb.classList.add('active');
    const largeUrl = activeThumb.getAttribute('data-img');
    if (largeUrl) {
      mainImg.src = largeUrl;
    }
  };


  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      setActiveThumb(thumb);
    });
  });

  
  if (thumbs[0]) {
    setActiveThumb(thumbs[0]);
  }
})();