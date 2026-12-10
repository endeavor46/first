/**
 * UI polish — scroll header, reveal on view
 */
(function (global) {
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      if (window.scrollY > 12) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.style.opacity = "1";
        n.style.transform = "none";
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    nodes.forEach(function (n) {
      n.style.opacity = "0";
      n.style.transform = "translateY(16px)";
      n.style.transition = "opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)";
      io.observe(n);
    });
    // CSS class trigger
    var style = document.createElement("style");
    style.textContent =
      ".reveal.is-visible{opacity:1!important;transform:none!important}";
    document.head.appendChild(style);
  }

  function init() {
    initHeaderScroll();
    // slight delay so dynamic HTML is in DOM
    requestAnimationFrame(function () {
      setTimeout(initReveal, 30);
    });
  }

  global.HonarmandUI = { init: init };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    // pages that call init() manually after render are fine
  }
})(window);
