// patastico_carousel.js

// Carrossel de produtos
const track = document.querySelector('.carousel');
const productCards = document.querySelectorAll('.product-card');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let index = 0;

function showCard(i) {
  const cardWidth = productCards[0].offsetWidth + 16; // largura + gap
  track.scrollTo({ left: i * cardWidth, behavior: 'smooth' });
}

function nextCard() {
  index++;
  if (index >= productCards.length) index = 0;
  showCard(index);
}

function prevCard() {
  index--;
  if (index < 0) index = productCards.length - 1;
  showCard(index);
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', nextCard);
  prevBtn.addEventListener('click', prevCard);
}

// Removida a navegação automática dos cards de serviços, pois agora todos aparecem lado a lado