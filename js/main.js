/* ============================================
   EVALUTSIYA - MAIN JAVASCRIPT
   Core functionality and DOM interactions
   ============================================ */

// ============================================
// UTILITY FUNCTIONS
// ============================================

const debounce = (func, delay) => {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
};

const throttle = (func, limit) => {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ============================================
// PRELOADER
// ============================================

class Preloader {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.progressNumber = document.querySelector('.progress-number');
        this.progressFill = document.querySelector('.loading-progress');
        this.currentProgress = 0;
    }

    simulate() {
        const increment = () => {
            if (this.currentProgress < 100) {
                this.currentProgress += Math.random() * 30;
                if (this.currentProgress > 100) this.currentProgress = 100;
                this.update();
                
                if (this.currentProgress < 100) {
                    setTimeout(increment, 300 + Math.random() * 700);
                }
            }
        };
        increment();
    }

    update() {
        const rounded = Math.floor(this.currentProgress);
        this.progressNumber.textContent = rounded;
        this.progressFill.style.width = this.currentProgress + '%';
    }

    hide() {
        this.preloader.classList.add('loaded');
    }
}

// Initialize preloader
const preloader = new Preloader();
preloader.simulate();

window.addEventListener('load', () => {
    preloader.currentProgress = 100;
    preloader.update();
    setTimeout(() => preloader.hide(), 500);
});

// ============================================
// NAVIGATION
// ============================================

class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navMenu = document.getElementById('navMenu');
        this.hamburger = document.getElementById('hamburger');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.lastScrollY = 0;
        this.isMenuOpen = false;

        this.init();
    }

    init() {
        // Hamburger menu
        this.hamburger.addEventListener('click', () => this.toggleMenu());
        
        // Close menu when clicking on a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.navigateTo(targetId);
                this.closeMenu();
            });
        });

        // Scroll events
        window.addEventListener('scroll', throttle(() => this.handleScroll(), 50));
        
        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && this.isMenuOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.isMenuOpen ? this.closeMenu() : this.openMenu();
    }

    openMenu() {
        this.navMenu.classList.add('active');
        this.hamburger.classList.add('active');
        this.isMenuOpen = true;
        document.body.classList.add('no-scroll');
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
        this.isMenuOpen = false;
        document.body.classList.remove('no-scroll');
    }

    navigateTo(targetId) {
        const element = document.querySelector(targetId);
        if (element) {
            const offset = 80; // Navbar height
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });
        }
    }

    handleScroll() {
        const scrollY = window.scrollY;
        
        // Add scrolled class
        if (scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        // Update active nav link
        this.updateActiveLink();
        
        this.lastScrollY = scrollY;
    }

    updateActiveLink() {
        let current = '';
        
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('data-section');
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
}

const navigation = new Navigation();

// ============================================
// BUTTONS & INTERACTIONS
// ============================================

class ButtonInteractions {
    constructor() {
        this.buttons = document.querySelectorAll('.magnetic-btn');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => this.magneticEffect(e));
            button.addEventListener('mousemove', (e) => this.magneticEffect(e));
            button.addEventListener('mouseleave', () => this.resetButton(button));
        });
    }

    magneticEffect(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distX = (e.clientX - centerX) * 0.2;
        const distY = (e.clientY - centerY) * 0.2;

        button.style.transform = `translate(${distX}px, ${distY}px)`;
    }

    resetButton(button) {
        button.style.transform = 'translate(0, 0)';
    }
}

new ButtonInteractions();

// ============================================
// SCROLL ANIMATIONS
// ============================================

class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-animate]');
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        this.animateOnScroll();
    }

    animateOnScroll() {
        // Animate elements with class animations
        const elementsToObserve = document.querySelectorAll(
            '.feature-card, .dashboard-card, .testimonial-card, .floating-stats .stat-card, .timeline-item, .performance-item'
        );

        elementsToObserve.forEach(element => {
            this.observer.observe(element);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'none';
                entry.target.offsetHeight; // Trigger reflow
                entry.target.style.animation = '';
            }
        });
    }
}

new ScrollAnimations();

// ============================================
// STAT COUNTER ANIMATION
// ============================================

class StatCounters {
    constructor() {
        this.statCards = document.querySelectorAll('.stat-card');
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.5 }
        );

        this.statCards.forEach(card => this.observer.observe(card));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                this.animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }

    animateCounter(element) {
        const numberElement = element.querySelector('.stat-number');
        const text = numberElement.textContent;
        const match = text.match(/(\d+(?:\.\d+)?)/);
        
        if (!match) return;

        const finalValue = parseFloat(match[1]);
        const duration = 2000;
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(finalValue * progress);
            
            const suffix = text.replace(/\d+(?:\.\d+)?/, '');
            numberElement.innerHTML = `${currentValue}<span>${suffix}</span>`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }
}

