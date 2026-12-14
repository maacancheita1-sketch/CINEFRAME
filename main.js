/* CINEFRAME · Interacciones JavaScript */
document.addEventListener('DOMContentLoaded', function () {
  // Menú adaptable: clic para abrir/cerrar y cerrar con Escape.
  const menuButton = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuButton && mainNav) {
    menuButton.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.innerHTML = isOpen ? 'Cerrar <span aria-hidden="true">✕</span>' : 'Menú <span aria-hidden="true">☰</span>';
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.innerHTML = 'Menú <span aria-hidden="true">☰</span>';
        menuButton.focus();
      }
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 760px)').matches) {
          mainNav.classList.remove('is-open');
          menuButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Identifica visualmente la página activa en la navegación.
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (link) {
    if (link.getAttribute('href') === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });

  // Año actualizado automáticamente.
  document.querySelectorAll('.current-year').forEach(function (year) {
    year.textContent = String(new Date().getFullYear());
  });

  // Buscador por palabras clave para navegar entre las secciones.
  const destinations = [
    { words: ['historia', 'origen', 'evolución', 'lumière'], file: 'historia.html' },
    { words: ['lenguaje', 'plano', 'montaje', 'sonido', 'iluminación', 'encuadre'], file: 'lenguaje.html' },
    { words: ['producción', 'preproducción', 'postproducción', 'rodaje'], file: 'produccion.html' },
    { words: ['recurso', 'fuente', 'archivo', 'biblioteca'], file: 'recursos.html' }
  ];
  document.querySelectorAll('.search-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const input = form.querySelector('input[type="search"]');
      const query = (input ? input.value : '').trim().toLocaleLowerCase('es');
      if (!query) { if (input) input.focus(); return; }
      const match = destinations.find(function (item) {
        return item.words.some(function (word) { return query.includes(word); });
      });
      window.location.href = match ? match.file : 'index.html';
    });
  });

  // Carrusel Bootstrap: avance automático y controles manuales.
  const carouselElement = document.getElementById('cineframeCarousel');
  if (carouselElement && window.bootstrap && window.bootstrap.Carousel) {
    window.bootstrap.Carousel.getOrCreateInstance(carouselElement, {
      interval: 4500, ride: 'carousel', pause: 'hover', touch: true, wrap: true
    });
  }

  // Botón flotante para regresar al inicio de la página.
  const backToTop = document.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'back-to-top';
  backToTop.textContent = '↑';
  backToTop.setAttribute('aria-label', 'Volver al inicio de la página');
  document.body.appendChild(backToTop);
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  function updateBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 350);
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
});
