// ==========================
// Partículas
// ==========================
tsParticles.load('particles-js', {
  particles: {
    number: { value: 80, density: { enable: true, area: 800 } },
    color: { value: "#00d9ff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    links: { enable: true, distance: 150, color: "#00d9ff", opacity: 0.4, width: 1 },
    move: { enable: true, speed: 3 }
  },
  interactivity: {
    events: { onHover: { enable: true, mode: "grab" }, onClick: { enable: true, mode: "push" } },
    modes: { grab: { distance: 250, links: { opacity: 1 } }, push: { quantity: 4 } }
  },
  detectRetina: true
});

// ==========================
// Animaciones de entrada + ScrollSpy
// ==========================
const sections = document.querySelectorAll('main, section');
const navLinks = document.querySelectorAll('nav ul li a');

const mostrarSecciones = () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const boxTop = section.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      section.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", mostrarSecciones);
window.addEventListener("load", mostrarSecciones);

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ==========================
// Slider Compras
// ==========================
function scrollCompras(direction){
  const slider = document.getElementById('comprasSlider');
  slider.scrollBy({ left: direction * 250, behavior: 'smooth' });
}

// Auto-scroll en bucle con pausa
let autoScroll = true;
const toggleBtn = document.getElementById('toggleAutoScroll');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    autoScroll = !autoScroll;
    toggleBtn.textContent = autoScroll ? "⏸ Pausar" : "▶ Continuar";
  });
}

setInterval(() => {
  if (!autoScroll) return;
  const slider = document.getElementById('comprasSlider');
  if (!slider) return;
  const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
  if (atEnd){ 
    slider.scrollTo({ left: 0, behavior: 'smooth' }); 
  } else { 
    slider.scrollBy({ left: 250, behavior: 'smooth' }); 
  }
}, 4000);

// ==========================
// Menú hamburguesa
// ==========================
const menuToggle = document.querySelector('.menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
  });
}

// ==========================
// Botón flotante técnico
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const tecnicoToggle = document.getElementById("tecnicoToggle");
  const tecnicoFloat = document.querySelector(".tecnico-float");

  if (tecnicoToggle && tecnicoFloat) {
    // Abrir/cerrar al hacer clic en el botón
    tecnicoToggle.addEventListener("click", (e) => {
      e.stopPropagation(); // evita cierre inmediato
      tecnicoFloat.classList.toggle("open");
    });

    // Cerrar si hace clic fuera
    document.addEventListener("click", (e) => {
      if (
        tecnicoFloat.classList.contains("open") &&
        !tecnicoFloat.contains(e.target)
      ) {
        tecnicoFloat.classList.remove("open");
      }
    });
  }
});
