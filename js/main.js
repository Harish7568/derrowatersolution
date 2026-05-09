// Main JavaScript file for Derro Water Solutions

// Mobile Navigation Toggle
function initMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '☰';
    navToggle.style.cssText = `
        display: none;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-dark);
    `;
    
    const navContainer = document.querySelector('.nav-container');
    navContainer.insertBefore(navToggle, navMenu);
    
    navToggle.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'white';
        navMenu.style.flexDirection = 'column';
        navMenu.style.padding = '1rem';
        navMenu.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    });
    
    // Show mobile menu button on small screens
    const checkScreenSize = () => {
        if (window.innerWidth <= 768) {
            navToggle.style.display = 'block';
            navMenu.style.display = 'none';
        } else {
            navToggle.style.display = 'none';
            navMenu.style.display = 'flex';
            navMenu.style.position = 'static';
            navMenu.style.flexDirection = 'row';
            navMenu.style.padding = '0';
            navMenu.style.boxShadow = 'none';
        }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

// Smooth Scrolling for Navigation Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#ef4444';
            
            // Remove error message if exists
            const existingError = field.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Add error message
            const errorMsg = document.createElement('span');
            errorMsg.className = 'error-message';
            errorMsg.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
            errorMsg.textContent = 'This field is required';
            field.parentNode.appendChild(errorMsg);
        } else {
            field.style.borderColor = '#10b981';
            const errorMsg = field.parentNode.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        }
    });
    
    // Email validation
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            isValid = false;
            emailField.style.borderColor = '#ef4444';
            
            const existingError = emailField.parentNode.querySelector('.error-message');
            if (!existingError) {
                const errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
                errorMsg.textContent = 'Please enter a valid email address';
                emailField.parentNode.appendChild(errorMsg);
            }
        }
    }
    
    // Phone validation
    const phoneField = form.querySelector('input[type="tel"]');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phoneField.value.replace(/\D/g, ''))) {
            isValid = false;
            phoneField.style.borderColor = '#ef4444';
            
            const existingError = phoneField.parentNode.querySelector('.error-message');
            if (!existingError) {
                const errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
                errorMsg.textContent = 'Please enter a valid 10-digit phone number';
                phoneField.parentNode.appendChild(errorMsg);
            }
        }
    }
    
    return isValid;
}

// Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm('contactForm')) {
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual backend call)
        setTimeout(() => {
            // Show success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                background: #10b981;
                color: white;
                padding: 1rem;
                border-radius: 0.5rem;
                margin-top: 1rem;
                text-align: center;
            `;
            successMsg.textContent = 'Thank you for your inquiry! We will contact you within 24 hours.';
            contactForm.appendChild(successMsg);
            
            // Reset form
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 5000);
        }, 1500);
    });
}

// Cost Calculator
function initCostCalculator() {
    const calculatorForm = document.getElementById('calculatorForm');
    if (!calculatorForm) return;
    
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('calculatorResult');
    
    calculateBtn.addEventListener('click', function() {
        if (!validateForm('calculatorForm')) {
            return;
        }
        
        const poolType = document.getElementById('poolType').value;
        const shape = document.getElementById('shape').value;
        const length = parseFloat(document.getElementById('length').value);
        const width = parseFloat(document.getElementById('width').value);
        const depth = parseFloat(document.getElementById('depth').value);
        
        const lighting = document.getElementById('lighting').checked;
        const heating = document.getElementById('heating').checked;
        const waterfall = document.getElementById('waterfall').checked;
        
        // Calculate base cost
        let baseCostPerSqFt = poolType === 'commercial' ? 2000 : 1500;
        const area = length * width;
        const depthMultiplier = depth <= 5 ? 1 : depth <= 8 ? 1.2 : 1.5;
        
        let baseCost = area * baseCostPerSqFt * depthMultiplier;
        
        // Add custom shape premium
        if (shape === 'custom') {
            baseCost *= 1.3;
        }
        
        // Add features
        let additionalCosts = 0;
        if (lighting) additionalCosts += 50000;
        if (heating) additionalCosts += 100000;
        if (waterfall) additionalCosts += 75000;
        
        const totalCost = baseCost + additionalCosts;
        const minCost = totalCost * 0.9;
        const maxCost = totalCost * 1.1;
        
        // Display result
        resultDiv.innerHTML = `
            <div style="background: #f0f9ff; padding: 2rem; border-radius: 1rem; border: 2px solid #0ea5e9;">
                <h3 style="color: #0369a1; margin-bottom: 1rem;">Estimated Cost Breakdown</h3>
                <div style="display: grid; gap: 1rem;">
                    <div style="display: flex; justify-content: space-between;">
                        <span>Base Cost (${area} sq ft):</span>
                        <strong>₹${baseCost.toLocaleString('en-IN')}</strong>
                    </div>
                    ${additionalCosts > 0 ? `
                    <div style="display: flex; justify-content: space-between;">
                        <span>Additional Features:</span>
                        <strong>₹${additionalCosts.toLocaleString('en-IN')}</strong>
                    </div>
                    ` : ''}
                    <div style="border-top: 2px solid #0ea5e9; padding-top: 1rem; display: flex; justify-content: space-between;">
                        <span><strong>Total Estimated Range:</strong></span>
                        <strong style="color: #0ea5e9;">₹${minCost.toLocaleString('en-IN')} - ₹${maxCost.toLocaleString('en-IN')}</strong>
                    </div>
                </div>
                <p style="margin-top: 1rem; color: #64748b; font-size: 0.875rem;">
                    *This is an estimate. Final cost may vary based on specific requirements, site conditions, and material choices.
                </p>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <a href="contact.html" class="primary-btn">Request Exact Quote</a>
                </div>
            </div>
        `;
        
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// Product Filter
function initProductFilter() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const productCards = document.querySelectorAll('.product-card');
    const noProducts = document.getElementById('noProducts');
    
    if (!categoryTabs.length || !productCards.length) return;
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            let visibleCount = 0;
            productCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Show/hide no products message
            if (noProducts) {
                noProducts.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });
}

// Project Filter
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const noResults = document.getElementById('noResults');
    
    if (!filterButtons.length || !projectCards.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            let visibleCount = 0;
            projectCards.forEach(card => {
                const categories = card.dataset.category.split(' ');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Show/hide no results message
            if (noResults) {
                noResults.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initSmoothScroll();
    initContactForm();
    initCostCalculator();
    initProductFilter();
    initProjectFilter();
    
    // Add scroll effect to navbar with luxury styling
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Luxury animation for elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe cards and features with luxury animations
    document.querySelectorAll('.card, .feature-item, .project-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
    
    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = hero.style.backgroundPositionY || '0';
            hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        });
    }
    
    // Add floating animation to CTA buttons
    document.querySelectorAll('.primary-btn, .cta-button').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.animation = 'float 2s ease-in-out infinite';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
    });
    
    // Add luxury hover effects to cards
    document.querySelectorAll('.card, .project-card, .product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 9999;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
