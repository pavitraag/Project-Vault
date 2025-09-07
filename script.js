// Modern Portfolio JavaScript
class PortfolioApp {
    constructor() {
        this.initializeApp();
    }

    initializeApp() {
        this.setupMobileMenu();
        this.setupContactForm();
        this.setupSmoothScrolling();
        this.setupNavbarHighlight();
        this.setupToastSystem();
        this.setCurrentYear();
        this.setupScrollEffects();
    }

    // Mobile Menu System
    setupMobileMenu() {
        const toggle = document.getElementById('mobileMenuToggle');
        const menu = document.getElementById('mobileMenu');
        const close = document.getElementById('mobileMenuClose');
        const links = document.querySelectorAll('.mobile-menu-link');
        const submenuToggle = document.querySelector('.submenu-toggle');
        const submenu = document.querySelector('.mobile-submenu');

        if (!toggle || !menu) return;

        const toggleMenu = () => {
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
            this.animateToggleIcon(toggle, menu.classList.contains('active'));
        };

        const closeMenu = () => {
            menu.classList.remove('active');
            document.body.style.overflow = '';
            this.animateToggleIcon(toggle, false);
        };

        toggle.addEventListener('click', toggleMenu);
        close?.addEventListener('click', closeMenu);
        
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        if (submenuToggle && submenu) {
            submenuToggle.addEventListener('click', (e) => {
                e.preventDefault();
                submenu.classList.toggle('open');
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (menu.classList.contains('active') && 
                !menu.contains(e.target) && 
                !toggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    animateToggleIcon(toggle, isOpen) {
        const spans = toggle.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    }

    // Contact Form Handler
    setupContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const button = form.querySelector('button[type="submit"]');
            const buttonText = button.querySelector('.button-text');
            const loading = button.querySelector('.loading');

            // Show loading state
            this.setFormLoading(button, buttonText, loading, true);

            try {
                // Simulate form submission
                await this.simulateFormSubmission();
                
                form.reset();
                this.showToast('Message sent successfully!', 'success');
            } catch (error) {
                this.showToast('Failed to send message. Please try again.', 'warning');
            } finally {
                this.setFormLoading(button, buttonText, loading, false);
            }
        });
    }

    setFormLoading(button, buttonText, loading, isLoading) {
        if (isLoading) {
            buttonText.style.display = 'none';
            loading.style.display = 'inline-block';
            button.disabled = true;
        } else {
            buttonText.style.display = 'inline';
            loading.style.display = 'none';
            button.disabled = false;
        }
    }

    simulateFormSubmission() {
        return new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Smooth Scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Navbar Active Link Highlighting
    setupNavbarHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');

        const highlightNavLink = () => {
            let current = '';
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${current}`) {
                    link.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', this.throttle(highlightNavLink, 100));
        highlightNavLink(); // Initial call
    }

    // Toast Notification System
    setupToastSystem() {
        // Create toast container if it doesn't exist
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.textContent = message;
        
        container.appendChild(toast);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 3000);
    }

    // Scroll Effects
    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe cards and sections
        document.querySelectorAll('.category-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Utility function for throttling
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // Set current year
    setCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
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
`;
document.head.appendChild(style);

// Project Vault JavaScript
class ProjectVault {
    constructor() {
        this.initializeApp();
    }

    initializeApp() {
        this.setupMobileMenu();
        this.setupContactForm();
        this.setupUploadForm();
        this.setupSmoothScrolling();
        this.setupNavbarHighlight();
        this.setupToastSystem();
        this.setCurrentYear();
        this.setupScrollEffects();
    }

    // Mobile Menu System (same as before)
    setupMobileMenu() {
        const toggle = document.getElementById('mobileMenuToggle');
        const menu = document.getElementById('mobileMenu');
        const close = document.getElementById('mobileMenuClose');
        const links = document.querySelectorAll('.mobile-menu-link');
        const submenuToggle = document.querySelector('.submenu-toggle');
        const submenu = document.querySelector('.mobile-submenu');

        if (!toggle || !menu) return;

        const toggleMenu = () => {
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
            this.animateToggleIcon(toggle, menu.classList.contains('active'));
        };

        const closeMenu = () => {
            menu.classList.remove('active');
            document.body.style.overflow = '';
            this.animateToggleIcon(toggle, false);
        };

        toggle.addEventListener('click', toggleMenu);
        close?.addEventListener('click', closeMenu);
        
        links.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        if (submenuToggle && submenu) {
            submenuToggle.addEventListener('click', (e) => {
                e.preventDefault();
                submenu.classList.toggle('open');
            });
        }

        document.addEventListener('click', (e) => {
            if (menu.classList.contains('active') && 
                !menu.contains(e.target) && 
                !toggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    animateToggleIcon(toggle, isOpen) {
        const spans = toggle.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    }

    // Upload Form Handler
    setupUploadForm() {
        const form = document.getElementById('upload-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const button = form.querySelector('button[type="submit"]');
            const buttonText = button.querySelector('.button-text');
            const loading = button.querySelector('.loading');

            this.setFormLoading(button, buttonText, loading, true);

            try {
                await this.simulateProjectUpload();
                form.reset();
                this.showToast('🎉 Project uploaded successfully! It will be reviewed and published soon.', 'success');
            } catch (error) {
                this.showToast('❌ Failed to upload project. Please try again.', 'warning');
            } finally {
                this.setFormLoading(button, buttonText, loading, false);
            }
        });
    }

    // Contact Form Handler
    setupContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const button = form.querySelector('button[type="submit"]');
            const buttonText = button.querySelector('.button-text');
            const loading = button.querySelector('.loading');

            this.setFormLoading(button, buttonText, loading, true);

            try {
                await this.simulateFormSubmission();
                form.reset();
                this.showToast('✅ Message sent successfully! We\'ll get back to you soon.', 'success');
            } catch (error) {
                this.showToast('❌ Failed to send message. Please try again.', 'warning');
            } finally {
                this.setFormLoading(button, buttonText, loading, false);
            }
        });
    }

    setFormLoading(button, buttonText, loading, isLoading) {
        if (isLoading) {
            buttonText.style.display = 'none';
            loading.style.display = 'inline-block';
            button.disabled = true;
        } else {
            buttonText.style.display = 'inline';
            loading.style.display = 'none';
            button.disabled = false;
        }
    }

    simulateProjectUpload() {
        return new Promise(resolve => setTimeout(resolve, 2500));
    }

    simulateFormSubmission() {
        return new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Smooth Scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Navbar Active Link Highlighting
    setupNavbarHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');

        const highlightNavLink = () => {
            let current = '';
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${current}`) {
                    link.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', this.throttle(highlightNavLink, 100));
        highlightNavLink();
    }

    // Toast Notification System
    setupToastSystem() {
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.textContent = message;
        
        container.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 4000);
    }

    // Scroll Effects
    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.category-card, .feature-item, .benefit-item').forEach(el => {
            observer.observe(el);
        });
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    setCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new ProjectVault();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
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
`;
document.head.appendChild(style);
