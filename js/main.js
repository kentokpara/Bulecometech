/* BlueCometTech - Main JavaScript */

(function () {
  'use strict';

  // ----- Sticky header shadow on scroll -----
  const header = document.getElementById('site-header');
  function onScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Mobile hamburger menu -----
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('main-nav');

  if (hamburger && mainNav) {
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
  }

  // ----- Update footer year -----
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Contact form handling -----
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-success');
  const defaultRecipient = 'hello@bulecometech.com';

  if (form && statusEl) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', '');

      var nameInput = form.elements.namedItem('name');
      var emailInput = form.elements.namedItem('email');
      var serviceInput = form.elements.namedItem('service');
      var messageInput = form.elements.namedItem('message');
      var recipient = form.getAttribute('data-recipient') || defaultRecipient;
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput || !emailInput || !messageInput) {
        setStatus('The form is missing required fields. Please email ' + recipient + ' directly.', 'error');
        return;
      }

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var message = messageInput.value.trim();

      if (!name) {
        setStatus('Please enter your full name.', 'error');
        nameInput.focus();
        return;
      }
      if (!email || !emailRe.test(email)) {
        setStatus('Please enter a valid email address.', 'error');
        emailInput.focus();
        return;
      }
      if (!message) {
        setStatus('Please enter a message.', 'error');
        messageInput.focus();
        return;
      }

      var submitBtn = form.querySelector('[type="submit"]');
      var service = getSelectedService(serviceInput);
      var subject = 'Website enquiry from ' + name;
      var body = [
        'Name: ' + name,
        'Email: ' + email,
        'Service: ' + service,
        '',
        'Message:',
        message
      ].join('\n');

      submitBtn.disabled = true;
      submitBtn.textContent = 'Opening email...';

      try {
        window.location.href = buildMailtoUrl(recipient, subject, body);
        setStatus('Your email draft is ready. Please send it from your mail app to complete your enquiry.', 'success');
      } catch (error) {
        setStatus('We could not open your mail app. Please email ' + recipient + ' directly.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }

  function setStatus(message, tone) {
    if (!statusEl) {
      return;
    }

    statusEl.classList.remove('is-error', 'is-success');
    if (tone === 'error' || tone === 'success') {
      statusEl.classList.add(tone === 'error' ? 'is-error' : 'is-success');
    }
    statusEl.textContent = message;
  }

  function getSelectedService(serviceInput) {
    if (!serviceInput || !serviceInput.value) {
      return 'Not specified';
    }

    return serviceInput.options[serviceInput.selectedIndex].text;
  }

  function buildMailtoUrl(recipient, subject, body) {
    return 'mailto:' + recipient
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);
  }

  // ----- Smooth active nav link highlighting -----
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  if ('IntersectionObserver' in window) {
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

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
}());
