/* ============================================
   EVALUTSIYA - ANIMATIONS ENGINE
   Advanced scroll-triggered animations
   ============================================ */

// ============================================
// ANIMATION OBSERVER
// ============================================

class AnimationObserver {
    constructor() {
        this.options = {
            threshold: [0, 0.25, 0.5, 0.75, 1],
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver(
            (entries) => this.observe(entries),
            this.options
        );

        this.animatedElements = new Map();
        this.init();
    }

    init() {
        this.registerAnimations();
        this.observeElements();
    }

    registerAnimations() {
        // Define animation rules
        this.animations = {
            'fade-in': { class: 'animate-fade-in', delay: 0 },
            'slide-up': { class: 'animate-slide-up', delay: 100 },
            'scale-in': { class: 'animate-scale-in', delay: 200 },
            'float': { class: 'animate-float', delay: 0 },
        };
    }

    observeElements() {
        const animatableElements = document.querySelectorAll(
            '.feature-card, .dashboard-card, .testimonial-card, ' +
            '.stat-card, .timeline-item, .performance-item, ' +
            '.experience-title, .section-title'
        );

        animatableElements.forEach((element, index) => {
            this.observer.observe(element);
            this.animatedElements.set(element, {
                isAnimated: false,
                index: index
            });
        });
    }

    observe(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                const elementData = this.animatedElements.get(entry.target);
                if (elementData && !elementData.isAnimated) {
                    this.animateElement(entry.target, elementData);
                    elementData.isAnimated = true;
                }
            }
        });
    }

    animateElement(element, data) {
        // Determine animation type based on element class
        let animationType = 'slide-up';

        if (element.classList.contains('stat-card')) {
            animationType = 'scale-in';
        } else if (element.classList.contains('timeline-item')) {
            animationType = 'fade-in';
        }

        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = `${animationType} 0.8s ease-out forwards`;
        element.style.animationDelay = `${data.index * 50}ms`;
    }
}

// Initialize animation observer
const animationObserver = new AnimationObserver();

// ============================================
// SCROLL REVEAL EFFECT
// ============================================

class ScrollReveal {
    constructor() {
        this.elements = [];
        this.observer = new IntersectionObserver(
            (entries) => this.revealElements(entries),
            { threshold: 0.15 }
        );
        this.init();
    }

    init() {
        // Target elements to reveal
        const revealElements = document.querySelectorAll(
            '.hero-left, .hero-right, .section-title'
        );

        revealElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            this.observer.observe(element);
        });
    }

    revealElements(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'all 0.8s ease-out';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                this.observer.unobserve(entry.target);
            }
        });
    }
}

new ScrollReveal();

// ============================================
// COUNTER ANIMATION
// ============================================

class Counter {
    constructor(element, finalValue, duration = 2000) {
        this.element = element;
        this.finalValue = finalValue;
        this.duration = duration;
        this.startTime = null;
    }

    animate() {
        this.startTime = Date.now();
        this.update();
    }

    update() {
        const elapsed = Date.now() - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        const currentValue = Math.floor(this.finalValue * progress);

        this.element.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(() => this.update());
        }
    }
}

// ============================================
// FLOATING OBJECTS ANIMATION
// ============================================

class FloatingObjectAnimation {
    constructor() {
        this.objects = document.querySelectorAll('.float-obj');
        this.animationData = [
            { duration: 8000, delay: 0 },
            { duration: 7000, delay: 1500 },
            { duration: 9000, delay: 3000 },
            { duration: 8500, delay: 2000 }
        ];
        this.init();
    }

    init() {
        this.objects.forEach((obj, index) => {
            const data = this.animationData[index] || this.animationData[0];
            obj.style.animation = `float ${data.duration}ms ease-in-out infinite`;
            obj.style.animationDelay = `${data.delay}ms`;
        });
    }
}

new FloatingObjectAnimation();

// ============================================
// PARALLAX SCROLL EFFECT
// ============================================

class ParallaxScroll {
    constructor() {
        this.elements = [];
        this.init();
    }

    init() {
        const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
        parallaxElements.forEach(element => {
            this.elements.push({
                element: element,
                speed: parseFloat(element.getAttribute('data-parallax-speed')) || 0.5
            });
        });

        window.addEventListener('scroll', () => this.updateParallax(), { passive: true });
    }

    updateParallax() {
        const scrollY = window.scrollY;

        this.elements.forEach(item => {
            const offset = scrollY * item.speed;
            item.element.style.transform = `translateY(${offset}px)`;
        });
    }
}

