/**
 * aapka-lawyer.in - Main JavaScript
 * Interactive functionality for the legal services website
 */

// ===================================
// EmailJS Configuration
// ===================================
// TODO: Replace these with your actual EmailJS credentials
// Get them from: https://dashboard.emailjs.com/
const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',      // Replace with your EmailJS Public Key
    serviceId: 'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
    templateId: 'YOUR_TEMPLATE_ID'     // Replace with your EmailJS Template ID
};

// Initialize EmailJS when the page loads
(function() {
    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
        emailjs.init(EMAILJS_CONFIG.publicKey);
    }
})();

// ===================================
// Global Variables
// ===================================
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopBtn = document.getElementById('scroll-top');
const consultationForm = document.getElementById('consultation-form');
const faqItems = document.querySelectorAll('.faq-item');

// ===================================
// Mobile Navigation
// ===================================
function showMenu() {
    if (navMenu && navToggle) {
        navMenu.classList.add('show');
    }
}

function hideMenu() {
    if (navMenu && navClose) {
        navMenu.classList.remove('show');
    }
}

// Event listeners for mobile menu
if (navToggle) {
    navToggle.addEventListener('click', showMenu);
}

if (navClose) {
    navClose.addEventListener('click', hideMenu);
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hideMenu();
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('show')) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            hideMenu();
        }
    }
});

// ===================================
// Header Scroll Effect
// ===================================
function scrollHeader() {
    if (window.scrollY >= 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', scrollHeader);

// ===================================
// Active Navigation Link
// ===================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (navLink) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ===================================
// Smooth Scroll
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for empty hash or just "#"
        if (href === '#' || href === '') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Scroll to Top Button
// ===================================
function toggleScrollTopButton() {
    if (window.scrollY >= 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', toggleScrollTopButton);

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Form Validation & Submission
// ===================================
if (consultationForm) {
    // Form input validation functions
    const validators = {
        name: (value) => {
            if (!value.trim()) {
                return 'Name is required';
            }
            if (value.trim().length < 2) {
                return 'Name must be at least 2 characters';
            }
            if (!/^[a-zA-Z\s]+$/.test(value)) {
                return 'Name can only contain letters and spaces';
            }
            return '';
        },
        
        email: (value) => {
            if (!value.trim()) {
                return 'Email is required';
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Please enter a valid email address';
            }
            return '';
        },
        
        phone: (value) => {
            if (!value.trim()) {
                return 'Phone number is required';
            }
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(value.replace(/[\s-]/g, ''))) {
                return 'Please enter a valid 10-digit phone number';
            }
            return '';
        },
        
        'problem-type': (value) => {
            if (!value) {
                return 'Please select a problem type';
            }
            return '';
        },
        
        message: (value) => {
            if (!value.trim()) {
                return 'Message is required';
            }
            if (value.trim().length < 10) {
                return 'Message must be at least 10 characters';
            }
            return '';
        }
    };

    // Show error message
    function showError(inputId, errorMessage) {
        const input = document.getElementById(inputId);
        const errorElement = document.getElementById(`${inputId}-error`);
        
        if (input && errorElement) {
            input.style.borderColor = 'var(--color-error)';
            errorElement.textContent = errorMessage;
            errorElement.classList.add('visible');
        }
    }

    // Clear error message
    function clearError(inputId) {
        const input = document.getElementById(inputId);
        const errorElement = document.getElementById(`${inputId}-error`);
        
        if (input && errorElement) {
            input.style.borderColor = 'var(--color-gray-300)';
            errorElement.textContent = '';
            errorElement.classList.remove('visible');
        }
    }

    // Validate single field
    function validateField(inputId, value) {
        const validator = validators[inputId];
        if (validator) {
            const errorMessage = validator(value);
            if (errorMessage) {
                showError(inputId, errorMessage);
                return false;
            } else {
                clearError(inputId);
                return true;
            }
        }
        return true;
    }

    // Real-time validation on blur
    Object.keys(validators).forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('blur', () => {
                validateField(inputId, input.value);
            });
            
            // Clear error on input
            input.addEventListener('input', () => {
                if (input.style.borderColor === 'var(--color-error)') {
                    clearError(inputId);
                }
            });
        }
    });

    // Form submission
    consultationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear all previous errors
        Object.keys(validators).forEach(inputId => {
            clearError(inputId);
        });
        
        // Validate all fields
        let isValid = true;
        const formData = {};
        
        Object.keys(validators).forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                const value = input.value;
                formData[inputId] = value;
                
                if (!validateField(inputId, value)) {
                    isValid = false;
                }
            }
        });
        
        // If form is valid, send email via EmailJS
        if (isValid) {
            console.log('Form Data:', formData);
            
            // Check if EmailJS is configured
            if (typeof emailjs === 'undefined') {
                alert('EmailJS is not loaded. Please check your internet connection.');
                return;
            }
            
            if (EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') {
                // EmailJS not configured yet - show instructions
                alert('⚠️ EmailJS Setup Required\n\nPlease configure EmailJS to enable email sending.\n\nSee the instructions in the console or check the SETUP_EMAILJS.md file.');
                console.error('%cEmailJS Configuration Required', 'color: red; font-size: 16px; font-weight: bold;');
                console.log('%cFollow these steps:', 'color: blue; font-size: 14px;');
                console.log('1. Go to https://dashboard.emailjs.com/sign-up');
                console.log('2. Create a free account');
                console.log('3. Add an email service (Gmail, Outlook, etc.)');
                console.log('4. Create an email template');
                console.log('5. Get your Public Key, Service ID, and Template ID');
                console.log('6. Update the EMAILJS_CONFIG in assets/js/main.js');
                console.log('\nFor detailed instructions, check SETUP_EMAILJS.md');
                return;
            }
            
            // Disable submit button and show loading state
            const submitButton = consultationForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span>Sending...</span>';
            
            // Prepare template parameters for EmailJS
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                from_phone: formData.phone,
                problem_type: formData['problem-type'],
                message: formData.message,
                to_email: 'your-email@example.com' // You can change this in EmailJS template
            };
            
            // Send email using EmailJS
            emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)
                .then(function(response) {
                    console.log('✅ Email sent successfully!', response.status, response.text);
                    
                    // Show success message
                    const successMessage = document.getElementById('form-success');
                    if (successMessage) {
                        successMessage.classList.add('visible');
                        
                        // Hide form temporarily
                        consultationForm.style.opacity = '0.5';
                        consultationForm.style.pointerEvents = 'none';
                        
                        // Scroll to success message
                        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        
                        // Reset form after 5 seconds
                        setTimeout(() => {
                            consultationForm.reset();
                            successMessage.classList.remove('visible');
                            consultationForm.style.opacity = '1';
                            consultationForm.style.pointerEvents = 'auto';
                            submitButton.disabled = false;
                            submitButton.innerHTML = originalButtonText;
                        }, 5000);
                    }
                })
                .catch(function(error) {
                    console.error('❌ Email sending failed:', error);
                    alert('Sorry, there was an error sending your message. Please try again or contact us directly at +91 88515 04573');
                    
                    // Re-enable submit button
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                });
        } else {
            // Scroll to first error
            const firstError = consultationForm.querySelector('.form__error.visible');
            if (firstError) {
                const errorInput = firstError.previousElementSibling;
                if (errorInput) {
                    errorInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    errorInput.focus();
                }
            }
        }
    });
}

