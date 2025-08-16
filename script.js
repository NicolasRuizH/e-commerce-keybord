let prevScrollPos = window.scrollY;
const header = document.querySelector("header");


window.addEventListener("scroll", () => {
  const currentScrollPos = window.scrollY;

  if (currentScrollPos > prevScrollPos) {
    // Scroll hacia abajo
    header.style.top = "-80px";
  } else {
    // Scroll hacia arriba
    header.style.top = "0";
  }

  prevScrollPos = currentScrollPos;
});


// menu-nav
const menuIcon = document.querySelector(".menu i");
const nav = document.querySelector(".nav");

menuIcon.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll('.list-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});





// //SWIPER EFECTS SWIPER EFECTS SWIPER EFECTS SWIPER EFECTS 
const swiper = new Swiper('#swiper-1', {
  effect: 'fade',
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.swiper-pagination',
    clickable: true, // Permite hacer clic en la paginación
  },

  navigation: {
    nextEl: '.arrow-next',
    prevEl: '.arrow-prev',
  },

  autoplay: {
    delay: 5000,
    disableOnInteraction: false, // No se detiene al interactuar con el slider
  },
  fadeEffect: {
    crossFade: true, // Hace un mejor fundido entre imágenes
  },

  speed: 1500, // Controla la duración de la transición
});




// LUPA LUPA LUPA LUPA LUPA LUPA LUPA LUPA LUPA LUPA 
document.querySelectorAll(".image-container").forEach(container => {
  const imagen = container.querySelector(".nueva-imagen");
  const imagenBack = container.querySelector("#imagen");
  const lupa = container.querySelector(".lupa");
  let lupaActiva = false;

  imagen.addEventListener("click", () => {
    if (window.innerWidth > 768) {
      lupaActiva = !lupaActiva;
      lupa.style.display = lupaActiva ? "block" : "none";
    }
  });

  container.addEventListener("mousemove", (e) => {
    if (!lupaActiva) return;

    const { left, top, width, height } = imagenBack.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    lupa.style.left = `${e.clientX - 60}px`;
    lupa.style.top = `${e.clientY - 60}px`;
    lupa.style.backgroundImage = `url('${imagenBack.src}')`;
    lupa.style.backgroundPosition = `${x}% ${y}%`;
  });

});



//lupa responsive
document.querySelectorAll(".main-image").forEach(img => {
  img.addEventListener("click", () => {
    // Solo activar en pantallas pequeñas
    if (window.innerWidth <= 768) {
      const overlay = document.createElement("div");
      overlay.classList.add("image-modal-overlay");

      const bigImg = document.createElement("img");
      bigImg.src = img.src;
      overlay.appendChild(bigImg);

      document.body.appendChild(overlay);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          overlay.remove();
        }
      });
    }
  });
});






document.addEventListener("DOMContentLoaded", function () {

  var swiper2 = new Swiper("#swiper-2-mod", {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: 'auto',
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2.5,
      slideShadows: false, // Desactiva las sombras que pueden causar el efecto gris
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });
});




//TEXTO AUTOMATICO
document.addEventListener("DOMContentLoaded", function () {
  const marquee = document.querySelector(".marquee");
  const marqueeContent = document.querySelector(".marquee-content");

  // Duplica el contenido para que no haya espacios en blanco
  marqueeContent.innerHTML += " " + marqueeContent.innerHTML;

  let speed = 1.5; // Ajusta la velocidad del desplazamiento
  let posX = 0;

  function moveMarquee() {
    posX -= speed;
    if (Math.abs(posX) >= marqueeContent.scrollWidth / 2) {
      posX = 0; // Reinicia la posición sin cortes
    }
    marqueeContent.style.transform = `translateX(${posX}px)`;
    requestAnimationFrame(moveMarquee);
  }

  moveMarquee();
});





// CARRITO DE COMPRA
document.addEventListener("DOMContentLoaded", () => {
  const carrito = document.querySelector(".carrito");
  const overlay = document.querySelector(".carrito-overlay");
  const botonesComprar = document.querySelectorAll(".comprar-btn");
  const cerrarCarrito = document.querySelector(".cerrar-carrito");
  const contenidoCarritoColumna = document.querySelector(".contenido-carrito-columna");

  // Lista para almacenar productos
  let productosEnCarrito = [];

  botonesComprar.forEach(boton => {
    boton.addEventListener("click", (e) => {
      const swiperSlide = e.target.closest(".swiper-slide");
      if (!swiperSlide) return;

      const nombre = swiperSlide.querySelector(".titulo-swiper h4")?.innerText || "Sin nombre";
      const imagen = swiperSlide.querySelector(".imagen-carrito")?.src || "";
      const precio = swiperSlide.querySelector(".precio-carrusel")?.innerText || "Sin precio";

      productosEnCarrito.push({ nombre, imagen, precio });

      actualizarCarrito();

      carrito.style.right = "0";
      overlay.style.display = "block";
    });
  });

  // Cerrar el carrito
  cerrarCarrito.addEventListener("click", () => {
    carrito.style.right = "-100%";
    overlay.style.display = "none";
  });

  overlay.addEventListener("click", () => {
    carrito.style.right = "-100%";
    overlay.style.display = "none";
  });

  // Función para actualizar el carrito
  function actualizarCarrito() {
    contenidoCarritoColumna.innerHTML = '';
    let sumaTotal = 0;

    productosEnCarrito.forEach((producto, index) => {
      const productoHTML = `
        <div class="producto-item">
          <div class="contenido-carrito-1">
            <p><strong>Producto:</strong><br> ${producto.nombre}</p>
          </div>
          <div class="contenido-carrito-2">
            <img src="${producto.imagen}" class="imagen-carrito" alt="${producto.nombre}">
          </div>
          <div class="contenido-carrito-3">
            <p><strong>Precio:</strong> ${producto.precio}</p>
            <div class="eliminar-del-carrito" data-index="${index}">
              <i class="bi bi-trash"></i> Eliminar
            </div>
          </div>
        </div>
      `;

      contenidoCarritoColumna.innerHTML += productoHTML;
      sumaTotal += parseFloat(producto.precio.replace('$', '').trim());
    });

    const totalVacio = document.querySelector('.total-carrito');
    totalVacio.textContent = `$${sumaTotal.toFixed(2)}`;

    const botonesEliminar = document.querySelectorAll(".eliminar-del-carrito");
    botonesEliminar.forEach(boton => {
      boton.addEventListener("click", (e) => {
        const index = e.target.closest(".eliminar-del-carrito").dataset.index;
        eliminarProducto(index);
      });
    });
  }

  function eliminarProducto(index) {
    productosEnCarrito.splice(index, 1);
    actualizarCarrito();
  }
});


//nav CARRITO
const comprarNav = document.querySelector('.comprar');
const carrito = document.querySelector(".carrito");
const overlay = document.querySelector(".carrito-overlay");
comprarNav.addEventListener('click', () => {
  carrito.style.right = "0";
  overlay.style.display = "block";
})



