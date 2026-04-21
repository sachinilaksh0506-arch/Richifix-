document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navigation
    const header = document.getElementById('navbar');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('bg-black/90', 'backdrop-blur-md', 'shadow-lg', 'shadow-gold/10');
                header.classList.remove('bg-transparent', 'py-6');
                header.classList.add('py-4');
            } else {
                header.classList.remove('bg-black/90', 'backdrop-blur-md', 'shadow-lg', 'shadow-gold/10', 'py-4');
                header.classList.add('bg-transparent', 'py-6');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Animate hamburger to X (simplified)
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (!mobileMenu.classList.contains('hidden')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Initialize Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach((el) => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Simple Cart count logic
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCount = document.getElementById('cart-count');
    let itemsInCart = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            itemsInCart++;
            if (cartCount) {
                cartCount.textContent = itemsInCart;
                cartCount.classList.remove('hidden');
                
                // Add tiny bounce animation
                cartCount.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartCount.style.transform = 'scale(1)';
                }, 200);
            }
            
            // Show toast notification
            showToast('Item added to cart!');
        });
    });
});

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-gold text-black font-bold py-3 px-6 rounded shadow-lg shadow-gold/20 transform transition-all duration-300 translate-y-20 opacity-0 z-50';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-y-20', 'opacity-0');
    }, 10);
    
    // Animate out
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}
