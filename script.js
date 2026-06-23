const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealItems = document.querySelectorAll('.reveal, .focus-card, .skill-card, .role-card');
if (prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));
}

const typedLine = document.querySelector('#typed-line');
if (typedLine && !prefersReducedMotion) {
  const phrases = [
    'Building practical, reliable software systems.',
    'Designing backend services that stay maintainable.',
    'Connecting services, users, and devices.'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const phrase = phrases[phraseIndex];
    typedLine.textContent = phrase.slice(0, charIndex);

    if (!deleting && charIndex < phrase.length) {
      charIndex += 1;
      window.setTimeout(type, 42);
      return;
    }

    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      window.setTimeout(type, 1600);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(type, 22);
      return;
    }

    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    window.setTimeout(type, 280);
  };

  type();
}

const pixelField = document.querySelector('.pixel-field');
if (pixelField && !prefersReducedMotion) {
  for (let i = 0; i < 34; i += 1) {
    const pixel = document.createElement('span');
    pixel.className = 'pixel';
    pixel.style.left = `${Math.random() * 100}%`;
    pixel.style.top = `${Math.random() * 100}%`;
    pixel.style.setProperty('--duration', `${9 + Math.random() * 12}s`);
    pixel.style.animationDelay = `${Math.random() * -14}s`;
    if (Math.random() > 0.72) pixel.style.background = '#f97316';
    pixelField.appendChild(pixel);
  }
}

const glow = document.querySelector('.cursor-glow');
const parallaxItems = document.querySelectorAll('[data-parallax]');
if (!prefersReducedMotion) {
  window.addEventListener('pointermove', (event) => {
    if (glow) {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }

    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    parallaxItems.forEach((item, index) => {
      const strength = index === 0 ? 1 : -0.7;
      item.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
    });
  }, { passive: true });
}