// Mobile navigation
const menuButton = document.querySelector('#menu-icon');
const navbar = document.querySelector('#navbar');
const navLinks = document.querySelectorAll('.navbar a');

function closeMenu() {
  if (!menuButton || !navbar) return;
  navbar.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  const icon = menuButton.querySelector('i');
  if (icon) icon.className = 'bx bx-menu';
}

if (menuButton && navbar) {
  menuButton.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('active');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    const icon = menuButton.querySelector('i');
    if (icon) icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
  });
}

navLinks.forEach(link => link.addEventListener('click', closeMenu));

// Sticky header and active navigation
const header = document.querySelector('.header');
const sections = document.querySelectorAll('main section[id]');

function updateScrollState() {
  const scrollY = window.scrollY;

  if (header) header.classList.toggle('sticky', scrollY > 40);

  let currentId = 'home';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 150) currentId = section.id;
  });

  navLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', active);
  });
}

window.addEventListener('scroll', updateScrollState, { passive: true });
window.addEventListener('resize', updateScrollState);
updateScrollState();

// Reveal elements as they enter the viewport
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

// Footer clock (uses the visitor's local time)
function updateClock() {
  const clock = document.querySelector('#digital-clock');
  if (!clock) return;

  clock.textContent = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(new Date());
}

updateClock();
window.setInterval(updateClock, 1000);

// Current copyright year
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Contact form: open the visitor's email application with the form content.
// For direct online submissions, connect a form backend/service.
const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const mobile = String(formData.get('mobile') || '').trim();
    const subject = String(formData.get('subject') || 'Portfolio enquiry').trim();
    const message = String(formData.get('message') || '').trim();

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Mobile: ${mobile || 'Not provided'}`,
      '',
      'Message:',
      message
    ].join('\n');

    const mailto = `mailto:jayaaravindhan13@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formNote) {
      formNote.textContent = 'Your email app should open with the message. Please review and send it there.';
    }

    window.location.href = mailto;
  });
}
