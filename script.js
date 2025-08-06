// Envio do formulário
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Mensagem enviada com sucesso! Retornaremos em breve.');
});

// Tabs de serviços
function showTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');

  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Carrossel
let current = 0;
const slides = document.querySelectorAll('.carousel-slide');
const track = document.querySelector('.carousel-track');
const indicators = document.querySelector('.carousel-indicators');

// Criar indicadores
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => goToSlide(i));
  indicators.appendChild(dot);
});
updateCarousel();

function moveSlide(direction) {
  current = (current + direction + slides.length) % slides.length;
  updateCarousel();
}

function goToSlide(index) {
  current = index;
  updateCarousel();
}

function updateCarousel() {
  track.style.transform = `translateX(-${current * 100}%)`;
  indicators.querySelectorAll('span').forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
  });
}