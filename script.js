// Hamburguer Menu Funcionality
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    // Previne scroll quando o menu está aberto
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Fechar menu ao clicar em algum link
document.querySelectorAll('.mobile-menu .menu-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Intersection Observer para animações fade-up
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Remove o observer após animar a primeira vez
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observa todos os elementos com a classe fade-up
document.querySelectorAll('.fade-up').forEach(element => {
    observer.observe(element);
});
