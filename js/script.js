document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  hamburger?.addEventListener("click", function () {
    navLinks?.classList.toggle("open");
  });

  // Featured property tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
    });
  });

  // Hero house carousel + dots sync
  const houseThumbs = document.querySelectorAll(".house-thumb-placeholder");
  const dots = document.querySelectorAll(".dot");

  function setActiveHouse(index) {
    houseThumbs.forEach(function (thumb, i) {
      thumb.classList.toggle("active", i === index);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
  }

  houseThumbs.forEach(function (thumb, index) {
    thumb.addEventListener("click", function () {
      setActiveHouse(index);
    });
  });

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      setActiveHouse(index);
    });
  });
});
