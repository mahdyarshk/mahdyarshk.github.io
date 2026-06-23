const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealItems = document.querySelectorAll('.reveal, .focus-card, .skill-card, .project-card, .role-card, .org-card, .language-card, .strength-grid span');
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

const terminalOutput = document.querySelector('#terminal-output');
const terminalLines = [
  '$ init portfolio',
  '$ designing reliable systems',
  '$ connecting services, users, and devices',
  '$ shipping practical software'
];

if (terminalOutput) {
  if (prefersReducedMotion) {
    terminalOutput.innerHTML = terminalLines.map((line) => `<div class="terminal__line">${line}</div>`).join('');
  } else {
    let lineIndex = 0;
    let charIndex = 0;
    const renderedLines = [];

    const typeLine = () => {
      const current = terminalLines[lineIndex];
      const partial = current.slice(0, charIndex);
      terminalOutput.innerHTML = [
        ...renderedLines.map((line) => `<div class="terminal__line">${line}</div>`),
        `<div class="terminal__line">${partial}<span class="caret" aria-hidden="true"></span></div>`
      ].join('');

      if (charIndex < current.length) {
        charIndex += 1;
        window.setTimeout(typeLine, 34);
        return;
      }

      renderedLines.push(current);
      lineIndex += 1;
      charIndex = 0;

      if (lineIndex < terminalLines.length) {
        window.setTimeout(typeLine, 360);
      } else {
        terminalOutput.innerHTML = renderedLines.map((line) => `<div class="terminal__line">${line}</div>`).join('');
      }
    };

    typeLine();
  }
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

    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    parallaxItems.forEach((item, index) => {
      const strength = index === 0 ? 1 : -0.65;
      item.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
    });
  }, { passive: true });
}
