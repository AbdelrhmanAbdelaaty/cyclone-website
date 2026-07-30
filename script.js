(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuButton.classList.toggle('open', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const group = item.parentElement;
      group.querySelectorAll('.faq-item').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const otherButton = other.querySelector('.faq-question');
          if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(item.classList.contains('open')));
    });
  });

  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = form.querySelector('.form-note');
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = 'Dispatching…';
      setTimeout(() => {
        note.textContent = 'Inquiry queued successfully. Our engineering team will respond shortly.';
        button.disabled = false;
        button.textContent = 'Dispatch Inquiry';
        form.reset();
      }, 650);
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let done = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || done) return;
      done = true;
      const duration = 900;
      const start = performance.now();
      const decimals = String(target).includes('.') ? 2 : 0;
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: .5 });
    observer.observe(el);
  });

  const bars = document.querySelectorAll('.bar');
  if (bars.length) {
    setInterval(() => {
      bars.forEach((bar, i) => {
        const base = [48, 72, 92, 66, 52][i] || 60;
        const delta = Math.round(Math.random() * 22 - 11);
        bar.style.height = `${Math.max(28, Math.min(100, base + delta))}%`;
      });
    }, 1800);
  }

  const navItems = [...document.querySelectorAll('[data-nav]')];
  const topSections = [...document.querySelectorAll('[data-nav-section]')];
  const updateActiveNav = () => {
    const marker = window.scrollY + Math.min(window.innerHeight * .32, 260);
    let current = topSections[0]?.dataset.navSection || 'product';
    topSections.forEach(section => {
      if (section.offsetTop <= marker) current = section.dataset.navSection;
    });
    navItems.forEach(link => link.classList.toggle('active', link.dataset.nav === current));
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav);
  updateActiveNav();
})();
