document.addEventListener('DOMContentLoaded', () => {
  // Show deployment time
  const el = document.getElementById('deploy-time');
  if (el) el.textContent = new Date().toLocaleString();

  // Animate cards on scroll
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.style.opacity = '1';
    });
  });
  cards.forEach(c => { c.style.opacity = '0'; c.style.transition = 'opacity 0.5s'; observer.observe(c); });
});
