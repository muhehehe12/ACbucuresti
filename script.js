document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Hamburger Menu Logic ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // --- 2. Language Toggle Logic (EN / RO) ---
    const body = document.body;
    const langBtnDesktop = document.getElementById('lang-toggle');
    const langBtnMobile = document.getElementById('lang-toggle-mobile');

    function toggleLanguage() {
        if (body.classList.contains('lang-ro')) {
            body.classList.replace('lang-ro', 'lang-en');
            langBtnDesktop.innerText = 'RO';
            langBtnMobile.innerText = 'Romanian Version';
        } else {
            body.classList.replace('lang-en', 'lang-ro');
            langBtnDesktop.innerText = 'EN';
            langBtnMobile.innerText = 'English Version';
        }
    }

    langBtnDesktop.addEventListener('click', toggleLanguage);
    langBtnMobile.addEventListener('click', () => {
        toggleLanguage();
        mobileMenu.classList.remove('active'); // close menu on mobile after switching
    });

    // --- 3. Scroll Animations (Intersection Observer) ---
    const scrollElements = document.querySelectorAll('.scroll-anim');

    const elementInView = (entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Optional: stop observing once animated to keep it visible
            scrollObserver.unobserve(entry.target); 
        }
    };

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(elementInView);
    }, observerOptions);

    scrollElements.forEach(el => {
        scrollObserver.observe(el);
    });

});
