
  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    const shown = navLinks.classList.toggle('show');
    hamburger.setAttribute('aria-expanded', shown ? 'true' : 'false');
  });
  // Simple cart counter demo (à remplacer par ton backend)
  let cartCount = 0;
  const badge = document.getElementById('cart-badge');
  function updateBadge(){
    badge.textContent = cartCount;
    // petit effet
    badge.animate([{ transform:'scale(1.0)' }, { transform:'scale(1.15)' }, { transform:'scale(1.0)' }], { duration:180, easing:'ease-out' });
  }
  function addToCart(){ cartCount++; updateBadge(); }
//  document.getElementById('simulate').addEventListener('click', addToCart);

  
// SLIDER LOGIC
const slider = document.querySelector(".slider");
const dotsContainer = document.querySelector(".dots");
const slides = document.querySelectorAll(".product-slide");
let currentIndex = 0;
// Create dots dynamically
slides.forEach((_, index) => {
  const dot = document.createElement("span");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(index));
  dotsContainer.appendChild(dot);
});
function goToSlide(index) {
  currentIndex = index;
  slider.style.transform = `translateX(-${index * 100}%)`;
  // Update dots
  document.querySelectorAll(".dots span").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}
// Auto play every 5s
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  goToSlide(currentIndex);
}, 5000);


//Filtrage par Alphabet
const wrapper = document.querySelector('.alphabet-wrapper');
let isDown = false;
let startX;
let scrollLeft;
wrapper.addEventListener('mousedown', (e) => {
  isDown = true;
  wrapper.classList.add('active');
  startX = e.pageX - wrapper.offsetLeft;
  scrollLeft = wrapper.scrollLeft;
});
wrapper.addEventListener('mouseleave', () => {
  isDown = false;
  wrapper.classList.remove('active');
});
wrapper.addEventListener('mouseup', () => {
  isDown = false;
  wrapper.classList.remove('active');
});
wrapper.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - wrapper.offsetLeft;
  const walk = (x - startX) * 2; // vitesse de défilement
  wrapper.scrollLeft = scrollLeft - walk;
});

//Filtrage par catégorie
const carousel = document.querySelector('.category-carousel');
const pagination = document.querySelector('.carousel-pagination');
const blocks = document.querySelectorAll('.category-block');
let currentIndex2 = 0;
const blocksPerPage = 4; // nombre de blocs visibles sur mobile
const totalPages = Math.ceil(blocks.length / blocksPerPage);
// Création des bullets de pagination
for (let i = 0; i < totalPages; i++) {
  const span = document.createElement('span');
  if(i === 0) span.classList.add('active');
  span.addEventListener('click', () => {
    currentIndex2 = i;
    updateCarousel();
  });
  pagination.appendChild(span);
}
function updateCarousel() {
  const offset = currentIndex2 * (blocksPerPage * 170);
  carousel.style.transform = `translateX(-${offset}px)`;
  document.querySelectorAll('.carousel-pagination span').forEach((span, idx) => {
    span.classList.toggle('active', idx === currentIndex2);
  });
}
// Défilement automatique seulement si écran < 768px
function startAutoCarousel() {
  if (window.innerWidth < 768) {
    setInterval(() => {
      currentIndex2 = (currentIndex2 + 1) % totalPages;
      updateCarousel();
    }, 3000);
  }
}
startAutoCarousel();
// Optionnel : réévaluer au resize si tu veux recalculer le carrousel
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    carousel.style.transform = 'none';
  }
});

//Carroussel Actus

const newsCarousel = document.querySelector('.news-carousel');
const newsPagination = document.querySelector('.news-pagination');
const newsBlocks = document.querySelectorAll('.news-block');
let newsIndex = 0;
const newsPerPage = 3;
const totalNewsPages = Math.ceil(newsBlocks.length / newsPerPage);
// Créer les bullets
for (let i = 0; i < totalNewsPages; i++) {
  const span = document.createElement('span');
  if(i === 0) span.classList.add('active');
  span.addEventListener('click', () => {
    newsIndex = i;
    updateNewsCarousel();
  });
  newsPagination.appendChild(span);
}
function updateNewsCarousel() {
  const offset = newsIndex * (newsPerPage * 270); // largeur bloc + gap
  newsCarousel.style.transform = `translateX(-${offset}px)`;
  document.querySelectorAll('.news-pagination span').forEach((span, idx) => {
    span.classList.toggle('active', idx === newsIndex);
  });
}
// Auto-scroll toutes les 4s
setInterval(() => {
  newsIndex = (newsIndex + 1) % totalNewsPages;
  updateNewsCarousel();
}, 4000);