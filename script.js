// Sticky Header
const stickyHeader = document.getElementById('sticky-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight / 2) {
    stickyHeader.classList.add('show');
  } else {
    stickyHeader.classList.remove('show');
  }
});

// Carousel Functionality
const track = document.querySelector('.carousel-track');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex > 1) currentIndex = 0;

  track.style.transform = `translateX(-${currentIndex * 320}px)`;
});

prevBtn.addEventListener('click', () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = 1;

  track.style.transform = `translateX(-${currentIndex * 320}px)`;
});

// Zoom Preview
const images = document.querySelectorAll('.carousel-image');
const zoomedImage = document.getElementById('zoomed-image');

images.forEach(image => {
  image.addEventListener('mouseenter', () => {
    zoomedImage.src = image.src;
    zoomedImage.style.display = 'block';
  });

  image.addEventListener('mouseleave', () => {
    zoomedImage.style.display = 'none';
  });
});
