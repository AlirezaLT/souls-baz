/* ============================================================
       STATIC MOD CARDS FILTER & SEARCH
    ============================================================ */
function updateModCount() {
  const visibleCards = document.querySelectorAll('#mod-grid .mod-card:not(.hidden)');
  document.getElementById('mod-count').innerText = visibleCards.length;
}

function filterCards() {
  const activeTab = document.querySelector('.filter-tab.active');
  const filter = activeTab ? activeTab.dataset.filter : 'all';
  const cards = document.querySelectorAll('#mod-grid .mod-card');
  const searchInput = document.querySelector('.nav-search input');
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

  cards.forEach(card => {
    const category = card.dataset.category;
    const title = (card.dataset.title || '').toLowerCase();
    const game = (card.dataset.game || '').toLowerCase();
    const author = (card.dataset.author || '').toLowerCase();

    let categoryMatch = (filter === 'all' || category === filter);
    let searchMatch = true;
    if (searchTerm) {
      searchMatch = title.includes(searchTerm) || game.includes(searchTerm) || author.includes(searchTerm);
    }
    if (categoryMatch && searchMatch) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });

  updateModCount();
}

// Event listeners for filter tabs
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    filterCards();
  });
});

// Search input
const searchInput = document.querySelector('.nav-search input');
if (searchInput) {
  searchInput.addEventListener('input', filterCards);
}

// Initial filter (show all)
filterCards();

/* ============================================================
       BACKGROUND PARTICLES (همان کد قبلی بدون تغییر)
    ============================================================ */
const canvasBg = document.getElementById('bg-canvas');
const ctxBg = canvasBg.getContext('2d');

const BG_SETTINGS = { particleCount: 120, speed: 0.4, glowIntensity: 0.6, opacity: 0.7, particleSize: 1.6 };
let particles = [], animFrame, W, H;

function resizeCanvasBg() {
  W = canvasBg.width = window.innerWidth;
  H = canvasBg.height = window.innerHeight;
}
window.addEventListener('resize', () => { resizeCanvasBg(); initParticles(); });

const PARTICLE_TYPES = ['ember', 'dust', 'fog'];

