document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // ========================================================================
    // HOMEPAGE 3D/GSAP LOGIC (Protected)
    // ========================================================================
    if (document.body.contains(document.getElementById('content-container'))) {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            const sections = document.querySelectorAll(".content-section");
            sections.forEach((section) => {
                // Ensure section has a trigger point
                gsap.from(section, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        end: "top 50%",
                        scrub: 1,
                    },
                    opacity: 0,
                    y: 50,
                });
            });

            // Navigation highlighting logic
            const navLinks = document.querySelectorAll("nav a");
            sections.forEach(section => {
                ScrollTrigger.create({
                    trigger: section,
                    start: "top center",
                    end: "bottom center",
                    onToggle: self => {
                        if (self.isActive) {
                            const id = section.getAttribute("id");
                            navLinks.forEach(a => a.classList.remove("active"));
                            const activeLink = document.querySelector(`nav a[href*=${id}]`);
                            if(activeLink) {
                                activeLink.classList.add("active");
                            }
                        }
                    }
                });
            });
        }
    }

    // ========================================================================
    // MOBILE NAVIGATION LOGIC (Global)
    // ========================================================================
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navClose = document.querySelector('.mobile-nav-close');
    const mainNav = document.getElementById('main-nav');
    
    if (navToggle && mainNav && navClose) {
        const navLinks = mainNav.querySelectorAll('a');

        navToggle.addEventListener('click', () => {
            mainNav.classList.add('nav-open');
        });

        navClose.addEventListener('click', () => {
            mainNav.classList.remove('nav-open');
        });
        
        // Close nav when a link is clicked 
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('nav-open');
            });
        });
    }

    // ========================================================================
    // ABOUT US PAGE LOGIC (Strictly Protected)
    // ========================================================================
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        let countersAnimated = false;
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersAnimated) {
                countersAnimated = true;
                const statNumbers = document.querySelectorAll('.stat-number[data-target]');
                statNumbers.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    let current = 0;
                    const duration = 2000; 
                    const stepTime = 20;
                    const steps = duration / stepTime;
                    const increment = target / steps;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current);
                            setTimeout(updateCounter, stepTime);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    updateCounter();
                });
            }
        }, { threshold: 0.5 });
        observer.observe(heroStats);
    }

    // ========================================================================
    // CONTACT PAGE LOGIC (Strictly Protected - Guards against line 348 error)
    // ========================================================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('.form-control');
        const submitButton = contactForm.querySelector('[type="submit"]');
        const messageElement = document.getElementById('contactMessage');

        // Check if all primary elements are present before defining helper functions
        if (submitButton && messageElement) {
        
            function validateField(field) {
                const value = field.value.trim();
                let isValid = true;
                let errorMessage = '';

                clearFieldError(field);

                if (field.required && !value) {
                    errorMessage = 'This field is required';
                    isValid = false;
                } else if (field.type === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                } else if (field.name === 'name' && value && value.length < 2) {
                    errorMessage = 'Name must be at least 2 characters';
                    isValid = false;
                } else if (field.name === 'message' && value && value.length < 10) {
                    errorMessage = 'Message must be at least 10 characters';
                    isValid = false;
                }

                if (!isValid) {
                    showFieldError(field, errorMessage);
                }
                return isValid;
            }

            function showFieldError(field, message) {
                field.classList.add('error');
                const errorElement = document.getElementById(field.id + 'Error');
                // *** CRITICAL FIX: Ensure errorElement exists before setting textContent
                if (errorElement) errorElement.textContent = message; 
            }

            function clearFieldError(field) {
                field.classList.remove('error');
                const errorElement = document.getElementById(field.id + 'Error');
                // *** CRITICAL FIX: Ensure errorElement exists before setting textContent
                if (errorElement) errorElement.textContent = '';
            }

            function handleFormSubmit(e) {
                e.preventDefault();
                let isFormValid = true;
                formInputs.forEach(input => {
                    if (!validateField(input)) {
                        isFormValid = false;
                    }
                });

                if (isFormValid) {
                    setLoadingState(true);
                    setTimeout(() => {
                        setLoadingState(false);
                        showMessage('Thank you! Your message has been sent.', 'success');
                        contactForm.reset();
                    }, 1500);
                } else {
                     showMessage('Please fix the errors above.', 'error');
                }
            }

            function setLoadingState(loading) {
                if (loading) {
                    submitButton.disabled = true;
                    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                } else {
                    submitButton.disabled = false;
                    submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                }
            }

            function showMessage(message, type) {
                messageElement.textContent = message;
                messageElement.className = `form-message ${type}`;
                messageElement.style.display = 'block';
                 setTimeout(() => {
                    messageElement.style.display = 'none';
                }, 5000);
            }
            
            // Attach listeners
            formInputs.forEach(input => {
                input.addEventListener('blur', () => validateField(input));
                input.addEventListener('input', () => clearFieldError(input));
            });

            contactForm.addEventListener('submit', handleFormSubmit);
        }
    }

});
