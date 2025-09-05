document.addEventListener("DOMContentLoaded", function() {
  const carouselElement = document.getElementById('carouselProjetos');
  const carouselItems = carouselElement.querySelectorAll('.carousel-item');
  let currentIndex = 0;
  const intervalTime = 3000;

  function showNextSlide() {
    carouselItems[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % carouselItems.length;
    carouselItems[currentIndex].classList.add('active');
  }
  setInterval(showNextSlide, intervalTime);
});