class ParticleBg {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.type = PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)];
    this.x = Math.random() * W;
    this.y = initial ? Math.random() * H : H + Math.random() * 60;
    if (this.type === 'ember') {
      this.size = (0.8 + Math.random() * 1.8) * BG_SETTINGS.particleSize;
      this.baseOpacity = (0.4 + Math.random() * 0.6) * BG_SETTINGS.opacity;
      this.color = `rgba(201, 168, 76, ${this.baseOpacity})`;
      this.speedY = -(0.3 + Math.random() * 0.7) * BG_SETTINGS.speed;
      this.speedX = (Math.random() - 0.5) * 0.4 * BG_SETTINGS.speed;
      this.glowR = (80 + Math.random() * 60) * BG_SETTINGS.glowIntensity;
      this.twinkleSpeed = 0.015 + Math.random() * 0.025;
      this.twinkleOffset = Math.random() * Math.PI * 2;
      this.life = 0;
      this.maxLife = 300 + Math.random() * 400;
    } else if (this.type === 'dust') {
      this.size = (1.5 + Math.random() * 3) * BG_SETTINGS.particleSize * 0.7;
      this.baseOpacity = (0.08 + Math.random() * 0.15) * BG_SETTINGS.opacity;
      this.color = `rgba(201, 168, 76, ${this.baseOpacity})`;
      this.speedY = -(0.08 + Math.random() * 0.22) * BG_SETTINGS.speed;
      this.speedX = (Math.random() - 0.5) * 0.25 * BG_SETTINGS.speed;
      this.glowR = (40 + Math.random() * 60) * BG_SETTINGS.glowIntensity;
      this.twinkleSpeed = 0.005 + Math.random() * 0.012;
      this.twinkleOffset = Math.random() * Math.PI * 2;
      this.life = 0;
      this.maxLife = 600 + Math.random() * 600;
    } else {
      this.size = (20 + Math.random() * 60) * BG_SETTINGS.particleSize * 0.5;
      this.baseOpacity = (0.015 + Math.random() * 0.035) * BG_SETTINGS.opacity;
      this.color = `rgba(138, 110, 46, ${this.baseOpacity})`;
      this.speedY = -(0.04 + Math.random() * 0.1) * BG_SETTINGS.speed;
      this.speedX = (Math.random() - 0.5) * 0.15 * BG_SETTINGS.speed;
      this.glowR = 0;
      this.twinkleSpeed = 0.003 + Math.random() * 0.006;
      this.twinkleOffset = Math.random() * Math.PI * 2;
      this.life = 0;
      this.maxLife = 1200 + Math.random() * 800;
    }
  }
  update(t) {
    this.x += this.speedX + Math.sin(t * 0.0003 + this.twinkleOffset) * 0.15;
    this.y += this.speedY;
    this.life++;
    if (this.y < -this.size * 4 || this.life > this.maxLife) this.reset(false);
  }
  draw(t) {
    const flicker = Math.sin(t * this.twinkleSpeed * 60 + this.twinkleOffset);
    const alpha = this.baseOpacity * (0.7 + 0.3 * flicker);
    const lifeRatio = this.life / this.maxLife;
    const fadeIn = Math.min(lifeRatio * 10, 1);
    const fadeOut = 1 - Math.max(0, (lifeRatio - 0.8) * 5);
    const finalAlpha = alpha * fadeIn * fadeOut;
    if (this.type === 'ember') {
      ctxBg.save();
      if (this.glowR > 0) {
        const grd = ctxBg.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.glowR);
        grd.addColorStop(0, `rgba(201, 168, 76, ${finalAlpha * 0.18 * BG_SETTINGS.glowIntensity})`);
        grd.addColorStop(1, 'rgba(201, 168, 76, 0)');
        ctxBg.beginPath();
        ctxBg.arc(this.x, this.y, this.glowR, 0, Math.PI * 2);
        ctxBg.fillStyle = grd;
        ctxBg.fill();
      }
      ctxBg.globalAlpha = finalAlpha;
      ctxBg.fillStyle = this.color;
      ctxBg.beginPath();
      ctxBg.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctxBg.fill();
      ctxBg.restore();
    } else if (this.type === 'dust') {
      ctxBg.save();
      ctxBg.globalAlpha = finalAlpha;
      const grd = ctxBg.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
      grd.addColorStop(0, `rgba(201, 168, 76, ${finalAlpha})`);
      grd.addColorStop(1, 'rgba(201, 168, 76, 0)');
      ctxBg.fillStyle = grd;
      ctxBg.beginPath();
      ctxBg.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
      ctxBg.fill();
      ctxBg.restore();
    } else {
      ctxBg.save();
      ctxBg.globalAlpha = finalAlpha;
      const grd = ctxBg.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
      grd.addColorStop(0, 'rgba(138, 110, 46, 0.4)');
      grd.addColorStop(0.5, 'rgba(90, 70, 30, 0.15)');
      grd.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctxBg.fillStyle = grd;
      ctxBg.beginPath();
      ctxBg.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctxBg.fill();
      ctxBg.restore();
    }
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < BG_SETTINGS.particleCount; i++) particles.push(new ParticleBg());
}
function rebuildParticles() {
  const diff = BG_SETTINGS.particleCount - particles.length;
  if (diff > 0) for (let i = 0; i < diff; i++) particles.push(new ParticleBg());
  else if (diff < 0) particles.splice(0, -diff);
  particles.forEach(p => p.reset(true));
}
function animateBg(timestamp) {
  animFrame = requestAnimationFrame(animateBg);
  ctxBg.clearRect(0, 0, W, H);
  const wash = ctxBg.createLinearGradient(0, H * 0.6, 0, H);
  wash.addColorStop(0, 'rgba(10,10,12,0)');
  wash.addColorStop(1, 'rgba(10,10,12,0.35)');
  ctxBg.fillStyle = wash;
  ctxBg.fillRect(0, 0, W, H);
  particles.forEach(p => { p.update(timestamp); p.draw(timestamp); });
}
resizeCanvasBg();
initParticles();
animateBg();

/* ============================================================
       SETTINGS PANEL CONTROLS
    ============================================================ */
const toggleBtn = document.getElementById('settings-toggle');
const dropdown = document.getElementById('settings-dropdown');
if (toggleBtn && dropdown) {
  toggleBtn.addEventListener('click', () => {
    dropdown.classList.toggle('open');
    const isOpen = dropdown.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen.toString());
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.settings-panel')) {
      dropdown.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}
function bindControl(id, valId, settingKey, factor = 1) {
  const slider = document.getElementById(id);
  const valEl = document.getElementById(valId);
  if (!slider || !valEl) return;
  slider.addEventListener('input', () => {
    const raw = parseInt(slider.value);
    const mapped = parseFloat((raw / 10 * factor).toFixed(1));
    BG_SETTINGS[settingKey] = mapped;
    valEl.innerText = mapped;
    particles.forEach(p => p.reset(true));
    rebuildParticles();
  });
}
document.getElementById('ctrl-count')?.addEventListener('input', function() {
  BG_SETTINGS.particleCount = parseInt(this.value);
  document.getElementById('val-count').innerText = this.value;
  rebuildParticles();
});
bindControl('ctrl-speed', 'val-speed', 'speed', 1);
bindControl('ctrl-glow', 'val-glow', 'glowIntensity', 1);
bindControl('ctrl-opacity', 'val-opacity', 'opacity', 1);
bindControl('ctrl-size', 'val-size', 'particleSize', 0.8);