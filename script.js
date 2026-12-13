// ==========================================
// MENÚ DE NAVEGACIÓN MÓVIL
// ==========================================

const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');

// Abrir y cerrar el menú móvil
if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');

        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? '×' : '☰';
    });

    // Cerrar el menú al seleccionar una sección
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = '☰';
        });
    });
}

// ==========================================
// AÑO AUTOMÁTICO DEL FOOTER
// ==========================================

const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}

// ==========================================
// CARRUSEL PUBLICITARIO SCRAT 0°
// ==========================================

const adsSlides = document.querySelectorAll('.ads-slide');
const adsDotsContainer = document.getElementById('adsDots');
const adsPrev = document.getElementById('adsPrev');
const adsNext = document.getElementById('adsNext');

if (adsSlides.length > 0 && adsDotsContainer) {

    let currentAd = 0;
    let adsInterval;

    // Crear indicadores
    adsSlides.forEach((slide, index) => {

        const dot = document.createElement('button');

        dot.classList.add('ads-dot');

        dot.setAttribute('aria-label', `Ver anuncio ${index + 1}`);

        dot.addEventListener('click', () => {
            showAd(index);
            restartAds();
        });

        adsDotsContainer.appendChild(dot);

    });

    const adsDots = adsDotsContainer.querySelectorAll('.ads-dot');

    // Mostrar anuncio
    function showAd(index) {

        currentAd = (index + adsSlides.length) % adsSlides.length;

        adsSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentAd);
            adsDots[i].classList.toggle('active', i === currentAd);
        });

    }

    // Siguiente anuncio
    function nextAd() {
        showAd(currentAd + 1);
    }

    // Anuncio anterior
    function prevAd() {
        showAd(currentAd - 1);
    }

    // Reiniciar temporizador
    function restartAds() {
        clearInterval(adsInterval);
        adsInterval = setInterval(nextAd, 5000);
    }

    if (adsNext) {
        adsNext.addEventListener('click', () => {
            nextAd();
            restartAds();
        });
    }

    if (adsPrev) {
        adsPrev.addEventListener('click', () => {
            prevAd();
            restartAds();
        });
    }

    // Deslizamiento táctil
    let touchStartX = 0;

    const slider = document.getElementById('adsSlider');

    slider.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (event) => {

        const touchEndX = event.changedTouches[0].screenX;
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {

            difference > 0 ? nextAd() : prevAd();

            restartAds();
        }

    }, { passive: true });

    // Iniciar carrusel
    showAd(0);
    restartAds();

}

// ==========================================
// LÍNEA CREADOR - SELECTOR DE FRAPPÉS
// ==========================================

const creatorOptions = document.querySelectorAll('.creator-option');

const creatorImage = document.getElementById('creatorProductImage');
const creatorPlaceholder = document.getElementById('creatorPlaceholder');

const creatorNumber = document.getElementById('creatorNumber');
const creatorName = document.getElementById('creatorProductName');
const creatorDescription = document.getElementById('creatorProductDescription');
const creatorIngredients = document.getElementById('creatorProductIngredients');

const creatorOrder = document.getElementById('creatorOrder');

const whatsappNumber = '573000227882';


// Función para actualizar el producto seleccionado
function updateCreatorProduct(option) {

    // Obtener información del producto
    const name = option.dataset.name || 'Frappé Creador';

    const description = option.dataset.description || '';

    const ingredients = option.dataset.ingredients || '';

    const image = option.dataset.image || '';

    const number = option.dataset.number || '';

    // Actualizar nombre
    if (creatorName) {
        creatorName.textContent = name;
    }

    // Actualizar número de creación
    if (creatorNumber) {
        creatorNumber.textContent = number;
    }

    // Actualizar descripción
    if (creatorDescription) {
        creatorDescription.textContent = description;
    }

    // Actualizar ingredientes
    if (creatorIngredients) {
        creatorIngredients.textContent = ingredients;
    }

    // Actualizar imagen
    if (creatorImage && image) {

        creatorImage.classList.add('changing');

        creatorImage.onload = () => {
            creatorImage.classList.remove('changing');
            creatorImage.style.display = 'block';

            if (creatorPlaceholder) {
                creatorPlaceholder.style.display = 'none';
            }
        };

        creatorImage.onerror = () => {
            creatorImage.style.display = 'none';

            if (creatorPlaceholder) {
                creatorPlaceholder.style.display = 'flex';
            }
        };

        creatorImage.src = image;
        creatorImage.alt = name;
    }

    // Actualizar botón de WhatsApp
    if (creatorOrder) {

        const message = `Hola SCRAT 0°, quiero pedir el frappé ${name}.`;

        creatorOrder.href =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    // Marcar opción seleccionada
    creatorOptions.forEach(button => {
        button.classList.remove('active');
        button.setAttribute('aria-pressed', 'false');
    });

    option.classList.add('active');
    option.setAttribute('aria-pressed', 'true');
}

// Escuchar clics en los sabores
creatorOptions.forEach(option => {

    option.addEventListener('click', () => {
        updateCreatorProduct(option);
    });

});

// Seleccionar automáticamente el primer producto al cargar
if (creatorOptions.length > 0) {

    const activeOption =
        document.querySelector('.creator-option.active') || creatorOptions[0];

    updateCreatorProduct(activeOption);
}