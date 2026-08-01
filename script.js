// Hamburger menu toggle
  const hamburger = document.getElementById('hamburger');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleNav(){
    const isOpen = hamburger.classList.toggle('open');
    navOverlay.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  }
  hamburger.addEventListener('click', toggleNav);
  navLinks.forEach(link => link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navOverlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }));

  // Scroll-triggered card reveal
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.15 });
  cards.forEach(card => observer.observe(card));

  // Contact form — opens the visitor's email client via mailto, pre-filled
  const CONTACT_EMAIL = 'youremail@example.com'; // <-- replace with your real email

  function handleSubmit(e){
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    const btn = form.querySelector('.submit-btn');
    const original = btn.textContent;
    btn.textContent = 'Opening your email app…';
    setTimeout(() => { btn.textContent = original; }, 3000);

    return false;
  }