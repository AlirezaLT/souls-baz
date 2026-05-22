/* ============================================================
       MOD DATA
    ============================================================ */
    const MODS = [
      {
        id: 1,
        title: "Convergence — Grand Overhaul",
        version: "v3.2.1",
        game: "Elden Ring",
        category: "overhaul",
        description: "A sweeping overhaul of the Lands Between, adding 15 new classes, 200+ spells, and reimagined boss encounters with cinematic flair.",
        author: "Tarnished_Dev",
        downloads: "2.4M",
        rating: 5,
        ratingNum: "9.8",
        featured: true,
        image: "https://images.pexels.com/photos/14201953/pexels-photo-14201953.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 2,
        title: "Ashen Blade Reskin",
        version: "v1.0.4",
        game: "Dark Souls III",
        category: "visual",
        description: "Retextures every weapon with hand-crafted 4K PBR materials, faithfully preserving the grim aesthetic.",
        author: "LordOfCinder",
        downloads: "890K",
        rating: 5,
        ratingNum: "9.5",
        featured: true,
        image: "https://images.pexels.com/photos/10068861/pexels-photo-10068861.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 3,
        title: "Elden Ring: Nightmare Mode",
        version: "v2.0.0",
        game: "Elden Ring",
        category: "gameplay",
        description: "Remixed enemy placements, aggressive AI, and punishing new health thresholds for the truly Tarnished.",
        author: "GraceSeeker",
        downloads: "1.1M",
        rating: 4,
        ratingNum: "8.9",
        featured: false,
        image: "https://images.pexels.com/photos/25755/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 4,
        title: "Bloodborne Combat Port",
        version: "v0.9.2",
        game: "Dark Souls III",
        category: "gameplay",
        description: "Ports the Bloodborne aggressive-dodge system and rally mechanic into Dark Souls III's engine.",
        author: "PaleBloodHunter",
        downloads: "765K",
        rating: 4,
        ratingNum: "8.7",
        featured: false,
        image: "https://images.pexels.com/photos/10068847/pexels-photo-10068847.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 5,
        title: "Cinematic Gore FX",
        version: "v1.3.0",
        game: "Demon's Souls",
        category: "visual",
        description: "Ultra-realistic particle effects for dismemberment, blood, and fire with next-gen shader quality.",
        author: "OldMonkFollower",
        downloads: "430K",
        rating: 4,
        ratingNum: "8.4",
        featured: false,
        image: "https://images.pexels.com/photos/10068866/pexels-photo-10068866.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 6,
        title: "Sacred Rune — UI Overhaul",
        version: "v2.1.3",
        game: "Elden Ring",
        category: "visual",
        description: "A complete HUD and menu redesign inspired by premium fantasy game interfaces, preserving every stat element.",
        author: "RoundTableMod",
        downloads: "1.8M",
        rating: 5,
        ratingNum: "9.6",
        featured: false,
        image: "https://images.pexels.com/photos/31595409/pexels-photo-31595409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 7,
        title: "The Sunlit Realm Expansion",
        version: "v1.0.0",
        game: "Elden Ring",
        category: "overhaul",
        description: "Fan-made DLC adding the Sunlit Realm region, 4 bosses, 30 weapons, and a branching quest line.",
        author: "AldrichFaithful",
        downloads: "620K",
        rating: 5,
        ratingNum: "9.3",
        featured: false,
        image: "https://images.pexels.com/photos/10068863/pexels-photo-10068863.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 8,
        title: "Seamless Co-Op Extended",
        version: "v1.8.5",
        game: "Elden Ring",
        category: "gameplay",
        description: "Extends Seamless Co-Op with persistent summoning, shared loot, and cross-area boss assistance.",
        author: "LandsBetweenCrew",
        downloads: "3.2M",
        rating: 5,
        ratingNum: "9.9",
        featured: false,
        image: "https://images.pexels.com/photos/350784/pexels-photo-350784.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 9,
        title: "Artorias the Abysswalker",
        version: "v1.1.0",
        game: "Dark Souls",
        category: "overhaul",
        description: "A dedicated Artorias questline expansion revisiting the Abyss with new lore, boss phases, and cutscenes.",
        author: "SirAlonneMod",
        downloads: "540K",
        rating: 4,
        ratingNum: "8.8",
        featured: false,
        image: "https://images.pexels.com/photos/10068865/pexels-photo-10068865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 10,
        title: "Weapon Arts Unlocked",
        version: "v3.0.0",
        game: "Elden Ring",
        category: "gameplay",
        description: "Unlocks all weapon arts across all weapon classes, allowing custom Ashes of War combinations previously impossible.",
        author: "SmithingMaster",
        downloads: "980K",
        rating: 4,
        ratingNum: "9.0",
        featured: false,
        image: "https://images.pexels.com/photos/10068852/pexels-photo-10068852.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 11,
        title: "Fog of War Redux",
        version: "v1.4.2",
        game: "Dark Souls III",
        category: "gameplay",
        description: "Rebalances fog gates and invasion mechanics for authentic challenge and high-stakes multiplayer encounters.",
        author: "InvaderGhost",
        downloads: "310K",
        rating: 3,
        ratingNum: "7.8",
        featured: false,
        image: "https://images.pexels.com/photos/14201953/pexels-photo-14201953.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 12,
        title: "Ultra Texture Pack 4K",
        version: "v5.0.1",
        game: "Elden Ring",
        category: "visual",
        description: "Full 4K retexture of all environments, armor sets, and NPC models. AI-upscaled and hand-corrected.",
        author: "ArtisanTarnished",
        downloads: "2.1M",
        rating: 5,
        ratingNum: "9.7",
        featured: false,
        image: "https://images.pexels.com/photos/10068861/pexels-photo-10068861.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 13,
        title: "Chalice Dungeon Revived",
        version: "v2.3.0",
        game: "Bloodborne",
        category: "overhaul",
        description: "Expands Chalice Dungeons with 50 new procedural layouts, rare boss encounters, and hidden lore rooms.",
        author: "HuntersDream",
        downloads: "445K",
        rating: 4,
        ratingNum: "8.6",
        featured: false,
        image: "https://images.pexels.com/photos/25755/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 14,
        title: "Ancient Dragon Revamp",
        version: "v1.0.6",
        game: "Elden Ring",
        category: "overhaul",
        description: "Complete overhaul of all dragon encounters with multi-phase battles, lore dialogue, and new move sets.",
        author: "DragonCultist",
        downloads: "720K",
        rating: 5,
        ratingNum: "9.2",
        featured: false,
        image: "https://images.pexels.com/photos/10068847/pexels-photo-10068847.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 15,
        title: "True Color HDR Filter",
        version: "v1.2.0",
        game: "Demon's Souls",
        category: "visual",
        description: "Reshade preset delivering accurate HDR tonemapping, ACES color grading and cinematic grain overlay.",
        author: "Boletaria_Art",
        downloads: "390K",
        rating: 4,
        ratingNum: "8.3",
        featured: false,
        image: "https://images.pexels.com/photos/31595409/pexels-photo-31595409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      },
      {
        id: 16,
        title: "Phantom Blade Dual Wield",
        version: "v2.2.0",
        game: "Dark Souls III",
        category: "gameplay",
        description: "Implements a fully functional dual-wield stance system with unique animations and parry mechanics.",
        author: "TwinBladesArtorias",
        downloads: "855K",
        rating: 5,
        ratingNum: "9.1",
        featured: false,
        image: "https://images.pexels.com/photos/10068863/pexels-photo-10068863.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
      }
    ];

    /* ============================================================
       RENDER MOD CARDS
    ============================================================ */
    function renderStars(count, max = 5) {
      let html = '<div class="card-rating-stars" aria-hidden="true">';
      for (let i = 1; i <= max; i++) {
        html += `<svg class="star ${i <= count ? 'filled' : ''}" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
      }
      html += '</div>';
      return html;
    }

    function renderCard(mod, index) {
      const isFeatured = mod.featured;
      const delay = (index * 0.06).toFixed(2);

      const categoryColors = {
        overhaul: '#c9a84c',
        gameplay: '#8a9fb5',
        visual: '#a07ab5',
      };
      const catColor = categoryColors[mod.category] || '#c9a84c';

      return `
        <article
          class="mod-card${isFeatured ? ' featured' : ''}"
          data-category="${mod.category}"
          style="animation: float-slow ${3.5 + (index % 4) * 0.5}s ease-in-out ${delay}s infinite;"
          tabindex="0"
          role="article"
          aria-label="Mod: ${mod.title}"
        >
          <!-- Thumbnail -->
          <div class="card-thumb">
            <img
              src="${mod.image}"
              alt="${mod.title} thumbnail"
              loading="lazy"
              decoding="async"
            />
            <div class="card-thumb-overlay" aria-hidden="true"></div>

            <!-- Top bar -->
            <div class="card-thumb-top">
              ${isFeatured
                ? `<div class="featured-badge">Editor's Pick</div>`
                : `<div class="card-game-tag">${mod.game}</div>`
              }
              <div class="card-status-dot" title="Active mod" aria-label="Active"></div>
            </div>

            <!-- Bottom stats -->
            <div class="card-thumb-bottom">
              <div class="card-stat">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                ${mod.downloads}
              </div>
              <div class="card-stat-divider" aria-hidden="true"></div>
              <div class="card-stat">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ${mod.ratingNum}
              </div>
              ${isFeatured ? `<div class="card-stat-divider" aria-hidden="true"></div><div class="card-stat">${mod.game}</div>` : ''}
            </div>
          </div>

          <!-- Body -->
          <div class="card-body">
            <div class="card-header-row">
              <h3 class="card-title">${mod.title}</h3>
              <span class="card-version" aria-label="Version ${mod.version}">${mod.version}</span>
            </div>
            <p class="card-description">${mod.description}</p>

            <div class="card-footer">
              <div class="card-author">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                ${mod.author}
              </div>
              <div class="card-rating" aria-label="Rating: ${mod.ratingNum} out of 10">
                ${renderStars(mod.rating)}
                <span class="card-rating-num">${mod.ratingNum}</span>
              </div>
            </div>
          </div>

          <!-- Download button -->
          <button class="card-download-btn" aria-label="Download ${mod.title}" data-tooltip="Download">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </article>
      `;
    }

    function renderGrid(filter = 'all') {
      const grid = document.getElementById('mod-grid');
      const filtered = filter === 'all' ? MODS : MODS.filter(m => m.category === filter);
      document.getElementById('mod-count').textContent = filtered.length;

      // Insert section dividers
      const featured = filtered.filter(m => m.featured);
      const regular = filtered.filter(m => !m.featured);

      let html = '';

      if (featured.length > 0) {
        html += featured.map((m, i) => renderCard(m, i)).join('');
      }

      if (regular.length > 0) {
        if (featured.length > 0) {
          html += `
            <div style="grid-column: 1 / -1;">
              <div class="section-divider">
                <div class="section-divider-line"></div>
                <div class="section-divider-label">
                  <svg viewBox="0 0 10 10" aria-hidden="true"><polygon points="5,0 10,10 0,10"/></svg>
                  All Modifications
                  <svg viewBox="0 0 10 10" aria-hidden="true"><polygon points="5,10 10,0 0,0"/></svg>
                </div>
                <div class="section-divider-line"></div>
              </div>
            </div>
          `;
        }
        html += regular.map((m, i) => renderCard(m, i + featured.length)).join('');
      }

      grid.innerHTML = html;
    }

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderGrid(tab.dataset.filter);
      });
    });

    // Initial render
    renderGrid('all');

    /* ============================================================
       PARTICLE / FOG BACKGROUND SYSTEM
    ============================================================ */
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    // Settings object (configurable)
    const BG_SETTINGS = {
      particleCount: 120,
      speed: 0.4,
      glowIntensity: 0.6,
      opacity: 0.7,
      particleSize: 1.6,
    };

    let particles = [];
    let animFrame;
    let W, H;

    function resizeCanvas() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    // Particle types
    const PARTICLE_TYPES = ['ember', 'dust', 'fog'];

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.type = PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)];
        this.x = Math.random() * W;
        this.y = initial ? Math.random() * H : H + Math.random() * 60;

        if (this.type === 'ember') {
          this.size = (0.8 + Math.random() * 1.8) * BG_SETTINGS.particleSize;
          this.baseOpacity = (0.4 + Math.random() * 0.6) * BG_SETTINGS.opacity;
          this.color = Math.random() > 0.5
            ? `rgba(201, 168, 76, ${this.baseOpacity})`
            : `rgba(226, 196, 122, ${this.baseOpacity})`;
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
          // fog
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

        if (this.y < -this.size * 4 || this.life > this.maxLife) {
          this.reset(false);
        }
      }

      draw(t) {
        const flicker = Math.sin(t * this.twinkleSpeed * 60 + this.twinkleOffset);
        const alpha = this.baseOpacity * (0.7 + 0.3 * flicker);
        const lifeRatio = this.life / this.maxLife;
        const fadeIn = Math.min(lifeRatio * 10, 1);
        const fadeOut = 1 - Math.max(0, (lifeRatio - 0.8) * 5);
        const finalAlpha = alpha * fadeIn * fadeOut;

        if (this.type === 'ember') {
          ctx.save();
          if (this.glowR > 0) {
            const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.glowR);
            grd.addColorStop(0, `rgba(201, 168, 76, ${finalAlpha * 0.18 * BG_SETTINGS.glowIntensity})`);
            grd.addColorStop(1, 'rgba(201, 168, 76, 0)');
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.glowR, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();
          }
          ctx.globalAlpha = finalAlpha;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (this.type === 'dust') {
          ctx.save();
          ctx.globalAlpha = finalAlpha;
          const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
          grd.addColorStop(0, `rgba(201, 168, 76, 1)`);
          grd.addColorStop(1, 'rgba(201, 168, 76, 0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // fog
          ctx.save();
          ctx.globalAlpha = finalAlpha;
          const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
          grd.addColorStop(0, 'rgba(138, 110, 46, 0.4)');
          grd.addColorStop(0.5, 'rgba(90, 70, 30, 0.15)');
          grd.addColorStop(1, 'rgba(10, 10, 12, 0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < BG_SETTINGS.particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function rebuildParticles() {
      // Smoothly update without full reset
      const diff = BG_SETTINGS.particleCount - particles.length;
      if (diff > 0) {
        for (let i = 0; i < diff; i++) particles.push(new Particle());
      } else if (diff < 0) {
        particles.splice(0, -diff);
      }
      // Update each particle's speed/size multipliers dynamically
      particles.forEach(p => p.reset(true));
    }

    let lastTime = 0;

    function animate(ts) {
      animFrame = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, W, H);

      // Subtle gradient wash at bottom
      const wash = ctx.createLinearGradient(0, H * 0.6, 0, H);
      wash.addColorStop(0, 'rgba(10,10,12,0)');
      wash.addColorStop(1, 'rgba(10,10,12,0.35)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, W, H);

      const t = ts;
      particles.forEach(p => {
        p.update(t);
        p.draw(t);
      });

      lastTime = ts;
    }

    /* ============================================================
       SETTINGS PANEL CONTROLS
    ============================================================ */
    const toggleBtn = document.getElementById('settings-toggle');
    const dropdown = document.getElementById('settings-dropdown');

    toggleBtn.addEventListener('click', () => {
      const isOpen = dropdown.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen.toString());
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.settings-panel')) {
        dropdown.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    function bindControl(id, valId, settingKey, min, max, factor) {
      const slider = document.getElementById(id);
      const valEl = document.getElementById(valId);

      slider.addEventListener('input', () => {
        const raw = parseInt(slider.value);
        const mapped = (raw / 10 * factor).toFixed(1);
        BG_SETTINGS[settingKey] = parseFloat(mapped);
        valEl.textContent = mapped;
        // Soft rebuild
        particles.forEach(p => p.reset(true));
        rebuildParticles();
      });
    }

    // count
    document.getElementById('ctrl-count').addEventListener('input', function() {
      BG_SETTINGS.particleCount = parseInt(this.value);
      document.getElementById('val-count').textContent = this.value;
      rebuildParticles();
    });

    bindControl('ctrl-speed', 'val-speed', 'speed', 1, 20, 1);
    bindControl('ctrl-glow', 'val-glow', 'glowIntensity', 1, 20, 1);
    bindControl('ctrl-opacity', 'val-opacity', 'opacity', 1, 20, 1);
    bindControl('ctrl-size', 'val-size', 'particleSize', 1, 20, 0.8);

    /* ============================================================
       SEARCH FILTER
    ============================================================ */
    document.querySelector('.nav-search input').addEventListener('input', function() {
      const q = this.value.toLowerCase().trim();
      const activeFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
      const base = activeFilter === 'all' ? MODS : MODS.filter(m => m.category === activeFilter);
      const filtered = q ? base.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.game.toLowerCase().includes(q) ||
        m.author.toLowerCase().includes(q)
      ) : base;

      document.getElementById('mod-count').textContent = filtered.length;

      // Rebuild grid manually
      const grid = document.getElementById('mod-grid');
      grid.innerHTML = filtered.map((m, i) => renderCard(m, i)).join('');
    });

    /* ============================================================
       INIT
    ============================================================ */
    resizeCanvas();
    initParticles();
    requestAnimationFrame(animate);
