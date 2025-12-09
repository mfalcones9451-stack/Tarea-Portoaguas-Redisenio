// 1. Identificar los elementos clave del DOM
const navToggle = document.querySelector('.nav-toggle'); // El botón ☰
const navMenu = document.querySelector('.main-nav');   // El contenedor <nav>

// 2. Definir la función que cambia la clase
function toggleMenu() {
    // La clase 'nav-visible' la definiremos en CSS para mostrar el menú
    navMenu.classList.toggle('nav-visible');
    
    // Opcional: Cambiar el ícono de la hamburguesa por una 'X' al abrir
    if (navMenu.classList.contains('nav-visible')) {
        navToggle.innerHTML = '✕'; // Ícono de cierre
        navToggle.setAttribute('aria-expanded', 'true');
    } else {
        navToggle.innerHTML = '☰'; // Ícono de menú
        navToggle.setAttribute('aria-expanded', 'false');
    }
}

// 3. Asignar el evento al botón
navToggle.addEventListener('click', toggleMenu);