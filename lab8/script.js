// Lab 8, variant 12 — Pet Care (Shmihel M.O., IO-44)
(function () {
  'use strict';

  // Services carousel arrows
  var track = document.getElementById('track');
  var buttons = document.querySelectorAll('.services .carousel__arrow');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dir = btn.classList.contains('carousel__arrow--next') ? 1 : -1;
      var card = track.querySelector('.service');
      var step = card.getBoundingClientRect().width + 28;
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    });
  });

  // Close mobile menu after clicking a link
  var toggle = document.getElementById('nav-toggle');
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { toggle.checked = false; });
  });
})();
