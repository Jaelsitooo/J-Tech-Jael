
const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('activo');
  menu.style.display = menu.classList.contains('activo') ? 'block' : 'none';
});

document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      menu.classList.remove('activo');
      menu.style.display = 'none';
    }
  });
});

const carruselContenedor = document.getElementById('carruselContenedor');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.carruselContenedor img');

let index = 0;

function mostrarSlide(i) {
  if (i < 0) index = slides.length - 1;
  else if (i >= slides.length) index = 0;
  carruselContenedor.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener('click', () => {
  index++;
  mostrarSlide(index);
});

prevBtn.addEventListener('click', () => {
  index--;
  mostrarSlide(index);
});

setInterval(() => {
  index++;
  mostrarSlide(index);
}, 5000);
