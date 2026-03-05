/**
 * ALTORA | AÉRO QUÉBEC - Lógica de Ingeniería Pro
 * 1. IntersectionObserver (Animaciones al scroll)
 * 2. Portfolio Slider (Antes/Después)
 * 3. Exit Intent Pop-up
 * 4. Formulario de Contacto
 * 5. Header dinámico
 * 6. Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. ANIMACIONES AL SCROLL (IntersectionObserver)
    // ==========================================
    const animatedSections = document.querySelectorAll('.animate-section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Delay escalonado para efecto cascada
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                sectionObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedSections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================
    // 2. PORTFOLIO SLIDER (Antes/Después)
    // ==========================================
    const sliders = document.querySelectorAll('.portfolio-slider');
    
    sliders.forEach(slider => {
        const range = slider.querySelector('.portfolio-range');
        const beforeImg = slider.querySelector('.portfolio-before');
        const divider = slider.querySelector('.portfolio-divider');

        if (range && beforeImg && divider) {
            range.addEventListener('input', (e) => {
                const value = e.target.value;
                beforeImg.style.clipPath = `inset(0 0 0 ${value}%)`;
                divider.style.left = `${value}%`;
            });
        }
    });

    // ==========================================
    // 3. HEADER DINÁMICO
    // ==========================================
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });

    // ==========================================
    // 4. MOBILE MENU
    // ==========================================
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Cerrar menu al hacer click en un enlace
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ==========================================
    // 5. SMOOTH SCROLL para anclas
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                // Cerrar exit popup si está abierto
                const exitPopup = document.getElementById('exit-popup');
                if (exitPopup) {
                    exitPopup.classList.remove('show');
                    setTimeout(() => exitPopup.classList.add('hidden'), 400);
                }

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // 6. EXIT INTENT POP-UP
    // ==========================================
    const exitPopup = document.getElementById('exit-popup');
    const exitPopupClose = document.getElementById('exit-popup-close');
    const exitPopupCta = document.getElementById('exit-popup-cta');
    let exitShown = false;

    // Detectar intención de salida (solo desktop)
    document.addEventListener('mouseout', (e) => {
        if (!e.relatedTarget && !exitShown && e.clientY < 5) {
            exitShown = true;
            showExitPopup();
        }
    });

    function showExitPopup() {
        if (exitPopup) {
            exitPopup.classList.remove('hidden');
            // Force reflow para la animación
            exitPopup.offsetHeight;
            exitPopup.classList.add('show');
        }
    }

    function closeExitPopup() {
        if (exitPopup) {
            exitPopup.classList.remove('show');
            setTimeout(() => {
                exitPopup.classList.add('hidden');
            }, 400);
        }
    }

    if (exitPopupClose) {
        exitPopupClose.addEventListener('click', closeExitPopup);
    }

    if (exitPopupCta) {
        exitPopupCta.addEventListener('click', closeExitPopup);
    }

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeExitPopup();
    });

    // Cerrar al hacer click fuera
    if (exitPopup) {
        exitPopup.addEventListener('click', (e) => {
            if (e.target === exitPopup) closeExitPopup();
        });
    }

    // ==========================================
    // 7. FORMULARIO DE CONTACTO
    // ==========================================
    const form = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const phone = document.getElementById('form-phone').value.trim();

            // Validación básica
            if (!name || !email || !phone) {
                return;
            }

            // Validación de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return;
            }

            // Simular envío (aquí se conectaría con backend/Formspree/Supabase)
            const submitBtn = document.getElementById('form-submit');
            submitBtn.textContent = 'ENVIANDO...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                // Mostrar mensaje de éxito
                submitBtn.style.display = 'none';
                formSuccess.classList.remove('hidden');
                
                // Reset form
                form.reset();

                console.log('%c ALTORA | Lead Capturado ', 'background: #D4AF37; color: #000; font-weight: bold; padding: 4px;');
                console.log({ name, email, phone });
            }, 1500);
        });
    }

    // ==========================================
    // 8. PARTÍCULAS DORADAS DINÁMICAS (Hero)
    // ==========================================
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('span');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                background: #D4AF37;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                bottom: 0;
                opacity: 0;
                animation: float-particle ${Math.random() * 6 + 6}s ease-in-out infinite;
                animation-delay: ${Math.random() * 6}s;
                pointer-events: none;
            `;
            heroParticles.appendChild(particle);
        }
    }

    // ==========================================
    // CONSOLA PRO
    // ==========================================
    console.log("%c ALTORA | Ingeniería y Desarrollo ", "background: #D4AF37; color: #000; font-weight: bold; padding: 4px;");
    console.log("%c Précision • Excellence • Fiabilité ", "color: #D4AF37; font-style: italic;");

});
