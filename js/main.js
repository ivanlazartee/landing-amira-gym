// Menú mobile
const hamburguesa = document.getElementById('hamburguesa');
const menu = document.getElementById('menu');

hamburguesa.addEventListener('click', () => menu.classList.toggle('abierto'));
menu.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => menu.classList.remove('abierto'))
);

// Animación al aparecer en pantalla
const observer = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observer.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.aparecer').forEach(el => observer.observe(el));

// Año automático en el footer
document.getElementById('anio').textContent = new Date().getFullYear();
