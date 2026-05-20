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
          window.location.href = 'https://balad.ir'; // مسیر بله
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