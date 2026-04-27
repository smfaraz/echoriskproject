// Echo Risk Contact Form Handler
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Element Selectors
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('form-message');
    const formControls = document.querySelectorAll('.form-control');
    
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

    // Form Validation Rules
    const validationRules = {
        firstName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'First name must contain only letters and be at least 2 characters'
        },
        lastName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Last name must contain only letters and be at least 2 characters'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            required: false,
            pattern: /^[\+]?[0-9\s\-\(\)]+$/,
            minLength: 10,
            message: 'Please enter a valid phone number'
        },
        company: {
            required: false,
            minLength: 2,
            message: 'Company name must be at least 2 characters'
        },
        service: {
            required: true,
            message: 'Please select a service you\'re interested in'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Message must be at least 10 characters long'
        }
    };

    // Real-time validation
    formControls.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Form submission handler
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                await submitForm();
            }
        });
    }

    // Field validation function
    function validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        const rules = validationRules[fieldName];
        const errorElement = field.parentNode.querySelector('.error-message');

        if (!rules) return true;

        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (rules.required && !fieldValue) {
            isValid = false;
            errorMessage = `${getFieldLabel(fieldName)} is required`;
        }
        // Pattern validation
        else if (fieldValue && rules.pattern && !rules.pattern.test(fieldValue)) {
            isValid = false;
            errorMessage = rules.message;
        }
        // Minimum length validation
        else if (fieldValue && rules.minLength && fieldValue.length < rules.minLength) {
            isValid = false;
            errorMessage = rules.message;
        }

        // Update UI
        if (isValid) {
            field.classList.remove('error');
            field.classList.add('success');
            errorElement.textContent = '';
        } else {
            field.classList.remove('success');
            field.classList.add('error');
            errorElement.textContent = errorMessage;
        }

        return isValid;
    }

    // Full form validation
    function validateForm() {
        let isFormValid = true;

        formControls.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    // Get field label for error messages
    function getFieldLabel(fieldName) {
        const labels = {
            firstName: 'First Name',
            lastName: 'Last Name',
            email: 'Email Address',
            phone: 'Phone Number',
            company: 'Company Name',
            service: 'Service',
            message: 'Message'
        };
        return labels[fieldName] || fieldName;
    }

    // Form submission function
    async function submitForm() {
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Show loading state
        setSubmitButtonState('loading');
        showMessage('Sending your message to Echo Risk...', 'loading');

        try {
            // Simulate API call (replace with your actual endpoint)
            await simulateSubmission(data);
            
            // Success state
            setSubmitButtonState('success');
            showMessage('Thank you! Our Echo Risk team will get back to you within 4 hours.', 'success');
            
            // Reset form after delay
            setTimeout(() => {
                contactForm.reset();
                formControls.forEach(field => {
                    field.classList.remove('error', 'success');
                });
                setSubmitButtonState('default');
                hideMessage();
            }, 3000);

        } catch (error) {
            console.error('Submission error:', error);
            setSubmitButtonState('error');
            showMessage('Oops! Something went wrong. Please try again or contact us directly.', 'error');
            
            setTimeout(() => {
                setSubmitButtonState('default');
            }, 3000);
        }
    }

    // Simulate form submission (replace with actual API call)
    function simulateSubmission(data) {
        return new Promise((resolve, reject) => {
            // Log the form data (replace with actual API call)
            console.log('Echo Risk Contact Form Submission:', data);
            
            // Simulate processing time
            setTimeout(() => {
                // Simulate success (90% success rate)
                if (Math.random() > 0.1) {
                    resolve('Message sent successfully');
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 2000);
        });
    }

    // Submit button state management
    function setSubmitButtonState(state) {
        if (!submitBtn) return;

        submitBtn.classList.remove('loading', 'success', 'error');
        submitBtn.disabled = false;

        switch (state) {
            case 'loading':
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-chart-line fa-spin"></i> Processing...';
                break;
            case 'success':
                submitBtn.classList.add('success');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                break;
            case 'error':
                submitBtn.classList.add('error');
                submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Try Again';
                break;
            default:
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        }
    }

    // Message display functions
    function showMessage(text, type) {
        if (!formMessage) return;

        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Smooth scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function hideMessage() {
        if (!formMessage) return;
        
        formMessage.style.display = 'none';
        formMessage.className = 'form-message';
    }

    // Smooth scrolling for anchor links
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

    // Initialize contact form enhancements
    function initializeEnhancements() {
        // Add focus effects
        formControls.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentNode.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                input.parentNode.classList.remove('focused');
            });
        });

        // Service selection enhancement
        const serviceSelect = document.getElementById('service');
        if (serviceSelect) {
            serviceSelect.addEventListener('change', function() {
                if (this.value === 'risk-analysis') {
                    const messageField = document.getElementById('message');
                    if (messageField && !messageField.value) {
                        messageField.placeholder = 'Tell us about your MSME and what risk analysis insights you need from Echo Risk...';
                    }
                }
            });
        }

        console.log('Echo Risk Contact Form initialized successfully');
    }

    // Initialize all enhancements
    initializeEnhancements();

    // Echo Risk branding console message
    console.log(`
    ███████╗ ██████╗██╗  ██╗ ██████╗   ██████╗ ██╗███████╗██╗  ██╗
    ██╔════╝██╔════╝██║  ██║██╔═══██╗  ██╔══██╗██║██╔════╝██║ ██╔╝
    █████╗  ██║     ███████║██║   ██║  ██████╔╝██║███████╗█████╔╝ 
    ██╔══╝  ██║     ██╔══██║██║   ██║  ██╔══██╗██║╚════██║██╔═██╗ 
    ███████╗╚██████╗██║  ██║╚██████╔╝  ██║  ██║██║███████║██║  ██╗
    ╚══════╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
    
    Contact Form - Professional Business Analysis for MSMEs
    `);
});
