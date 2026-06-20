/* ==========================================================================
   EVELLYN LILIAN — MEUS 15 ANOS
   Gold particles & subtle micro-interactions
   ========================================================================== */

(function () {
  'use strict';

  var particlesContainer = document.getElementById('particles');

  // Respect prefers-reduced-motion
  var motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Gold Particles ----------
  function createParticle() {
    var p = document.createElement('div');
    p.classList.add('particle');

    p.style.left = Math.random() * 100 + '%';

    var size = 2 + Math.random() * 3;
    p.style.width = size + 'px';
    p.style.height = size + 'px';

    var duration = 10 + Math.random() * 12;
    p.style.animationDuration = duration + 's';
    p.style.animationDelay = Math.random() * 5 + 's';

    particlesContainer.appendChild(p);

    setTimeout(function () {
      if (p.parentNode) p.parentNode.removeChild(p);
    }, (duration + 5) * 1000);
  }

  if (motionOk && particlesContainer) {
    // Initial batch
    for (var i = 0; i < 12; i++) {
      createParticle();
    }

    // Keep spawning
    setInterval(function () {
      if (particlesContainer.childElementCount < 20) {
        createParticle();
      }
    }, 1400);
  }

  // ---------- Subtle parallax on photo ----------
  if (motionOk) {
    var photoImg = document.querySelector('.page__photo-img');
    if (photoImg) {
      window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;
        var speed = 0.15;
        photoImg.style.transform = 'translateY(' + (scrollY * speed) + 'px) scale(1)';
      }, { passive: true });
    }
  }
})();
