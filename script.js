// ==========================================
// CONFIGURAÇÕES DA HOSPEDAGEM
// ==========================================

const config = {

    whatsapp: "5531988835511",

    whatsappMessage:
        "Olá! Gostaria de informações sobre a hospedagem na Casa na Montanha.",

    airbnb: "https://www.airbnb.com.br/rooms/1432636638892477240",

    endereco: "Zona rural de Santana do Riacho - MG",

    googleMaps: "https://maps.app.goo.gl/SPw9T5p7kEw6bxPn9",

    // Fotografias do cabeçalho
    fotosCapa: [
        "./foto1.avif",
        "./foto2.avif",
        "./foto 3.jpeg"
    ],

    // Fotografia da apresentação
    fotoSobre: "./foto 3.jpeg",
    videoSobre: "./casadamontanhavideo.mp4",

    // Fotografia da seção de reservas
    fotoReservas: "./foto2.avif",

    // Galeria completa
    fotos: [

        // Fotografias principais
        "./foto1.avif",
        "./foto 4.avif",
        "./foto2.avif",

        // Área externa
        "./foto 5.avif",
        "./area externa.avif",
        "./area externa 2.avif",

        // Natureza
        "./jardim.jpeg",
        "./cachueira.avif",
        "./cachueira 2.avif",

        // Novas fotografias dos quartos
        "./Quarto Aconchegante com Cama Bege.png",
        "./Quarto Minimalista com Cama Arrumada.png",
        "./Quarto neutro com cama impecável.png",

        // Ambientes internos
        "./cozinha.avif",
        "./corredor.jpeg",
        "./banheiro.avif",
        "./banheiro2.avif"

    ],

    // Descrições das fotografias
    descricoesFotos: [

        "Vista da Casa na Montanha",
        "Paisagem e natureza da hospedagem",
        "Casa na Montanha",
        "Vista da propriedade",
        "Área externa da hospedagem",
        "Espaço externo em meio à natureza",
        "Jardim da propriedade",
        "Cachoeira em meio à natureza",
        "Belezas naturais da região",

        "Quarto aconchegante com roupa de cama bege",
        "Quarto com decoração minimalista e roupa de cama em tons neutros",
        "Quarto com cama arrumada e iluminação natural",

        "Cozinha da hospedagem",
        "Corredor interno da casa",
        "Banheiro da hospedagem",
        "Detalhes do banheiro"

    ]

};


// ==========================================
// WHATSAPP E AIRBNB
// ==========================================

function configurarLinks(seletor, url, mensagem) {

    document.querySelectorAll(seletor).forEach(link => {

        if (url) {

            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

        } else {

            link.addEventListener("click", event => {

                event.preventDefault();
                alert(mensagem);

            });

        }

    });

}

const telefone = config.whatsapp.replace(/\D/g, "");

const whatsappURL = telefone
    ? `https://wa.me/${telefone}?text=${encodeURIComponent(config.whatsappMessage)}`
    : "";

configurarLinks(
    ".whatsapp-link",
    whatsappURL,
    "Entre em contato conosco em breve pelo WhatsApp."
);

configurarLinks(
    ".airbnb-link",
    config.airbnb,
    "O link de reservas será disponibilizado em breve."
);


// ==========================================
// MENU RESPONSIVO
// ==========================================

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function atualizarHeader() {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

}

window.addEventListener("scroll", atualizarHeader);

atualizarHeader();

function fecharMenu() {

    nav.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

}

menuToggle.addEventListener("click", () => {

    const aberto = nav.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(aberto)
    );

    menuToggle.innerHTML = aberto
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", fecharMenu);

});


// ==========================================
// FOTOGRAFIAS PRINCIPAIS DO CABEÇALHO
// ==========================================

const heroImages = document.getElementById("heroImages");

config.fotosCapa.forEach((foto, index) => {

    const slide = document.createElement("div");

    slide.className = index === 0
        ? "hero-slide active"
        : "hero-slide";

    slide.style.backgroundImage = `url("${foto}")`;

    heroImages.appendChild(slide);

});

const slides = document.querySelectorAll(".hero-slide");

let slideAtual = 0;

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (slides.length > 1 && !reduzirMovimento) {

    setInterval(() => {

        slides[slideAtual].classList.remove("active");

        slideAtual = (slideAtual + 1) % slides.length;

        slides[slideAtual].classList.add("active");

    }, 6000);

}


// ==========================================
// FOTOGRAFIA DA APRESENTAÇÃO
// ==========================================

const aboutVideo = document.getElementById("aboutVideo");
const videoToggle = document.getElementById("videoToggle");
aboutVideo.poster = config.fotoSobre;
aboutVideo.muted = true;
let pausaManual = false;
function reproduzirVideo() {
    if (!aboutVideo.getAttribute("src")) aboutVideo.src = config.videoSobre;
    aboutVideo.play().catch(() => {});
}
function atualizarBotaoVideo() {
    const texto = aboutVideo.paused ? "Reproduzir" : "Pausar";
    videoToggle.textContent = texto;
    videoToggle.setAttribute("aria-label", texto + " vídeo");
}
aboutVideo.addEventListener("play", atualizarBotaoVideo);
aboutVideo.addEventListener("pause", atualizarBotaoVideo);
aboutVideo.addEventListener("error", () => {
    const imagem = document.createElement("img");
    imagem.src = config.fotoSobre;
    imagem.alt = "Conheça nossa casa na montanha";
    imagem.className = "intro-fallback";
    aboutVideo.replaceWith(imagem);
    videoToggle.hidden = true;
});
videoToggle.addEventListener("click", () => {
    if (aboutVideo.paused) { pausaManual = false; reproduzirVideo(); }
    else { pausaManual = true; aboutVideo.pause(); }
});
if (!reduzirMovimento && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !pausaManual) reproduzirVideo();
        else aboutVideo.pause();
    }, { threshold: 0.35 });
    observer.observe(aboutVideo);
}


