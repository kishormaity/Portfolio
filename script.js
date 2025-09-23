// Portfolio Website JavaScript
// Author: Your Name
// Description: Interactive functionality for portfolio website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initResumeDownload();
    initMobileMenu();
    initSmoothScrolling();
});

// Theme will now default to system preference without toggle functionality

// Navigation Functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Update active navigation link on scroll
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-blue-600', 'dark:text-blue-400');
                    link.classList.add('text-gray-700', 'dark:text-gray-300');
                    
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.remove('text-gray-700', 'dark:text-gray-300');
                        link.classList.add('text-blue-600', 'dark:text-blue-400');
                    }
                });
            }
        });
    }
    
    // Throttled scroll event listener
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll);
    updateActiveNavLink(); // Initial call
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Update button icon
        const icon = mobileMenuButton.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.className = 'fas fa-bars';
        } else {
            icon.className = 'fas fa-times';
        }
    });
    
    // Close mobile menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuButton.querySelector('i');
            icon.className = 'fas fa-bars';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuButton.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Contact Form Functionality
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');
    const formMessage = document.getElementById('form-message');
    
    // Initialize EmailJS (replace with your actual EmailJS configuration)
    // emailjs.init("YOUR_PUBLIC_KEY");
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual EmailJS implementation)
        setTimeout(() => {
            // For demo purposes, we'll simulate a successful submission
            // In a real implementation, you would use EmailJS or another service
            
            showMessage(true);
            form.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Log form data (remove in production)
            console.log('Form submitted:', { name, email, message });
            
        }, 2000);
        
        // Uncomment and configure this for actual EmailJS implementation:
        /*
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            from_name: name,
            from_email: email,
            message: message
        })
        .then(function(response) {
            showMessage(true);
            form.reset();
        }, function(error) {
            showMessage(false);
        })
        .finally(function() {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        });
        */
    });
    
    function showMessage(isSuccess) {
        // Hide both messages first
        successMessage.classList.add('hidden');
        errorMessage.classList.add('hidden');
        
        // Show the appropriate message
        if (isSuccess) {
            successMessage.classList.remove('hidden');
        } else {
            errorMessage.classList.remove('hidden');
        }
        
        formMessage.classList.remove('hidden');
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    }
}

// Resume Download Functionality
function initResumeDownload() {
    const downloadButton = document.getElementById('download-resume');
    
    downloadButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create a sample resume content (replace with actual resume file)
        const resumeContent = `
# Your Name
## Computer Science & Engineering Student

### Contact Information
- Email: your.email@example.com
- Phone: +1 (555) 123-4567
- Location: Your City, Country
- LinkedIn: linkedin.com/in/yourname
- GitHub: github.com/yourname

### Education
**Bachelor of Technology in Computer Science & Engineering**
University Name | 2021 - 2025
CGPA: 8.5/10

### Technical Skills
- **Programming Languages:** Python, C++, JavaScript, Java
- **Web Technologies:** React, Node.js, HTML5, CSS3
- **Databases:** MongoDB, MySQL
- **Tools & Frameworks:** Git, TensorFlow, Docker
- **Other:** Data Structures, Algorithms, AI/ML

### Projects
1. **E-Commerce Platform** - Full-stack web application
2. **AI Chatbot** - Natural language processing project
3. **Task Management App** - Cross-platform mobile application
4. **Data Visualization Dashboard** - Interactive analytics tool
5. **2D Platformer Game** - Game development project

### Achievements
- Completed 50+ programming projects
- Active contributor to open-source projects
- Participated in multiple hackathons
- Strong problem-solving and analytical skills
        `;
        
        // Create and download the file
        const blob = new Blob([resumeContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        // Show success message
        showNotification('Resume downloaded successfully!', 'success');
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    // Set colors based on type
    if (type === 'success') {
        notification.classList.add('bg-green-500', 'text-white');
    } else if (type === 'error') {
        notification.classList.add('bg-red-500', 'text-white');
    } else {
        notification.classList.add('bg-blue-500', 'text-white');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Performance optimization: Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Keyboard navigation support
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Close mobile menu with Escape
        if (e.key === 'Escape') {
            const mobileMenu = document.getElementById('mobile-menu');
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                const icon = document.getElementById('mobile-menu-button').querySelector('i');
                icon.className = 'fas fa-bars';
            }
        }
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initLazyLoading();
    initKeyboardNavigation();
});

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    // Close mobile menu on desktop
    if (window.innerWidth >= 768) {
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.add('hidden');
        const icon = document.getElementById('mobile-menu-button').querySelector('i');
        icon.className = 'fas fa-bars';
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}
