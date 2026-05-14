// =========================================
// AURÉLINE MOTORS — interactions
// =========================================

(() => {
    const navToggle = document.getElementById('navToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    const mainNav = document.getElementById('mainNav');

    // ---- Menu toggle ----
    navToggle.addEventListener('click', () => {
        const isOpen = menuOverlay.classList.toggle('open');
        navToggle.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when clicking any link inside it
    menuOverlay.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            menuOverlay.classList.remove('open');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ---- Nav shadow on scroll ----
    let lastY = 0;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y > 40) {
            mainNav.style.background = 'rgba(8, 8, 8, 0.96)';
            mainNav.style.boxShadow = '0 1px 0 rgba(255,255,255,0.04), 0 12px 32px rgba(0,0,0,0.4)';
        } else {
            mainNav.style.background = 'rgba(10, 10, 10, 0.92)';
            mainNav.style.boxShadow = 'none';
        }
        lastY = y;
    }, { passive: true });

    // ---- Reveal-on-scroll ----
    const revealTargets = document.querySelectorAll(
        '.section-header, .model-card, .feature-overlay, .bespoke-text, .bespoke-media, .heritage-block, .story-card, .config-inner'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings slightly
                const siblings = Array.from(entry.target.parentElement.children).filter(c => c.classList.contains('reveal'));
                const idx = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = `${Math.min(idx, 4) * 0.08}s`;
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealTargets.forEach(el => io.observe(el));

    // ---- Subtle parallax on hero image ----
    const heroImg = document.querySelector('.hero-image');
    if (heroImg) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                heroImg.style.transform = `scale(1.02) translateY(${y * 0.25}px)`;
            }
        }, { passive: true });
    }

    // ---- Smooth-scroll for in-page anchors ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id.length > 1 && document.querySelector(id)) {
                e.preventDefault();
                document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
