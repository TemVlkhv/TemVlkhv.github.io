const menuBtn = document.querySelector(".menu__btn");
const menu = document.querySelector(".menu__list");
menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

const swiper = new Swiper(".projects__slider", {
  loop: true,
  spaceBetween: 20,
  breakpoints: {
    640: {
      slidesPerView: 2,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },

  navigation: {
    nextEl: ".slider__button_next",
    prevEl: ".slider__button_prev",
  },
  autoplay: {
    disableOnInteraction: true,
    pauseOnMouseEnter: true,
  },
});
