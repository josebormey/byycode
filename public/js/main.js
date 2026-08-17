document.addEventListener('DOMContentLoaded', function() {

    // ============================================================
    // 1. PARTÍCULAS (Canvas)
    // ============================================================
    (function initParticles() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particles-canvas';
        document.body.prepend(canvas);
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        const PARTICLE_COUNT = 70;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2.5 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.4 + 0.05;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > width) this.speedX *= -1;
                if (this.y < 0 || this.y > height) this.speedY *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(122, 208, 255, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(new Particle());
        }

        function drawLines() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(122, 208, 255, ${0.04 * (1 - dist/140)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawLines();
            requestAnimationFrame(animate);
        }
        animate();

        let mouseX = null, mouseY = null;
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            particles.forEach(p => {
                const dx = p.x - mouseX;
                const dy = p.y - mouseY;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    const force = (120 - dist) / 120 * 0.3;
                    p.x += dx * force * 0.02;
                    p.y += dy * force * 0.02;
                }
            });
        });
    })();

    // ============================================================
    // 2. EFECTO DE ESCRITURA (MÁQUINA DE ESCRIBIR)
    // ============================================================
    (function initTyped() {
        const textElement = document.querySelector('.typed-text-content');
        if (!textElement) return;
        const phrases = [
            'Desarrollo web a medida.',
            'Apps de gestión inteligentes.',
            'Automatización industrial con IoT.',
            'DevOps e infraestructura escalable.'
        ];
        let phraseIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 80;
        function type() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500;
            }
            setTimeout(type, typingSpeed);
        }
        type();
    })();

    // ============================================================
    // 3. CONTADORES ANIMADOS (ESTADÍSTICAS)
    // ============================================================
    (function initCounters() {
        const counters = document.querySelectorAll('.numero');
        let started = false;
        function animateCounter(el) {
            const target = parseInt(el.getAttribute('data-count'));
            let current = 0;
            const increment = Math.ceil(target / 60);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    el.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    el.textContent = current;
                }
            }, 30);
        }
        function checkVisibility() {
            const section = document.getElementById('estadisticas');
            if (!section) return;
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100 && !started) {
                started = true;
                counters.forEach(counter => animateCounter(counter));
            }
        }
        window.addEventListener('scroll', checkVisibility);
        window.addEventListener('load', checkVisibility);
    })();

    // ============================================================
    // 4. EFECTO 3D EN TARJETAS (TILT)
    // ============================================================
    (function initTilt() {
        const cards = document.querySelectorAll('.cliente-card, .servicio-card, .portafolio-item, .testimonio-card, .metodologia-item');
        cards.forEach(card => {
            card.classList.add('tilt-card');
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 12;
                const rotateY = (centerX - x) / 12;
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
            });
        });
    })();

    // ============================================================
    // 5. HEADER SCROLL (EFECTO DE SOMBRA)
    // ============================================================
    (function initHeaderScroll() {
        const header = document.querySelector('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    })();

    // ============================================================
    // 6. MENÚ HAMBURGUESA (MÓVIL)
    // ============================================================
    (function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.querySelector('.nav-links');
        if (hamburger && navLinks) {
            hamburger.addEventListener('click', function() {
                this.classList.toggle('active');
                navLinks.classList.toggle('open');
            });
            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('open');
                });
            });
        }
    })();

    // ============================================================
    // 7. FADE-UP (ANIMACIONES AL HACER SCROLL)
    // ============================================================
    (function initFadeUp() {
        const elements = document.querySelectorAll('.fade-up, .fade-up-stagger');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        elements.forEach(el => observer.observe(el));
    })();

    // ============================================================
    // 8. FAQ ACORDEÓN
    // ============================================================
    (function initFaq() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', function() {
                    faqItems.forEach(other => {
                        if (other !== item && other.classList.contains('active')) {
                            other.classList.remove('active');
                        }
                    });
                    item.classList.toggle('active');
                });
            }
        });
    })();

    // ============================================================
    // 9. FORMULARIO DE CONTACTO (CON FETCH)
    // ============================================================
    (function initForm() {
        const form = document.getElementById('contact-form');
        const messageDiv = document.getElementById('form-message');
        if (!form || !messageDiv) return;
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            messageDiv.style.display = 'block';
            messageDiv.className = '';
            messageDiv.textContent = 'Enviando...';
            try {
                const response = await fetch('/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();
                if (response.ok) {
                    messageDiv.className = 'success';
                    messageDiv.textContent = '✅ ¡Mensaje enviado! Te contactaremos en breve.';
                    form.reset();
                } else {
                    messageDiv.className = 'error';
                    messageDiv.textContent = '❌ Error: ' + (result.error || 'Intenta de nuevo.');
                }
            } catch (error) {
                messageDiv.className = 'error';
                messageDiv.textContent = '❌ Error de conexión. Verifica tu internet.';
            }
        });
    })();

    // ============================================================
    // 10. BOTÓN SCROLL TO TOP
    // ============================================================
    (function initScrollTop() {
        const scrollBtn = document.getElementById('scrollToTop');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    })();

    // ============================================================
    // 11. PARALLAX EN EL CARRUSEL (DESACTIVADO PARA EVITAR CONFLICTOS)
    // ============================================================
    (function initParallax() {
        // El parallax está desactivado para no interferir con el carrusel CSS.
        // Si deseas activarlo, asegúrate de aplicar el transform a un wrapper externo
        // y no al contenedor #hero-carousel.
        // const carousel = document.querySelector('#hero-carousel');
        // if (!carousel) return;
        // let scrollY = 0;
        // window.addEventListener('scroll', function() {
        //     scrollY = window.scrollY;
        //     const translateY = scrollY * 0.03;
        //     carousel.style.transform = `translateY(${translateY}px)`;
        // });
    })();

});