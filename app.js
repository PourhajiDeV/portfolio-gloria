function toggleMobileMenu() {
    const sidebar = document.getElementById('mobileSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    
    if (sidebar && backdrop) {
        sidebar.classList.toggle('active');
        backdrop.classList.toggle('active');
    }
}

window.addEventListener('load', () => {
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline();
        tl.fromTo('.hero-text-side > *',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
        ).fromTo('.main-portrait-card',
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
            "-=0.6"
        );

        gsap.fromTo('.highlight-item',
            { y: 30, opacity: 0 },
            {
                scrollTrigger: { trigger: '.aesthetic-highlights', start: 'top 85%' },
                y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out'
            }
        );

        gsap.fromTo('.step-card',
            { y: 35, opacity: 0 },
            {
                scrollTrigger: { trigger: '.steps-flow-grid', start: 'top 80%' },
                y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out'
            }
        );

        gsap.fromTo('.cat-card-modern',
            { y: 40, opacity: 0 },
            {
                scrollTrigger: { trigger: '.cat-pill-grid', start: 'top 80%' },
                y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out'
            }
        );

        gsap.fromTo('.product-glam-card',
            { y: 40, opacity: 0 },
            {
                scrollTrigger: { trigger: '.aesthetic-product-grid', start: 'top 85%' },
                y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out'
            }
        );

        gsap.fromTo('.ing-box',
            { y: 30, opacity: 0 },
            {
                scrollTrigger: { trigger: '.ing-grid', start: 'top 85%' },
                y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out'
            }
        );

        setTimeout(() => { ScrollTrigger.refresh(); }, 400);
    }
});