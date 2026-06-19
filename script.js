const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
const prevButton = document.querySelector('.carousel-control.prev');
const nextButton = document.querySelector('.carousel-control.next');
let activeIndex = 0;

const updateHeader = () => {
  if (window.scrollY > 40) {
    header.style.background = 'rgba(10, 10, 10, 0.72)';
    header.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
  } else {
    header.style.background = 'rgba(10, 10, 10, 0.8)';
    header.style.borderBottomColor = 'rgba(255, 255, 255, 0.05)';
  }
};

const showSlide = (index) => {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
  });
};

const nextSlide = () => {
  activeIndex = (activeIndex + 1) % slides.length;
  showSlide(activeIndex);
};

const prevSlide = () => {
  activeIndex = (activeIndex - 1 + slides.length) % slides.length;
  showSlide(activeIndex);
};

window.addEventListener('scroll', updateHeader);

if (nextButton) nextButton.addEventListener('click', nextSlide);
if (prevButton) prevButton.addEventListener('click', prevSlide);

let carouselInterval = setInterval(nextSlide, 6000);

const carouselNode = document.querySelector('.testimonial-carousel');
if (carouselNode) {
  carouselNode.addEventListener('mouseenter', () => clearInterval(carouselInterval));
  carouselNode.addEventListener('mouseleave', () => {
    carouselInterval = setInterval(nextSlide, 6000);
  });
}

updateHeader();
showSlide(activeIndex);
