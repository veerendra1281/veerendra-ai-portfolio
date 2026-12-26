const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Ensure the navigation contact link always reaches the contact section.
document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const section = document.getElementById('contact');
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#contact');
    if (links && toggle) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
});
