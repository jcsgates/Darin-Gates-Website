document.addEventListener('DOMContentLoaded', () => {
    // Parallax hero on scroll
    const heroBg = document.querySelector('.hero-bg');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const vh = window.innerHeight;
            if (scrollY < vh) {
                heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
                if (scrollIndicator) {
                    scrollIndicator.style.opacity = Math.max(0, 1 - scrollY / (vh * 0.25));
                }
            }
        }, { passive: true });
    }

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle (Basic Implementation)
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
    }

    // Article Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const articles = document.querySelectorAll('.article-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.textContent.trim();

                articles.forEach(article => {
                    const category = article.getAttribute('data-category');

                    if (filterValue === 'All' || category === filterValue) {
                        article.style.display = 'block';
                        // Small timeout to allow transition if we were to add one, 
                        // but mostly to ensure layout reflow happens cleanly.
                        setTimeout(() => {
                            article.classList.add('visible');
                        }, 50);
                    } else {
                        article.style.display = 'none';
                        article.classList.remove('visible');
                    }
                });
            });
        });
    }
});
