let currentSlide = 0;
const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".menu-card");

function moveCarousel(direction) {
  if (!track) return;
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}
if (track) {
  setInterval(() => moveCarousel(1), 5000);
}
function goToSection(url) {
  window.location.href = url;
}