// ==========================================
// FOTOGRAFIA DA SEÇÃO DE RESERVAS
// ==========================================

const bookingBackground =
    document.getElementById("bookingBackground");

bookingBackground.style.backgroundImage =
    `url("${config.fotoReservas}")`;


// ==========================================
// GALERIA DE FOTOGRAFIAS
// ==========================================

const galleryGrid = document.getElementById("galleryGrid");

config.fotos.forEach((foto, index) => {

    const item = document.createElement("button");

    item.className = "gallery-item";

    item.type = "button";

    const descricao = config.descricoesFotos[index] ||
        `Fotografia da Casa na Montanha ${index + 1}`;

    item.setAttribute(
        "aria-label",
        `Ampliar: ${descricao}`
    );

    const imagem = document.createElement("img");

    imagem.src = foto;

    imagem.alt = descricao;

    imagem.loading = "lazy";

    const overlay = document.createElement("span");

    overlay.className = "gallery-overlay";

    overlay.innerHTML =
        '<i class="fa-solid fa-magnifying-glass-plus"></i>';

    item.appendChild(imagem);

    item.appendChild(overlay);

    item.addEventListener("click", () => {

        abrirGaleria(index);

    });

    galleryGrid.appendChild(item);

});


// ==========================================
// GALERIA AMPLIADA
// ==========================================

const lightbox = document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const imageCounter =
    document.getElementById("imageCounter");

let fotoAtual = 0;

function atualizarFoto() {

    lightboxImage.src = config.fotos[fotoAtual];

    lightboxImage.alt =
        config.descricoesFotos[fotoAtual] ||
        `Fotografia da hospedagem ${fotoAtual + 1}`;

    imageCounter.textContent =
        `${fotoAtual + 1} / ${config.fotos.length}`;

}

function abrirGaleria(index) {

    fotoAtual = index;

    atualizarFoto();

    if (!lightbox.open) {

        lightbox.showModal();

    }

}

function fecharGaleria() {

    lightbox.close();

}

function proximaFoto() {

    fotoAtual =
        (fotoAtual + 1) % config.fotos.length;

    atualizarFoto();

}

function fotoAnterior() {

    fotoAtual =
        (fotoAtual - 1 + config.fotos.length)
        % config.fotos.length;

    atualizarFoto();

}

document.getElementById("closeLightbox")
    .addEventListener("click", fecharGaleria);

document.getElementById("nextImage")
    .addEventListener("click", proximaFoto);

document.getElementById("prevImage")
    .addEventListener("click", fotoAnterior);

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        fecharGaleria();

    }

});

document.addEventListener("keydown", event => {

    if (!lightbox.open) return;

    if (event.key === "ArrowRight") {

        proximaFoto();

    }

    if (event.key === "ArrowLeft") {

        fotoAnterior();

    }

});


// ==========================================
// NAVEGAÇÃO DA GALERIA PELO CELULAR
// ==========================================

let touchStartX = 0;

let touchEndX = 0;

lightbox.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });

lightbox.addEventListener("touchend", event => {

    touchEndX = event.changedTouches[0].screenX;

    const distancia = touchStartX - touchEndX;

    if (distancia > 50) {

        proximaFoto();

    }

    if (distancia < -50) {

        fotoAnterior();

    }

}, { passive: true });


// ==========================================
// GOOGLE MAPS
// ==========================================

const mapsLink = document.getElementById("mapsLink");

const googleMap = document.getElementById("googleMap");

const propertyAddress =
    document.getElementById("propertyAddress");

if (config.endereco) {

    propertyAddress.textContent = config.endereco;

    const enderecoCodificado =
        encodeURIComponent(config.endereco);

    googleMap.src =
        `https://maps.google.com/maps?q=${enderecoCodificado}&z=15&output=embed`;

    mapsLink.href = config.googleMaps ||
        `https://www.google.com/maps/dir/?api=1&destination=${enderecoCodificado}`;

    mapsLink.target = "_blank";

    mapsLink.rel = "noopener noreferrer";

} else {

    propertyAddress.textContent =
        "Localização em breve.";

    googleMap.srcdoc = `
        <div style="
            height: 95vh;
            display: grid;
            place-items: center;
            background: #e5e9df;
            color: #344536;
            font-family: Arial, sans-serif;
            text-align: center;
        ">
            <p>Mapa da hospedagem em breve.</p>
        </div>
    `;

    mapsLink.addEventListener("click", event => {

        event.preventDefault();

        alert("A localização será disponibilizada em breve.");

    });

}


// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();