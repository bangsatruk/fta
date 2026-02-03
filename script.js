// ========================================
// FACELESS TIKTOK AFFILIATE - JAVASCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    initCountdown();
    initFAQ();
    initMobileStickyCTA();
    initSmoothScroll();
});

// ========================================
// COUNTDOWN TIMER (1 hour HH:MM:SS format)
// ========================================
function initCountdown() {
    let totalSeconds = 1 * 60 * 60; // 1 hour in seconds

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const hoursFinalEl = document.getElementById('hours-final');
    const minutesFinalEl = document.getElementById('minutes-final');
    const secondsFinalEl = document.getElementById('seconds-final');

    function updateDisplay() {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        const hrsStr = hrs.toString().padStart(2, '0');
        const minsStr = mins.toString().padStart(2, '0');
        const secsStr = secs.toString().padStart(2, '0');

        if (hoursEl) hoursEl.textContent = hrsStr;
        if (minutesEl) minutesEl.textContent = minsStr;
        if (secondsEl) secondsEl.textContent = secsStr;
        if (hoursFinalEl) hoursFinalEl.textContent = hrsStr;
        if (minutesFinalEl) minutesFinalEl.textContent = minsStr;
        if (secondsFinalEl) secondsFinalEl.textContent = secsStr;
    }

    function countdown() {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateDisplay();
        } else {
            // Reset to 1 hour when reaches 0 (for demo purposes)
            totalSeconds = 1 * 60 * 60;
            updateDisplay();
        }
    }

    // Initial display
    updateDisplay();

    // Update every second
    setInterval(countdown, 1000);
}

// ========================================
// FAQ ACCORDION
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ========================================
// MOBILE STICKY CTA
// ========================================
function initMobileStickyCTA() {
    const stickyCTA = document.getElementById('mobile-sticky');
    const hero = document.getElementById('hero');

    if (!stickyCTA || !hero) return;

    function checkScroll() {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight;

        // Show sticky CTA after scrolling past hero section
        if (window.scrollY > heroBottom - 200) {
            stickyCTA.classList.add('visible');
        } else {
            stickyCTA.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// ANIMATIONS ON SCROLL (Optional enhancement)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatableElements = document.querySelectorAll(
        '.problem-card, .solution-card, .module-item, .bonus-card, .faq-item'
    );

    animatableElements.forEach(el => observer.observe(el));
}
