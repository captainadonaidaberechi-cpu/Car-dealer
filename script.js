// ========== INTRO ANIMATION ==========
const intro = document.getElementById('introOverlay');
const mainSite = document.getElementById('mainSite');

function finishIntro() {
    intro.style.opacity = '0';
    setTimeout(() => {
        intro.style.display = 'none';
        mainSite.style.opacity = '1';
        document.body.style.overflow = 'auto';
    }, 1000);
}

setTimeout(finishIntro, 2800);
document.body.style.overflow = 'hidden';
mainSite.style.opacity = '0';

// ========== VIDEO AUTOPLAY ==========
const video = document.querySelector('.bg-video');
if (video) video.play().catch(e => console.log('autoplay blocked'));

// ========== TESTIMONIAL SWIPER ==========
new Swiper('.testimonial-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Our team will contact you shortly.');
        contactForm.reset();
    });
}

// ========== BACK TO TOP BUTTON ==========
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backBtn.classList.add('show');
    } else {
        backBtn.classList.remove('show');
    }
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === "#" || href === "") return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== THEME TOGGLE (LIGHT/DARK MODE) ==========
const themeToggle = document.getElementById('themeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');
const themeText = document.getElementById('themeText');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'inline-block';
    themeText.textContent = 'Light Mode';
} else {
    sunIcon.style.display = 'inline-block';
    moonIcon.style.display = 'none';
    themeText.textContent = 'Dark Mode';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'inline-block';
        themeText.textContent = 'Light Mode';
    } else {
        localStorage.setItem('theme', 'dark');
        sunIcon.style.display = 'inline-block';
        moonIcon.style.display = 'none';
        themeText.textContent = 'Dark Mode';
    }
});

// ========== SEARCH & FILTER FUNCTIONALITY ==========
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const resetBtn = document.getElementById('resetFilters');
const resultsCount = document.getElementById('resultsCount');
const products = document.querySelectorAll('.product-card');

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;
    const priceValue = priceFilter.value;
    let visibleCount = 0;

    products.forEach(product => {
        const name = product.getAttribute('data-name').toLowerCase();
        const category = product.getAttribute('data-category');
        const price = parseFloat(product.getAttribute('data-price'));
        let show = true;

        if (searchTerm && !name.includes(searchTerm)) show = false;
        if (categoryValue !== 'all' && category !== categoryValue) show = false;
        if (priceValue !== 'all') {
            if (priceValue === '150000+') {
                if (price < 150000) show = false;
            } else {
                const [min, max] = priceValue.split('-');
                if (price < parseFloat(min) || price > parseFloat(max)) show = false;
            }
        }
        product.style.display = show ? 'block' : 'none';
        if (show) visibleCount++;
    });
    resultsCount.innerHTML = visibleCount === products.length 
        ? `Showing all ${visibleCount} products` 
        : `Showing ${visibleCount} of ${products.length} products`;
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
priceFilter.addEventListener('change', filterProducts);

resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = 'all';
    priceFilter.value = 'all';
    filterProducts();
});

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// ========== COOKIE CONSENT ==========
const cookieConsent = document.getElementById('cookieConsent');
const acceptCookies = document.getElementById('acceptCookies');
const declineCookies = document.getElementById('declineCookies');

if (!localStorage.getItem('cookieConsent')) {
    cookieConsent.style.display = 'flex';
}

acceptCookies.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieConsent.style.display = 'none';
});

declineCookies.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    cookieConsent.style.display = 'none';
});

console.log('My Car My Pride Limited | Nigerian Car Parts Website Loaded | 12 Products | 12 Testimonials | Prices in Naira');