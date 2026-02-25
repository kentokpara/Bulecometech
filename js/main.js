/* Bulecometech – Main JavaScript */

(function () {
  'use strict';

  // ----- Sticky header shadow on scroll -----
  const header = document.getElementById('site-header');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ----- Mobile hamburger menu -----
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');

  hamburger.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ----- Update footer year -----
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Contact form handling -----
  const form        = document.getElementById('contact-form');
  const successMsg  = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successMsg.textContent = '';

      var name    = form.name.value.trim();
      var email   = form.email.value.trim();
      var message = form.message.value.trim();
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name) {
        showError('Please enter your full name.');
        form.name.focus();
        return;
      }
      if (!email || !emailRe.test(email)) {
        showError('Please enter a valid email address.');
        form.email.focus();
        return;
      }
      if (!message) {
        showError('Please enter a message.');
        form.message.focus();
        return;
      }

      // Simulate submission
      var submitBtn = form.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(function () {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        successMsg.textContent = '✓ Thank you! We will be in touch within one business day.';
      }, 1200);
    });
  }

  function showError(msg) {
    successMsg.style.color = '#dc2626';
    successMsg.textContent = msg;
  }

  // ----- Smooth active nav link highlighting -----
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          link.style.color = link.getAttribute('href') === id
            ? 'var(--color-primary)'
            : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(function (sec) { observer.observe(sec); });

}());