// new ParallaxScroll();

// ============================================
// TEXT ANIMATION
// ============================================

class TextAnimation {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        this.observer = new IntersectionObserver(
            (entries) => this.animateText(entries),
            { threshold: 0.5 }
        );
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }

    animateText(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                this.typeWriter(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }

    typeWriter(element) {
        const text = element.textContent;
        element.textContent = '';
        let index = 0;

        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, 50);
            }
        };

        type();
    }
}

// Uncomment to enable text animation
// new TextAnimation('.hero-title');

// ============================================
// GLOW EFFECT ON SCROLL
// ============================================

class GlowEffect {
    constructor() {
        this.glowElements = document.querySelectorAll('.feature-glow, .dashboard-card');
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => this.updateGlow(e));
    }

    updateGlow(e) {
        this.glowElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                element.style.opacity = '1';
                element.style.transform = `translate(${x}px, ${y}px) scale(0.8)`;
            } else {
                element.style.opacity = '0';
            }
        });
    }
}

// new GlowEffect();

// ============================================
// RIPPLE EFFECT
// ============================================

class RippleEffect {
    constructor(selector = 'button') {
        this.elements = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.addEventListener('click', (e) => this.createRipple(e));
        });
    }

    createRipple(event) {
        const element = event.currentTarget;
        const ripple = document.createElement('span');
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
}

// new RippleEffect();

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

class ScrollToTop {
    constructor() {
        this.button = this.createButton();
        window.addEventListener('scroll', () => this.toggleButton());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    createButton() {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'scroll-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #00D9FF 0%, #7C3AED 100%);
            border-radius: 50%;
            color: white;
            border: none;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            z-index: 999;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
        `;
        document.body.appendChild(button);
        return button;
    }

    toggleButton() {
        if (window.scrollY > 300) {
            this.button.style.display = 'flex';
            this.button.style.opacity = '1';
        } else {
            this.button.style.opacity = '0';
            setTimeout(() => {
                if (window.scrollY <= 300) {
                    this.button.style.display = 'none';
                }
            }, 300);
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Uncomment to enable scroll to top button
// new ScrollToTop();

// ============================================
// BLUR REVEAL EFFECT
// ============================================

class BlurReveal {
    constructor() {
        this.elements = document.querySelectorAll('[data-blur-reveal]');
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.style.filter = 'blur(10px)';
            element.style.opacity = '0';

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.transition = 'all 0.8s ease-out';
                        entry.target.style.filter = 'blur(0)';
                        entry.target.style.opacity = '1';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            observer.observe(element);
        });
    }
}

new BlurReveal();

// ============================================
// CURSOR TRACKING
// ============================================

class CursorTracking {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const rotateX = (y - rect.height / 2) / 10;
                const rotateY = (x - rect.width / 2) / 10;

                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    }
}

// Enable 3D tilt effect on cards
new CursorTracking('.feature-card, .dashboard-card');

// ============================================
// STAGGERED ANIMATION
// ============================================

class StaggeredAnimation {
    constructor(selector, delay = 100) {
        this.elements = document.querySelectorAll(selector);
        this.delay = delay;
        this.observer = new IntersectionObserver(
            (entries) => this.stagger(entries),
            { threshold: 0.1 }
        );
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.style.opacity = '0';
            this.observer.observe(element);
        });
    }

    stagger(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease-out';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * this.delay);
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// new StaggeredAnimation('.feature-card', 100);

// ============================================
// PROGRESS BAR ANIMATION
// ============================================

class ProgressBarAnimation {
    constructor() {
        this.bars = document.querySelectorAll('.bar-fill');
        this.observer = new IntersectionObserver(
            (entries) => this.animateBars(entries),
            { threshold: 0.5 }
        );
        this.init();
    }

    init() {
        this.bars.forEach(bar => {
            bar.style.width = '0%';
            this.observer.observe(bar);
        });
    }

    animateBars(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const width = entry.target.getAttribute('data-value') || '100';
                this.animateBar(entry.target, parseInt(width));
                entry.target.classList.add('animated');
            }
        });
    }

    animateBar(element, targetWidth) {
        let currentWidth = 0;
        const duration = 1500;
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            currentWidth = targetWidth * progress;
            element.style.width = currentWidth + '%';

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }
}

new ProgressBarAnimation();

// ============================================
// INITIALIZATION MESSAGE
// ============================================

console.log('%cEvalutsiya - Advanced Animations Engine Loaded', 'color: #00D9FF; font-size: 14px; font-weight: bold;');
