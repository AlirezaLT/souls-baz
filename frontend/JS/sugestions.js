        /* ============================================
           MODULE: Particle System — Ember & Ash
        ============================================ */
        const ParticleSystem = (() => {
            const canvas = document.getElementById('particleCanvas');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let animationId;
            let width, height;

            function resize() {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            }

            class Particle {
                constructor() {
                    this.reset();
                }

                reset() {
                    this.x = Math.random() * width;
                    this.y = height + Math.random() * 100;
                    this.size = Math.random() * 2.5 + 0.5;
                    this.speedY = -(Math.random() * 0.8 + 0.2);
                    this.speedX = (Math.random() - 0.5) * 0.3;
                    this.opacity = Math.random() * 0.5 + 0.1;
                    this.fadeRate = Math.random() * 0.002 + 0.001;
                    this.wobble = Math.random() * Math.PI * 2;
                    this.wobbleSpeed = Math.random() * 0.02 + 0.005;
                    this.wobbleAmp = Math.random() * 0.5 + 0.1;

                    // Color variation: orange embers, golden ash, warm dust
                    const colorType = Math.random();
                    if (colorType < 0.4) {
                        // Orange ember
                        this.r = 201;
                        this.g = 120 + Math.floor(Math.random() * 48);
                        this.b = 30 + Math.floor(Math.random() * 30);
                    } else if (colorType < 0.75) {
                        // Golden ash
                        this.r = 201;
                        this.g = 168;
                        this.b = 76;
                    } else {
                        // Warm white dust
                        this.r = 200 + Math.floor(Math.random() * 32);
                        this.g = 190 + Math.floor(Math.random() * 30);
                        this.b = 170 + Math.floor(Math.random() * 30);
                    }
                }

                update() {
                    this.wobble += this.wobbleSpeed;
                    this.x += this.speedX + Math.sin(this.wobble) * this.wobbleAmp;
                    this.y += this.speedY;
                    this.opacity -= this.fadeRate;

                    if (this.opacity <= 0 || this.y < -20) {
                        this.reset();
                    }
                }

                draw() {
                    ctx.save();
                    ctx.globalAlpha = this.opacity;
                    ctx.fillStyle = `rgb(${this.r}, ${this.g}, ${this.b})`;
                    ctx.shadowBlur = this.size * 4;
                    ctx.shadowColor = `rgba(${this.r}, ${this.g}, ${this.b}, ${this.opacity * 0.5})`;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            }

            function init() {
                resize();
                const count = Math.min(Math.floor(width * height / 15000), 80);
                particles = [];
                for (let i = 0; i < count; i++) {
                    const p = new Particle();
                    p.y = Math.random() * height; // Spread initially
                    particles.push(p);
                }
                animate();
            }

            function animate() {
                ctx.clearRect(0, 0, width, height);
                particles.forEach(p => {
                    p.update();
                    p.draw();
                });
                animationId = requestAnimationFrame(animate);
            }

            window.addEventListener('resize', () => {
                resize();
            });

            return { init };
        })();

        /* ============================================
           MODULE: Form Handler
        ============================================ */
        const FormHandler = (() => {
            // ========================================
            // BOT INTEGRATION CONFIG
            // Replace these with actual values when connecting
            // ========================================
            const CONFIG = {
                // Bale Bot API Configuration
                BOT_TOKEN: '1809362229:49X0bcbJiGhMHuhmXGwwGnF6XJrq1NC5lyo',       // Replace with your Bale bot token
                CHAT_ID: '1468834292',                 // Replace with target chat ID
                API_BASE_URL: 'https://tapi.bale.ai/bot$token/sendMessage?chat_id=$chat_id&text=',     // Bale Bot API base URL

                // Backend endpoint (if using custom backend)
                BACKEND_URL: 'https://tapi.bale.ai/bot$token/sendMessage?chat_id=$chat_id&text=',

                // Configuration flags
                USE_BOT_DIRECT: true,    // Set true to send directly to Bale Bot
                USE_BACKEND: true,       // Set true to use custom backend
            };

            const form = document.getElementById('suggestionForm');
            const submitBtn = document.getElementById('submitBtn');
            const successMsg = document.getElementById('successMessage');
            const errorMsg = document.getElementById('errorMessage');

            const fields = {
                username: {
                    el: document.getElementById('username'),
                    errorEl: document.getElementById('usernameError'),
                    validate: (val) => val.trim().length >= 2
                },
                phone: {
                    el: document.getElementById('phone'),
                    errorEl: document.getElementById('phoneError'),
                    validate: (val) => /^[\d\s\-+()]{7,15}$/.test(val.trim())
                },
                description: {
                    el: document.getElementById('description'),
                    errorEl: document.getElementById('descriptionError'),
                    validate: (val) => val.trim().length >= 5
                }
            };

            function init() {
                form.addEventListener('submit', handleSubmit);

                // Real-time validation on blur
                Object.values(fields).forEach(field => {
                    field.el.addEventListener('blur', () => validateField(field));
                    field.el.addEventListener('input', () => {
                        if (field.el.classList.contains('invalid')) {
                            validateField(field);
                        }
                    });
                });
            }

            function validateField(field) {
                const isValid = field.validate(field.el.value);
                field.el.classList.toggle('invalid', !isValid);
                field.errorEl.classList.toggle('show', !isValid);
                return isValid;
            }

            function validateAll() {
                let allValid = true;
                Object.values(fields).forEach(field => {
                    if (!validateField(field)) {
                        allValid = false;
                    }
                });
                return allValid;
            }

            async function handleSubmit(e) {
                e.preventDefault();

                // Hide previous messages
                successMsg.classList.remove('visible');
                errorMsg.classList.remove('visible');

                // Validate
                if (!validateAll()) return;

                // Gather data
                const data = {
                    username: fields.username.el.value.trim(),
                    phone: fields.phone.el.value.trim(),
                    description: fields.description.el.value.trim(),
                    timestamp: new Date().toISOString()
                };

                // Set loading state
                setLoading(true);

                try {
                    let success = false;

                    // ================================
                    // METHOD 1: Direct Bale Bot API
                    // ================================
                    if (CONFIG.USE_BOT_DIRECT) {
                        success = await sendToBaleBot(data);
                    }

                    // ================================
                    // METHOD 2: Custom Backend
                    // ================================
                    else if (CONFIG.USE_BACKEND) {
                        success = await sendToBackend(data);
                    }

                    // ================================
                    // METHOD 3: Demo Mode (no backend)
                    // ================================
                    else {
                        // Simulate API call for demo
                        await simulateDelay(1500);
                        success = true;
                        console.log('📨 Form Data (Demo Mode):', data);
                    }

                    if (success) {
                        showSuccess();
                        form.reset();
                        // Clear any validation states
                        Object.values(fields).forEach(field => {
                            field.el.classList.remove('invalid');
                            field.errorEl.classList.remove('show');
                        });
                    } else {
                        showError();
                    }

                } catch (error) {
                    console.error('Submission error:', error);
                    showError();
                } finally {
                    setLoading(false);
                }
            }

            // ========================================
            // Bale Bot API Integration
            // ========================================
            async function sendToBaleBot(data) {
                const message = formatMessage(data);
                const url = `${CONFIG.API_BASE_URL}${CONFIG.BOT_TOKEN}/sendMessage`;

                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        chat_id: CONFIG.CHAT_ID,
                        text: message,
                        parse_mode: 'HTML'
                    })
                });

                if (!response.ok) {
                    throw new Error(`Bale API Error: ${response.status}`);
                }

                const result = await response.json();
                return result.ok === true;
            }

            // ========================================
            // Custom Backend Integration
            // ========================================
            async function sendToBackend(data) {
                const response = await fetch(CONFIG.BACKEND_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        // 'Authorization': 'Bearer YOUR_AUTH_TOKEN', // If needed
                    },
                    body: JSON.stringify(data)
                });

                if (!response.ok) {
                    throw new Error(`Backend Error: ${response.status}`);
                }

                const result = await response.json();
                return result.success === true;
            }

            // ========================================
            // Message Formatter
            // ========================================
            function formatMessage(data) {
                return `🛡 <b>پیشنهاد جدید - SoulsBaz</b>\n\n` +
                       `👤 <b>نام کاربری:</b> ${escapeHtml(data.username)}\n` +
                       `📱 <b>شماره تماس:</b> ${escapeHtml(data.phone)}\n` +
                       `📝 <b>توضیحات:</b>\n${escapeHtml(data.description)}\n\n` +
                       `🕐 <b>زمان:</b> ${new Date(data.timestamp).toLocaleString('fa-IR')}`;
            }

            function escapeHtml(text) {
                const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
                return text.replace(/[&<>"']/g, m => map[m]);
            }

            // ========================================
            // UI Helpers
            // ========================================
            function setLoading(loading) {
                submitBtn.classList.toggle('loading', loading);
                submitBtn.disabled = loading;
            }

            function showSuccess() {
                successMsg.classList.add('visible');
                errorMsg.classList.remove('visible');
            }

            function showError() {
                errorMsg.classList.add('visible');
                successMsg.classList.remove('visible');
            }

            function simulateDelay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }

            return { init };
        })();

        /* ============================================
           MODULE: Mobile Navigation
        ============================================ */
        function toggleMobileMenu() {
            const navLinks = document.getElementById('navLinks');
            navLinks.classList.toggle('mobile-open');
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const navLinks = document.getElementById('navLinks');
            const menuBtn = document.querySelector('.mobile-menu-btn');
            if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
                navLinks.classList.remove('mobile-open');
            }
        });

        /* ============================================
           INITIALIZATION
        ============================================ */
        document.addEventListener('DOMContentLoaded', () => {
            ParticleSystem.init();
            FormHandler.init();
        });
        document.getElementById('suggestionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('username').value || 'ناشناس';
    const phone = document.getElementById('phone').value || 'ندارد';
    const msg = document.getElementById('description').value.trim();
    
    if(!msg) {
        alert('⚠️ لطفاً پیام خود را وارد کنید!');
        return;
    }
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;
    btnText.textContent = 'در حال ارسال...';
    submitBtn.disabled = true;
    
    try {
        const res = await fetch('send.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name, phone, message: msg})
        });
        
        const data = await res.json();
        
        if(res.ok && data.status === 'OK') {
            document.getElementById('successMessage').style.display = 'flex';
            document.getElementById('username').value = '';
            document.getElementById('phone').value = '';
            document.getElementById('description').value = '';
            
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
            }, 5000);
        } else {
            throw new Error('خطا در ارسال');
        }
    } catch(e) {
        document.getElementById('errorMessage').style.display = 'flex';
        setTimeout(() => {
            document.getElementById('errorMessage').style.display = 'none';
        }, 5000);
    } finally {
        btnText.textContent = originalText;
        submitBtn.disabled = false;
    }
});