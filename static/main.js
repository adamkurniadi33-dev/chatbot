/**
 * DEN MAS - Main JavaScript
 * Digital Encyclopedia & Network Multimedia Assistant of Surakarta
 */

// ================================
// Mobile Menu Toggle
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            
            if (isOpen) {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            } else {
                mobileMenu.classList.remove('hidden');
                menuIcon.textContent = 'close';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            }
        });
    }
    
    // Set active nav link based on current path
    setActiveNavLink();
});

// ================================
// Active Navigation Link
// ================================
function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '/' && href === '/')) {
            link.classList.add('active');
        }
    });
}

// ================================
// Scroll Animations
// ================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Initialize scroll animations after DOM load
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// ================================
// Category Filter
// ================================
function filterByCategory(category, containerSelector, itemSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    const items = container.querySelectorAll(itemSelector);
    const pills = document.querySelectorAll('.category-pill');
    
    // Update active pill
    pills.forEach(pill => {
        if (pill.dataset.category === category) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
    
    // Filter items
    items.forEach(item => {
        const itemCategory = item.dataset.category;
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = '';
            item.classList.add('animate-fade-in');
        } else {
            item.style.display = 'none';
        }
    });
}

// ================================
// Lazy Load YouTube Videos
// ================================
function initLazyVideos() {
    const videoContainers = document.querySelectorAll('[data-video-id]');
    
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const videoId = container.dataset.videoId;
                
                if (videoId && !container.querySelector('iframe')) {
                    const iframe = document.createElement('iframe');
                    iframe.src = `https://www.youtube.com/embed/${videoId}`;
                    iframe.title = container.dataset.videoTitle || 'Video';
                    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
                    iframe.allowFullscreen = true;
                    
                    container.innerHTML = '';
                    container.appendChild(iframe);
                }
                
                videoObserver.unobserve(container);
            }
        });
    }, { rootMargin: '100px' });
    
    videoContainers.forEach(container => {
        videoObserver.observe(container);
    });
}

document.addEventListener('DOMContentLoaded', initLazyVideos);

// ================================
// Smooth Scroll
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ================================
// Toast Notifications
// ================================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-up ${
        type === 'success' ? 'bg-primary text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-header-green text-white'
    }`;
    toast.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="material-symbols-outlined">${
                type === 'success' ? 'check_circle' :
                type === 'error' ? 'error' : 'info'
            }</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ================================
// Copy to Clipboard
// ================================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Berhasil disalin!', 'success');
    }).catch(() => {
        showToast('Gagal menyalin', 'error');
    });
}

// ================================
// Format Time (for chat)
// ================================
function formatTime(date = new Date()) {
    return date.toLocaleTimeString('id-ID', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// ================================
// Debounce Utility
// ================================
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

// ================================
// Search Functionality
// ================================
function initSearch(inputSelector, itemsSelector, searchFields = ['title']) {
    const input = document.querySelector(inputSelector);
    const items = document.querySelectorAll(itemsSelector);
    
    if (!input || !items.length) return;
    
    const performSearch = debounce((query) => {
        const lowerQuery = query.toLowerCase();
        
        items.forEach(item => {
            let matches = false;
            
            searchFields.forEach(field => {
                const value = item.dataset[field] || item.textContent;
                if (value.toLowerCase().includes(lowerQuery)) {
                    matches = true;
                }
            });
            
            item.style.display = matches ? '' : 'none';
        });
    }, 300);
    
    input.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });
}

// ================================
// Export for global use
// ================================
window.DENMAS = {
    filterByCategory,
    showToast,
    copyToClipboard,
    formatTime,
    initSearch
};

console.log('🏛️ DEN MAS - Main.js loaded successfully');
