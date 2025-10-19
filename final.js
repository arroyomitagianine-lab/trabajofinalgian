document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Funcionalidad del Menú Hamburguesa (para el modo responsivo) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // --- 2. Funcionalidad de los botones principales ---
    const explorarBtn = document.getElementById('explorar-btn');
    const finalBtn = document.getElementById('final-btn');
    const destino = document.getElementById('nuestras-historias');

    function handleButtonClick(event) {
        event.preventDefault();
        if (destino) {
            destino.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('¡Genial! Redirigiendo a la sección de personajes... 🚀');
            window.location.href = '#nuestras-historias';
        }
    }

    if (explorarBtn) explorarBtn.addEventListener('click', handleButtonClick);
    if (finalBtn) finalBtn.addEventListener('click', handleButtonClick);

    // --- 3. Actualizar automáticamente el año en el footer ---
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        const currentYear = new Date().getFullYear();
        currentYearSpan.textContent = currentYear;
    }
});
