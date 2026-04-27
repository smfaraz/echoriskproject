// Echo Risk About Us Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Mobile Navigation
    const mainNav = document.getElementById('main-nav');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const navLinks = mainNav?.querySelectorAll('a');

    // Mobile Navigation Handlers
    if (mobileNavToggle && mainNav && mobileNavClose) {
        mobileNavToggle.addEventListener('click', () => {
            mainNav.classList.add('nav-open');
        });

        mobileNavClose.addEventListener('click', () => {
            mainNav.classList.remove('nav-open');
        });

        navLinks?.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('nav-open');
            });
        });
    }

    // Animated Counter for Statistics
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate counters when they come into view
                if (entry.target.classList.contains('stat-number')) {
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.mission-card, .vision-card, .service-card, .value-card, .stat-card, .timeline-item');
    animateElements.forEach(el => observer.observe(el));

    // Observe stat numbers specifically
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => observer.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add parallax effect to hero section
    const hero = document.querySelector('.about-hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }

    // Add hover effects to cards
    const cards = document.querySelectorAll('.service-card, .value-card, .mission-card, .vision-card, .contact-card, .stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Timeline animation on scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('timeline-animate');
                }, index * 200);
            }
        });
    }, {
        threshold: 0.3
    });

    timelineItems.forEach(item => timelineObserver.observe(item));

    // Add typing effect to hero subtitle
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }

    // Initialize page animations
    function initializeAnimations() {
        // Add animation classes to elements
        const elementsToAnimate = document.querySelectorAll('.mission-card, .vision-card, .service-card, .value-card');
        elementsToAnimate.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;
        });

        // Add scroll progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = '<div class="progress-bar"></div>';
        document.body.appendChild(progressBar);

        // Update progress bar on scroll
        window.addEventListener('scroll', () => {
            const scrollProgress = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            const progressBarElement = document.querySelector('.progress-bar');
            if (progressBarElement) {
                progressBarElement.style.width = `${scrollProgress}%`;
            }
        });

        console.log('Echo Risk About Us page animations initialized');
    }

    // Initialize all functionality
    initializeAnimations();

    // Add CSS for animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        .timeline-animate {
            animation: slideInFromSide 0.8s ease forwards;
        }
        
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            z-index: 9999;
        }
        
        .progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #007bff, #28a745);
            width: 0%;
            transition: width 0.3s ease;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideInFromSide {
            from {
                opacity: 0;
                transform: translateX(-50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .stat-card:hover {
            animation: pulse 0.6s ease;
        }
    `;
    document.head.appendChild(style);

    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
            // Easter egg activated
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = '';
                alert('🎉 Echo Risk Easter Egg Activated! You found our secret!');
            }, 2000);
            konamiCode = [];
        }
    });

    console.log('Echo Risk About Us page loaded successfully');

    // Echo Risk console message
    console.log(`
    ███████╗ ██████╗██╗  ██╗ ██████╗   ██████╗ ██╗███████╗██╗  ██╗
    ██╔════╝██╔════╝██║  ██║██╔═══██╗  ██╔══██╗██║██╔════╝██║ ██╔╝
    █████╗  ██║     ███████║██║   ██║  ██████╔╝██║███████╗█████╔╝ 
    ██╔══╝  ██║     ██╔══██║██║   ██║  ██╔══██╗██║╚════██║██╔═██╗ 
    ███████╗╚██████╗██║  ██║╚██████╔╝  ██║  ██║██║███████║██║  ██╗
    ╚══════╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
    
    About Us - Professional Business Analysis for MSMEs
    `);
});
