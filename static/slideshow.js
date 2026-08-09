(function () {
  "use strict";

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".slide-dot"));
  var track = document.getElementById("slide-track");
  var prevBtn = document.getElementById("slide-prev");
  var nextBtn = document.getElementById("slide-next");
  var current = 0;
  if (!slides.length) return;

  function render() {
    if (track) track.style.transform = "translateX(-" + (current * 100) + "%)";
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    dots.forEach(function (dot, index) {
      dot.classList.toggle("active", index === current);
    });
    document.querySelectorAll(".nav .links [data-goto-slide]").forEach(function (link) {
      var active = parseInt(link.getAttribute("data-goto-slide"), 10) === current;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function goTo(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    render();
  }
  window.gotoSlide = goTo;

  if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { goTo(current + 1); });

  document.querySelectorAll("[data-goto-slide]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      goTo(parseInt(link.getAttribute("data-goto-slide"), 10));
    });
  });

  document.addEventListener("keydown", function (event) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(current - 1);
    }
  });

  render();
})();
