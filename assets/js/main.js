document.addEventListener("DOMContentLoaded", function () {
  if (typeof Swiper === "undefined") return;
  var has = function (sel) { return document.querySelector(sel); };

  // Hero: fading slider (text changes per slide, no controls)
  if (has(".js-hero")) {
    new Swiper(".js-hero", {
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 1000,
      autoplay: { delay: 3500, disableOnInteraction: false },
    });
  }

  // Marquees (text strip + reviews)
  document.querySelectorAll(".js-marquee").forEach(function (el) {
    new Swiper(el, {
      slidesPerView: "auto",
      spaceBetween: parseInt(el.dataset.gap || "32", 10),
      loop: true,
      speed: parseInt(el.dataset.speed || "9000", 10),
      allowTouchMove: false,
      autoplay: { delay: 0, disableOnInteraction: false },
    });
  });

  // Instagram strip
  if (has(".js-ig")) {
    new Swiper(".js-ig", {
      slidesPerView: 1.6,
      spaceBetween: 14,
      loop: true,
      grabCursor: true,
      speed: 800,
      autoplay: { delay: 2200, disableOnInteraction: false },
      breakpoints: { 640: { slidesPerView: 2.6 }, 1024: { slidesPerView: 4.2, spaceBetween: 20 } },
    });
  }

  // Complete the look (product page)
  if (has(".js-look")) {
    new Swiper(".js-look", {
      slidesPerView: 1.6,
      spaceBetween: 16,
      loop: true,
      grabCursor: true,
      speed: 700,
      autoplay: { delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true },
      breakpoints: { 640: { slidesPerView: 2.6 }, 1024: { slidesPerView: 4, spaceBetween: 24 } },
    });
  }

  // Product gallery: large image + thumbnail strip
  if (has(".js-gallery")) {
    var thumbs = new Swiper(".js-thumbs", {
      slidesPerView: 4,
      spaceBetween: 10,
      watchSlidesProgress: true,
    });
    new Swiper(".js-gallery", {
      speed: 600,
      grabCursor: true,
      thumbs: { swiper: thumbs },
    });
  }
});
