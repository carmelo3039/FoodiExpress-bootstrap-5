// Bootstrap Tooltip initialization
const tooltipTriggerList = document.querySelectorAll(
  '[data-bs-toggle="tooltip"]'
);
const tooltipList = [...tooltipTriggerList].map(
  (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
);

// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Active nav link on scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Also check for home link
    if (window.scrollY < 100) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#') {
          link.classList.add('active');
        }
      });
    }
  });
});

// Newsletter Form Handler
document.addEventListener('DOMContentLoaded', function () {
  const newsletterForm = document.querySelector('.footer-newsletter');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('.newsletter-input');
      const email = emailInput.value.trim();

      if (email) {
        // Aqui você pode adicionar a lógica para enviar o email
        // Por exemplo, uma chamada AJAX para o backend
        alert('Obrigado por se inscrever! Você receberá nossas ofertas em breve.');
        emailInput.value = '';
      }
    });
  }
});
