// Builds the "On this page" rail from the page's h2s and scroll-spies it.
document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('tocList');
  if (!list) return;
  const heads = [...document.querySelectorAll('.content h2')];
  heads.forEach((h, i) => {
    if (!h.id) {
      h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '').slice(0, 48) || 'section-' + (i + 1);
    }
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
  });
  const links = [...list.querySelectorAll('a')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) =>
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '0px 0px -75% 0px' });
  heads.forEach((h) => spy.observe(h));
});
