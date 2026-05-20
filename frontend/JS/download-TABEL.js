  // ===== Floating Embers =====
    (function createEmbers() {
      const container = document.getElementById('embers');
      const count = 70;

      for (let i = 0; i < count; i++) {
        const ember = document.createElement('div');
        ember.className = 'ember';

        const left = Math.random() * 100;
        const duration = 8 + Math.random() * 14;
        const delay = Math.random() * 5;
        const drift = (Math.random() - 0.5) * 120;
        const size = Math.random() < 0.5 ? 3 : (Math.random() < 0.7 ? 3 : 1);

        ember.style.cssText = `
          left: ${left}%;
          animation-duration: ${duration}s;
          animation-delay: ${delay}s;
          --drift: ${drift}px;
          width: ${size}px;
          height: ${size}px;
          opacity: 0;
        `;

        container.appendChild(ember);
      }
    })();

    // ===== Card Hover Sound Effect (optional visual enhancement) =====
    const cards = document.querySelectorAll('.game-card');

    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
      });

      card.addEventListener('mouseleave', function() {
        this.style.zIndex = '';
      });

      // Keyboard navigation
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.classList.toggle('active');
        }
      });
    });

    // ===== Parallax on mouse move (subtle) =====
    let ticking = false;
    document.addEventListener('mousemove', function(e) {
      if (!ticking) {
        requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 2;
          const y = (e.clientY / window.innerHeight - 0.5) * 2;

          cards.forEach((card, i) => {
            const factor = 0.5;
            const xOffset = x * factor * (i % 2 === 0 ? 1 : -0.8);
            const yOffset = y * factor * 0.5;
            const bg = card.querySelector('.card-bg');
            if (bg) {
              bg.style.transform = `translateX(${xOffset}px) translateY(${yOffset}px)`;
            }
          });

          ticking = false;
        });
        ticking = true;
      }
    });

    // ===== Intersection Observer for entrance animations =====
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const cardIndex = Array.from(cards).indexOf(card);
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, cardIndex * 60);
          cardObserver.unobserve(card);
        }
      });
    }, observerOptions);

    // Initial state for animation
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease';
      cardObserver.observe(card);
    });

    // ===== Particle spawn on card hover =====
    cards.forEach(card => {
      card.addEventListener('mouseenter', function(e) {
        spawnParticles(this);
      });
    });

    function spawnParticles(card) {
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        const x = rect.left + Math.random() * rect.width;
        const y = rect.bottom;
        particle.style.cssText = `
          position: fixed;
          left: ${x}px;
          top: ${y}px;
          width: 2px;
          height: 2px;
          background: #c9a84c;
          border-radius: 50%;
          pointer-events: none;
          z-index: 999;
          opacity: 0.8;
          transition: transform 1.5s ease-out, opacity 1.5s ease-out;
        `;
        document.body.appendChild(particle);
        requestAnimationFrame(() => {
          const drift = (Math.random() - 0.5) * 60;
          particle.style.transform = `translateY(-${40 + Math.random() * 40}px) translateX(${drift}px) scale(0)`;
          particle.style.opacity = '0';
        });
        setTimeout(() => particle.remove(), 1600);
      }
    }

    // ===== Elden Ring ring animation randomizer =====
    const erRing = document.querySelector('.er-ring');
    if (erRing) {
      setInterval(() => {
        const scale = 0.95 + Math.random() * 0.1;
        erRing.style.transform = `scale(${scale})`;
        setTimeout(() => { erRing.style.transform = 'scale(1)'; }, 300);
      }, 3000);
    }