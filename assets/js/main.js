// Initialize Lucide Icons
lucide.createIcons();

// Sticky Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation (Basic implementation)
const revealElements = document.querySelectorAll('.feature-card, .listing-card, .about-img, .about-text, .search-filter');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;

    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < triggerBottom) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for reveal
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger once on load

// Form Submission handling (Prevent default)
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Merci pour votre message ! Un conseiller de l\'Agence Immo Transac vous recontactera très prochainement.');
        contactForm.reset();
    });
}

// Search Filter Mock Functionality
const searchBtn = document.querySelector('.btn-search');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const filters = {
            offre: document.querySelector('.filter-group:nth-child(1) select').value,
            bien: document.querySelector('.filter-group:nth-child(2) select').value,
            location: document.querySelector('.filter-group:nth-child(3) select').value,
            budget: document.querySelector('.filter-group:nth-child(4) input').value,
            surface: document.querySelector('.filter-group:nth-child(5) input').value
        };
        console.log('Recherche en cours avec les filtres:', filters);
        alert('Recherche en cours pour ' + filters.bien + ' en ' + filters.offre + ' à ' + filters.location + '...');
    });
}
