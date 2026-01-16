
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        if (menuToggle.hasAttribute('aria-expanded')) {
            menuToggle.setAttribute('aria-expanded', isActive);
            menuToggle.setAttribute('aria-label', isActive ? 'Закрыть меню' : 'Открыть меню');
        }
    });
}

const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#booking') {
            return; 
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
    
    heroVideo.addEventListener('loadeddata', () => {
        heroVideo.play().catch(() => {
            
        });
    });
    
    heroVideo.addEventListener('ended', () => {
        heroVideo.currentTime = 0;
        heroVideo.play();
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success-message';
        successMessage.textContent = 'Спасибо за вашу заявку! Мы свяжемся с вами в ближайшее время.';
        successMessage.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #000; color: #fff; padding: 15px 20px; border-radius: 4px; z-index: 10000; animation: fadeIn 0.3s ease;';
        
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(successMessage);
            }, 300);
        }, 3000);
        
        contactForm.reset();
    });
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            const parent = this.parentElement;
            if (parent && (parent.classList.contains('gallery-item') || parent.classList.contains('room-image') || parent.classList.contains('location-img'))) {
                parent.style.display = 'none';
            } else {
                this.style.display = 'none';
            }
        });
    });
    
    const animatedElements = document.querySelectorAll('.advantage-card, .location-card, .service-item');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/lazysizes@5/lazysizes.min.js';
    document.body.appendChild(script);
}

// Handle logo link clicks - ensure they work on all pages using event delegation
// This works even if script loads after page render
(function() {
    function handleLogoClick(e) {
        const logoLink = e.target.closest('.header-logo-link');
        if (!logoLink) return;
        
        // Always prevent default behavior first
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        const href = logoLink.getAttribute('href');
        const pathname = window.location.pathname;
        const currentPath = pathname.replace(/\.html$/, '').replace(/\/$/, '');
        const currentFile = pathname.split('/').pop().replace(/\.html$/, '') || '';
        
        // Check if we're on index pages (root, index, or index-en)
        // Also check if we're in the root directory (XAMPP issue)
        const isOnIndex = currentPath === '' || currentPath === '/' || 
                         currentPath === '/index' || currentPath === '/index-en' || 
                         currentFile === 'index' || currentFile === 'index-en' ||
                         currentFile === '' || pathname === '/' ||
                         pathname === '/replica-hostel/' || pathname === '/replica-hostel/index' ||
                         pathname.includes('/index') && !pathname.includes('/index-');
        
        // If on index page, just scroll to top
        if (isOnIndex || href === '#' || (href === 'index' && isOnIndex) || (href === 'index-en' && isOnIndex)) {
            window.scrollTo({top: 0, behavior: 'smooth'});
            return false;
        }
        
        // Determine target URL - always use absolute path starting with /
        let targetUrl;
        if (href === 'index') {
            targetUrl = '/index';
        } else if (href === 'index-en') {
            targetUrl = '/index-en';
        } else {
            // Determine language from current page
            const isEnglish = currentFile.includes('-en') || currentPath.includes('-en') || 
                            pathname.includes('-en') || document.documentElement.lang === 'en';
            targetUrl = isEnglish ? '/index-en' : '/index';
        }
        
        // Navigate using absolute path
        window.location.href = targetUrl;
        return false;
    }
    
    // Attach handler immediately in capture phase to catch event before inline handlers
    // This ensures our handler runs first
    document.addEventListener('click', handleLogoClick, true);
    
    // Also attach after DOM ready as backup
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            document.addEventListener('click', handleLogoClick, true);
        });
    }
})();

const btnCall = document.getElementById('btnCall');
const phoneModal = document.getElementById('phoneModal');
const modalClose = document.getElementById('modalClose');

if (btnCall && phoneModal) {
    btnCall.addEventListener('click', () => {
        phoneModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (modalClose && phoneModal) {
    modalClose.addEventListener('click', () => {
        phoneModal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

if (phoneModal) {
    phoneModal.addEventListener('click', (e) => {
        if (e.target === phoneModal) {
            phoneModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && phoneModal.classList.contains('active')) {
            phoneModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}
