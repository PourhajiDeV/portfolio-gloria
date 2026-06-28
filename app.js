window.addEventListener('load', () => {

    const cursor = document.querySelector('.custom-cursor');
    const hoverTargets = document.querySelectorAll('a, button, .cat-card, .product-item');

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
        });
        target.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
        });
    });

    gsap.registerPlugin(ScrollTrigger);

    const tlHero = gsap.timeline();
    
    tlHero.fromTo('.hero-shape-bg',
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' }
    ).fromTo('.hero-content > *',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' },
        "-=0.5"
    ).fromTo('.hero-img',
        { scale: 0.8, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1.2, ease: 'back.out(1.5)' },
        "-=0.8"
    ).fromTo('.stat-card',
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
        "-=0.5"
    );

    gsap.fromTo('.feature-item',
        { y: 40, opacity: 0 },
        {
            scrollTrigger: { trigger: '.features-row', start: "top 85%" },
            y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.2)'
        }
    );

    gsap.fromTo('.cat-card',
        { y: 60, opacity: 0 },
        {
            scrollTrigger: { trigger: '.categories-wave-section', start: "top 60%" },
            y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out'
        }
    );

    gsap.fromTo('.vertical-banner',
        { x: 50, opacity: 0 },
        {
            scrollTrigger: { trigger: '.latest-products-section', start: "top 75%" },
            x: 0, opacity: 1, duration: 0.8, ease: 'power2.out'
        }
    );

    gsap.utils.toArray('.product-item').forEach((item, i) => {
        gsap.fromTo(item,
            { y: 50, opacity: 0 },
            {
                scrollTrigger: { trigger: item, start: "top 85%" },
                y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: i * 0.05
            }
        );
    });

    gsap.fromTo('.support-wrapper',
        { scale: 0.95, opacity: 0 },
        {
            scrollTrigger: { trigger: '.support-banner-section', start: "top 80%" },
            scale: 1, opacity: 1, duration: 1, ease: 'power3.out'
        }
    );

    gsap.fromTo('.quote-card',
        { x: 50, opacity: 0 },
        {
            scrollTrigger: { trigger: '.about-quote-section', start: "top 75%" },
            x: 0, opacity: 1, duration: 0.8, ease: 'power2.out'
        }
    );

    gsap.fromTo('.testimonial-card',
        { x: -50, opacity: 0 },
        {
            scrollTrigger: { trigger: '.about-quote-section', start: "top 75%" },
            x: 0, opacity: 1, duration: 0.8, ease: 'power2.out'
        }
    );

    setTimeout(() => { ScrollTrigger.refresh(); }, 1000);
});