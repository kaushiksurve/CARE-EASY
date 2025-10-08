document.addEventListener('DOMContentLoaded', function () {
  // Apply custom logo path if provided
  var logoPath = window.CAREEASY_LOGO_PATH = 'logo.jpg';
  var logoImgs = document.querySelectorAll('img.logo');
  logoImgs.forEach(function (img) {
    if (img && img.getAttribute('src') !== logoPath) {
      img.setAttribute('src', logoPath);
    }
  });

  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('show');
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Smooth scroll for anchor links
  var links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (primaryNav && primaryNav.classList.contains('show')) {
          primaryNav.classList.remove('show');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Fake form handler for waitlist
  var form = document.querySelector('.cta-form');
  if (form) {
    form.addEventListener('submit', function () {
      var email = document.getElementById('email');
      if (email && email.value) {
        alert('Thanks! We\'ll notify you at ' + email.value + ' when CareEasy launches.');
        email.value = '';
      }
    });
  }

  // Segment buttons navigation
  var segButtons = document.querySelectorAll('.seg-btn[data-target]');
  segButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-target');
      if (target) window.location.href = target;
    });
  });
});

