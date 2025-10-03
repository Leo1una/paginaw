window.addEventListener("load", () => { document.getElementById("loader").classList.add("hidden"); });

const scrollUp = document.getElementById("scrollUp");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) { scrollUp.classList.add("show"); }
    else { scrollUp.classList.remove("show"); }
});
scrollUp.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelectorAll(".navbar a").forEach(link => {
    if (link.getAttribute("href").startsWith("#")) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
        });
    }
});

function loadVideo(src) {
    const player = document.getElementById('mainPlayer');
    player.src = src;
    player.play();
}

const toggle = document.getElementById("themeToggle");
const icon = toggle.querySelector("i");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const menuList = document.getElementById("menuList");
menuToggle.addEventListener("click", () => { menuList.classList.toggle("show"); });

document.getElementById("vacantesBtn").addEventListener("click", function () {
    Swal.fire({
        title: 'Redirección',
        text: 'Serás redirigido a la página oficial de JSoft Group para ver las vacantes disponibles.',
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#004aad',
        cancelButtonColor: '#d33'
    }).then((result) => {
        if (result.isConfirmed) {
            // Redirigir al login
            window.location.href = "/login/";
        }
    });
});

const sliderTrack = document.querySelector(".slider-track");
if (sliderTrack) { sliderTrack.innerHTML += sliderTrack.innerHTML; }

const logosTrack = document.querySelector(".logos-track");
if (logosTrack) {
    logosTrack.innerHTML += logosTrack.innerHTML;
}

var swiper = new Swiper(".mySwiper", {
    loop: true,                // bucle infinito
    autoplay: {
      delay: 3000,             // 3 seg entre slides
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    slidesPerView: 1,          // 1 por pantalla
    spaceBetween: 20,
    breakpoints: {
      768: {
        slidesPerView: 2,      // en tablet
      },
      1024: {
        slidesPerView: 3,      // en escritorio
      },
    },
  });

  function mostrarComentarioCompleto(id) {
  const card = document.querySelector(`#comentario-${id} .comentario-texto`);
  Swal.fire({
    title: 'Comentario',
    html: `<p style="text-align:left;">${card.textContent}</p>`,
    confirmButtonText: 'Cerrar'
  });
}

function inicializarGaleriaSwiper(selector = ".mySwiper") {
  return new Swiper(selector, {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 40,
      stretch: 0,
      depth: 120,
      modifier: 2,
      slideShadows: true,
    },
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}


function inicializarLightbox(selector = ".swiper-slide img") {
  const imagenes = document.querySelectorAll(selector);

  imagenes.forEach(img => {
    img.style.cursor = "pointer"; // mano al pasar
    img.addEventListener("click", () => {
      abrirLightbox(img.src, img.alt);
    });
  });
}

function abrirLightbox(src, titulo) {
  const lightbox = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-caption").innerText = titulo;
  lightbox.style.display = "flex";
}

function cerrarLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function loadVideo(src, titulo, element) {
    const player = document.getElementById("mainPlayer");
    const videoTitle = document.getElementById("videoTitle");

    // Cambiar video y título
    player.src = src;
    player.play();
    videoTitle.textContent = titulo;

    // Resaltar el video activo
    document.querySelectorAll(".video-item").forEach(item => {
      item.classList.remove("active");
      item.querySelector(".play-icon").style.color = "var(--play-icon)";
    });

    element.classList.add("active");
    element.querySelector(".play-icon").style.color = "var(--play-icon-active)";
  }

  function bloquearInteracciones() {
    document.addEventListener("contextmenu", function(e) {
        e.preventDefault();
    });
    document.addEventListener("selectstart", function(e) {
        e.preventDefault();
    });
    document.addEventListener("copy", function(e) {
        e.preventDefault();
        alert("⚠️ Copiar está deshabilitado en esta página.");
    });

}

