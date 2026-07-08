(function () {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const navLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  function handleScroll() {
    header.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNav();
  }

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  function closeMobileNav() {
    navMobile.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      formSuccess.classList.add('show');
      contactForm.reset();
      setTimeout(function () {
        formSuccess.classList.remove('show');
      }, 5000);
    });
  }
})();
