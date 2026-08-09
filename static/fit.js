(function () {
  "use strict";

  function fitAll() {
    document.querySelectorAll(".slide-fit").forEach(function (el) {
      if (el.classList.contains("no-scale-fit")) { el.style.transform = "none"; return; }
      el.style.transform = "none";
      var slide = el.parentElement;
      var avail = slide.clientHeight;
      var natural = el.scrollHeight;
      var scale = avail > 0 && natural > avail ? avail / natural : 1;
      el.style.transform = scale < 1 ? "scale(" + scale + ")" : "none";
    });
  }

  window.addEventListener("load", fitAll);
  window.addEventListener("resize", fitAll);
  document.addEventListener("DOMContentLoaded", fitAll);
  document.querySelectorAll(".slide-fit img").forEach(function (image) {
    if (!image.complete) image.addEventListener("load", fitAll, { once: true });
  });
  setTimeout(fitAll, 300);
  setTimeout(fitAll, 1000);
})();
