document.addEventListener('DOMContentLoaded', () => {

    // 0. Preloader Logic
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('fade-out');

            // Stagger reveal hero content after preloader
            setTimeout(() => {
                revealOnScroll();
            }, 500);
        }
    });

    // 1. Navigation Scroll Effect
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;

            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // 3. Hero Parallax Effect
    const heroImg = document.querySelector('.hero-img');
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        if (heroImg) {
            heroImg.style.transform = `scale(${1 + scroll * 0.0005}) translateY(${scroll * 0.1}px)`;
        }
    });

    // 4. Subtle Mouse Movement Effect for Accent elements
    const accent = document.querySelector('.img-accent');
    if (accent) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.02;
            const y = (e.clientY - window.innerHeight / 2) * 0.02;
            accent.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // 5. Activity Card Hover Micro-animations
    const cards = document.querySelectorAll('.activity-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.icon');
            if (icon) icon.style.transform = 'scale(1.2) rotate(5deg)';
        });
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.icon');
            if (icon) icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // 6. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('open');
            });
        });
    }

    // 8. Wave Animation Speed Control
    const logo = document.querySelector('.logo');
    const waves = document.querySelectorAll('.parallax > use');
    if (logo && waves.length > 0) {
        logo.addEventListener('mouseenter', () => {
            waves.forEach((wave, idx) => {
                wave.style.animationDuration = `${(idx + 1) * 2}s`;
            });
        });
        logo.addEventListener('mouseleave', () => {
            waves.forEach((wave, idx) => {
                wave.style.animationDuration = idx === 0 ? '7s' : idx === 1 ? '10s' : '13s';
            });
        });
    }

    // 9. Custom Smooth Cursor - Starfish Edition (Luxury Detail)
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = `
        <svg viewBox="0 0 512 512" width="40" height="40" fill="currentColor">
            <path d="M495.9 301.2c-15.6-32.6-67.6-65.4-86.4-78.1l-11.4-118c-3.1-32.9-29.8-59-62.8-61.1L285.9 36l-31.5-6.8c-29.4-6.3-59.4 13.6-65.7 43l-6.8 31.5-7.4 49.4c-22.1 14.7-65 49.3-80.6 81.3-17.6 36.2-12.2 79.4 14.1 113.3l85.4 69c-2.8 34.6-21.6 112.9-2 153.4 17.5 36.2 60.1 52.6 97.4 37.4l112.4-45.7c31.3 12.7 101.9 44.5 137.9 26.9 36.2-17.6 46-63 25.1-99.7l-51.4-90.2c27.5-21 78.5-62.6 81.6-97.7z"/>
        </svg>
    `;
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let rotation = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animateCursor = () => {
        // Friction for smooth following
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        // Dynamic rotation based on movement speed/direction
        rotation += (mouseX - cursorX) * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursor.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Cursor interaction with interactive elements
    const interactables = document.querySelectorAll('a, button, .activity-card, .gallery-item');
    interactables.forEach(item => {
        item.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        item.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });

});
