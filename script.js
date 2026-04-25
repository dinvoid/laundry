// FreshPress Laundry Landing Page - Vanilla JavaScript
// Pure JavaScript for interactivity and animations

// ============ DOM Elements ============
const ctaButtons = document.querySelectorAll('.cta-button');
const navLinks = document.querySelectorAll('.nav-links a');
const scrollAnimateElements = document.querySelectorAll('.service-card, .step-card, .pricing-card, .testimonial-card');

// ============ Smooth Scroll Navigation ============
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ============ CTA Button Click Handlers ============
function setupCTAButtons() {
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            showBookingNotification();
        });
    });
}

function showBookingNotification() {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4A5568;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
        z-index: 10000;
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = '📅 Booking feature coming soon! Contact us at (123) 456-7890';
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ============ Scroll Animations ============
function setupScrollAnimations() {
    // Create Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add scroll-animate class to elements
    scrollAnimateElements.forEach(element => {
        element.classList.add('scroll-animate');
        observer.observe(element);
    });
}

// ============ Parallax Effect on Hero ============
function setupParallax() {
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroImage) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            const heroSection = document.querySelector('.hero');
            const heroRect = heroSection.getBoundingClientRect();
            
            // Only apply parallax when hero is visible
            if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
                const parallaxValue = scrollPosition * 0.5;
                heroImage.style.transform = `translateY(${parallaxValue * 0.1}px)`;
            }
        });
    }
}

// ============ Staggered Animation on Page Load ============
function setupPageLoadAnimation() {
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroText) {
        heroText.classList.add('fade-in-up');
    }
    
    if (heroImage) {
        setTimeout(() => {
            heroImage.classList.add('fade-in-up');
        }, 200);
    }
}

// ============ Navbar Active Link Highlighting ============
function setupActiveNavLink() {
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.style.color = '#E8F3F0';
            } else {
                link.style.color = '';
            }
        });
    });
}

// ============ Contact Form Interaction ============
function setupContactInteraction() {
    const contactLinks = document.querySelectorAll('.contact-item a');
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href.startsWith('tel:') || this.href.startsWith('mailto:')) {
                // Allow default behavior for tel and mailto
                return;
            }
            e.preventDefault();
            showBookingNotification();
        });
    });
}

// ============ Responsive Mobile Menu (Optional Enhancement) ============
function setupMobileMenu() {
    // Check if we need mobile menu
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    // Add mobile menu button if screen is small
    if (window.innerWidth <= 768) {
        // Mobile menu could be added here if needed
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            if (navLinks) {
                navLinks.style.display = '';
            }
        }
    });
}

// ============ Testimonial Carousel (Optional) ============
function setupTestimonialCarousel() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Add subtle animation on hover
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ============ Pricing Card Highlight ============
function setupPricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = '#E8F3F0';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = '';
            }
        });
    });
}

// ============ Service Card Animations ============
function setupServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// ============ Smooth Scroll Behavior ============
function setupSmoothScrollBehavior() {
    // Already handled by CSS scroll-behavior: smooth
    // This function is for additional enhancements if needed
}

// ============ Initialize All Functions ============
function init() {
    // Run all setup functions
    setupSmoothScroll();
    setupCTAButtons();
    setupScrollAnimations();
    setupParallax();
    setupPageLoadAnimation();
    setupActiveNavLink();
    setupContactInteraction();
    setupMobileMenu();
    setupTestimonialCarousel();
    setupPricingCards();
    setupServiceCards();
    setupSmoothScrollBehavior();
    
    console.log('FreshPress Landing Page Initialized ✨');
}

// ============ DOM Ready ============
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============ Additional Utility Functions ============

// Debounce function for scroll events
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Add scroll event listener with throttle for better performance
window.addEventListener('scroll', throttle(function() {
    // Scroll event handling
}, 100));

// ============ Accessibility Enhancements ============

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Skip to main content with Ctrl+1
    if (e.ctrlKey && e.key === '1') {
        document.querySelector('main')?.focus();
    }
    
    // Close notifications with Escape
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('[style*="position: fixed"]');
        notifications.forEach(n => n.remove());
    }
});

// ============ Performance Monitoring ============
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}
