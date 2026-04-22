import './style.css';

/**
 * Explorer App - Home Dashboard Interactions
 * Vanilla JavaScript implementation for interactivity and animations.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Active State Handling
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active class from all
            navItems.forEach(nav => {
                nav.classList.remove('active');
                // Remove filled class from icon
                const icon = nav.querySelector('.material-symbols-outlined');
                if (icon) icon.classList.remove('filled-icon');
            });
            
            // Add active class to clicked
            item.classList.add('active');
            // Add filled class to icon
            const activeIcon = item.querySelector('.material-symbols-outlined');
            if (activeIcon) activeIcon.classList.add('filled-icon');
        });
    });

    // 2. Horizontal Scroll Dragging (Recommended section)
    const carousel = document.querySelector('.carousel-container');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (carousel) {
        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'auto';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'auto';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2; // scroll-fast
            carousel.scrollLeft = scrollLeft - walk;
        });
    }

    // 3. Subtle Scroll Reveal Animations
    // Select elements to animate
    const tripCard = document.querySelector('.trip-card');
    const categoryCards = document.querySelectorAll('.category-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial state for animation
    if (tripCard) {
        tripCard.style.opacity = '0';
        tripCard.style.transform = 'translateY(20px)';
        tripCard.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        scrollObserver.observe(tripCard);
    }

    categoryCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease-out ${index * 0.1}s, transform 0.5s ease-out ${index * 0.1}s`;
        scrollObserver.observe(card);
    });

    // 4. Global Action Button Click Effect
    const fabButton = document.querySelector('.global-fab');
    if (fabButton) {
        fabButton.addEventListener('click', () => {
            // Ripple or spin animation
            const icon = fabButton.querySelector('.material-symbols-outlined');
            icon.style.transition = 'transform 0.4s ease';
            icon.style.transform = 'rotate(90deg)';
            
            setTimeout(() => {
                icon.style.transform = 'rotate(0deg)';
            }, 400);
        });
    }
});