// ===================================
// FAQ Accordion
// ===================================
faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    
    if (question) {
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    }
});

// ===================================
// Intersection Observer for Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.service-card, .feature-card, .process-step, .testimonial-card, .faq-item'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// ===================================
// Phone Number Formatting
// ===================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        
        e.target.value = value;
    });
}

// ===================================
// Prevent Form Resubmission on Page Reload
// ===================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===================================
// Keyboard Navigation Accessibility
// ===================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('show')) {
        hideMenu();
    }
    
    // Scroll to top with Home key
    if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ===================================
// Focus Trap for Mobile Menu
// ===================================
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

if (navMenu) {
    trapFocus(navMenu);
}

// ===================================
// Performance: Debounce Scroll Events
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedUpdateActiveNavLink = debounce(updateActiveNavLink, 100);
window.addEventListener('scroll', debouncedUpdateActiveNavLink);

// ===================================
// Console Welcome Message
// ===================================
console.log(
    '%caapka-lawyer.in',
    'font-size: 24px; font-weight: bold; color: #1e40af;'
);
console.log(
    '%cExpert Legal Services You Can Trust',
    'font-size: 14px; color: #6b7280;'
);
console.log(
    '%cContact: +91 88515 04573',
    'font-size: 12px; color: #1e40af; font-weight: bold;'
);

// ===================================
// Service Worker Registration (Optional)
// ===================================
// Uncomment if you want to add PWA capabilities
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}
*/

// ===================================
// Initialize on DOM Load
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    updateActiveNavLink();
    
    // Set initial scroll state
    scrollHeader();
    toggleScrollTopButton();
    
    console.log('aapka-lawyer.in website initialized successfully!');
});