new StatCounters();

// ============================================
// PERFORMANCE BARS
// ============================================

class PerformanceBars {
    constructor() {
        this.bars = document.querySelectorAll('.bar-fill');
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.5 }
        );

        this.bars.forEach(bar => this.observer.observe(bar));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const value = entry.target.getAttribute('data-value');
                entry.target.style.setProperty('--bar-width', value + '%');
                entry.target.classList.add('animated');
            }
        });
    }
}

new PerformanceBars();

// ============================================
// TESTIMONIAL SLIDER
// ============================================

class TestimonialSlider {
    constructor() {
        this.carousel = document.getElementById('testimonialsCarousel');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.currentIndex = 0;
        this.cardWidth = 0;

        this.init();
    }

    init() {
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Auto scroll
        this.autoScroll();

        // Update card width on window resize
        window.addEventListener('resize', debounce(() => this.updateCardWidth(), 100));
    }

    updateCardWidth() {
        if (this.cards.length > 0) {
            this.cardWidth = this.cards[0].offsetWidth + 16; // 16px gap
        }
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.scroll();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        this.scroll();
    }

    scroll() {
        this.updateCardWidth();
        if (window.innerWidth >= 768) {
            const scrollAmount = this.currentIndex * this.cardWidth;
            this.carousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    }

    autoScroll() {
        setInterval(() => {
            if (!this.isMouseOver()) {
                this.next();
            }
        }, 5000);
    }

    isMouseOver() {
        return document.querySelector('.testimonials-carousel:hover') !== null;
    }
}

new TestimonialSlider();

// ============================================
// CUSTOM CURSOR (Optional)
// ============================================

class CustomCursor {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.x = e.clientX;
            this.y = e.clientY;
        });
    }
}

// Uncomment to enable custom cursor effects
// new CustomCursor();

// ============================================
// MODAL & OVERLAY HANDLING
// ============================================

class ModalHandler {
    constructor() {
        this.body = document.body;
    }

    open() {
        this.body.classList.add('modal-open');
    }

    close() {
        this.body.classList.remove('modal-open');
    }
}

window.modalHandler = new ModalHandler();

// ============================================
// FORM HANDLING (If needed)
// ============================================

class FormHandler {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }

    init() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted');
    }
}

// new FormHandler();

// ============================================
// KEYBOARD NAVIGATION
// ============================================

class KeyboardNavigation {
    constructor() {
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    handleKeydown(e) {
        // ESC: Close menu
        if (e.key === 'Escape') {
            navigation.closeMenu();
        }

        // Arrow keys for navigation (optional)
        if (e.key === 'ArrowUp') {
            window.scrollBy(0, -100);
        }
        if (e.key === 'ArrowDown') {
            window.scrollBy(0, 100);
        }
    }
}

new KeyboardNavigation();

// ============================================
// PARALLAX EFFECT
// ============================================

class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        window.addEventListener('scroll', throttle(() => this.update(), 10));
    }

    update() {
        this.elements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            const rect = element.getBoundingClientRect();
            const offset = window.scrollY * speed;
            element.style.transform = `translateY(${offset}px)`;
        });
    }
}

// new ParallaxEffect();

// ============================================
// VISIBILITY & PERFORMANCE OPTIMIZATION
// ============================================

class PerformanceOptimizer {
    constructor() {
        // Lazy load images if needed
        this.lazyLoadImages();

        // Disable animations on slow devices
        if (!this.isPerformantDevice()) {
            document.body.classList.add('reduced-motion');
        }
    }

    lazyLoadImages() {
        if ('IntersectionObserver' in window) {
            const images = document.querySelectorAll('img[data-src]');
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.getAttribute('data-src');
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            images.forEach(img => imageObserver.observe(img));
        }
    }

    isPerformantDevice() {
        // Check device capability
        const cores = navigator.hardwareConcurrency || 1;
        const memory = navigator.deviceMemory || 4;
        return cores >= 4 && memory >= 4;
    }
}

new PerformanceOptimizer();

// ============================================
// MOBILE DETECTION
// ============================================

const isMobile = () => /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (isMobile()) {
    document.body.classList.add('is-mobile');
}

// ============================================
// SMOOTH SCROLL POLYFILL
// ============================================

if (!('scrollBehavior' in document.documentElement.style)) {
    console.log('Smooth scroll polyfill loaded');
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Evalutsiya website loaded successfully');
});

// Page visibility API
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});
