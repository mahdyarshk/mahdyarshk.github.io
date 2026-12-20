const root = document.documentElement;
const language = root.lang === 'fa' ? 'fa' : 'en';
const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeLabel = document.querySelector<HTMLElement>('[data-theme-label]');
const themeNames = ['light', 'dark', 'system'] as const;
type Theme = (typeof themeNames)[number];
const themeText: Record<'en' | 'fa', Record<Theme, string>> = {
  en: { light: 'Light', dark: 'Dark', system: 'System' },
  fa: { light: 'روشن', dark: 'تیره', system: 'خودکار' },
};
const getSavedTheme = (): Theme => {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    return themeNames.includes(saved as Theme) ? (saved as Theme) : 'system';
  } catch {
    return 'system';
  }
};
let currentTheme = getSavedTheme();

function renderTheme(): void {
  if (currentTheme === 'system') root.removeAttribute('data-theme');
  else root.dataset.theme = currentTheme;
  if (themeLabel) themeLabel.textContent = themeText[language][currentTheme];
  if (themeButton) themeButton.setAttribute('aria-label', language === 'fa'
    ? `پوستهٔ فعلی: ${themeText.fa[currentTheme]}؛ برای تغییر کلیک کنید`
    : `Current theme: ${themeText.en[currentTheme]}; click to change`);
}
renderTheme();
themeButton?.addEventListener('click', () => {
  currentTheme = themeNames[(themeNames.indexOf(currentTheme) + 1) % themeNames.length];
  try { localStorage.setItem('portfolio-theme', currentTheme); } catch { /* The preference still applies for this visit. */ }
  renderTheme();
});

const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
if (menuButton && mobileMenu) {
  const closeMenu = (restoreFocus = false): void => {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.classList.remove('is-open');
    menuButton.setAttribute('aria-label', language === 'fa' ? 'بازکردن پیمایش' : 'Open navigation');
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    mobileMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open
      ? (language === 'fa' ? 'بستن پیمایش' : 'Close navigation')
      : (language === 'fa' ? 'بازکردن پیمایش' : 'Open navigation'));
    menuButton.classList.toggle('is-open', open);
    if (open) mobileMenu.querySelector<HTMLAnchorElement>('a')?.focus();
  });
  mobileMenu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.classList.remove('is-open');
      closeMenu(true);
    }
  });
  document.addEventListener('click', (event) => {
    if (menuButton.getAttribute('aria-expanded') === 'true'
      && !mobileMenu.contains(event.target as Node)
      && !menuButton.contains(event.target as Node)) {
      menuButton.classList.remove('is-open');
      closeMenu();
    }
  });
}

const output = document.querySelector<HTMLElement>('#terminal-output');
const form = document.querySelector<HTMLFormElement>('#terminal-form');
const input = document.querySelector<HTMLInputElement>('#terminal-input');
const liveStatus = document.querySelector<HTMLElement>('#terminal-status');

if (output && form && input) {
  const response: Record<string, string> = {
    help: 'Available commands: help, whoami, about, skills, experience, projects, contact, resume, clear, ls, pwd, cat, history.\nUse Tab to complete commands and Arrow Up/Down to browse history.',
    whoami: 'Mahdyar Shekari — Software Engineer | Backend & Platform. Based in Tehran, Iran.',
    about: 'I build dependable software across services, devices, and the systems between them. My background spans backend services, Android and AOSP, Linux-based systems, and hardware integration.',
    skills: 'Kotlin, Python, PHP, Java, JavaScript, TypeScript. Additional experience: Go, Rust, C++, C#, SQL, Linux, Android, AOSP, Docker, and build/release tooling.',
    experience: 'Software Engineer — Hamta Sharif (Oct 2025–present)\nAndroid Platform Engineer — Hamta Sharif (Apr 2024–Sep 2025)\nAndroid Software Engineer — Hamta Sharif (Apr 2023–Mar 2024)\nFreelance Software Engineer — Self-employed (Oct 2021–present)\nBPMS Developer — Vira Software (Oct 2020–Sep 2021)',
    projects: 'Public case studies are being prepared for release. No project details are published yet.',
    contact: 'Email: mahdyarshk@gmail.com\nGitHub: https://github.com/mahdyarshk\nLinkedIn: https://www.linkedin.com/in/mahdyarshk',
    resume: 'Résumé download is paused until public contact details are approved.',
    ls: 'about.md  experience.md  skills.md  projects/  resume.pdf [unavailable]',
    pwd: '/home/mahdyar/portfolio',
    'cat about.md': 'Software Engineer focused on backend systems, platform engineering, and practical software architecture.',
    'cat skills.md': 'Kotlin · Python · PHP · Java · JavaScript · TypeScript · Linux · Android · AOSP · Docker · SQL',
    'cat experience.md': 'Hamta Sharif (Apr 2023–present) · Self-employed (Oct 2021–present) · Vira Software (Oct 2020–Sep 2021)',
  };
  const commands = ['help', 'whoami', 'about', 'skills', 'experience', 'projects', 'contact', 'resume', 'clear', 'ls', 'pwd', 'cat', 'history'];
  const history: string[] = (() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem('portfolio-terminal-history') ?? '[]');
      return Array.isArray(saved) ? saved.filter((item): item is string => typeof item === 'string').slice(-60) : [];
    } catch { return []; }
  })();
  let historyIndex = history.length;
  let draft = '';

  const scrollOutput = (): void => { output.scrollTop = output.scrollHeight; };
  const append = (text: string, type: 'command' | 'result' | 'error'): void => {
    const line = document.createElement('p');
    line.className = `terminal-row terminal-${type}`;
    line.textContent = text;
    output.append(line);
    scrollOutput();
  };
  const result = (text: string, error = false): void => append(text, error ? 'error' : 'result');
  const saveHistory = (): void => {
    try { sessionStorage.setItem('portfolio-terminal-history', JSON.stringify(history.slice(-60))); } catch { /* In-memory history remains available. */ }
  };
  const run = (raw: string): void => {
    const command = raw.trim();
    if (!command) return;
    append(`mahdyar@portfolio ~ $ ${command}`, 'command');
    if (command === 'clear') { output.replaceChildren(); return; }
    if (command === 'history') {
      result(history.length ? history.map((line, index) => `${String(index + 1).padStart(2, ' ')}  ${line}`).join('\n') : 'No previous commands in this session.');
      return;
    }
    if (command === 'cat') { result('Usage: cat about.md | skills.md | experience.md'); return; }
    if (command.startsWith('cat ')) {
      const file = command.slice(4).trim();
      result(response[`cat ${file}`] ?? 'File not found. Try about.md, skills.md, or experience.md.', !response[`cat ${file}`]);
      return;
    }
    result(response[command] ?? 'Command not found. Type "help" to see available commands.', !response[command]);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    history.push(value);
    if (history.length > 60) history.splice(0, history.length - 60);
    saveHistory();
    run(value);
    historyIndex = history.length;
    draft = '';
    input.value = '';
    if (liveStatus) liveStatus.textContent = `Command completed: ${value}`;
    input.focus();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      if (!history.length) return;
      event.preventDefault();
      if (historyIndex === history.length) draft = input.value;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (event.key === 'ArrowDown') {
      if (historyIndex === history.length) return;
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = historyIndex === history.length ? draft : history[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const query = input.value.trim().toLowerCase();
      const choices = query.startsWith('cat ')
        ? ['cat about.md', 'cat skills.md', 'cat experience.md']
        : commands;
      const matches = choices.filter((choice) => choice.startsWith(query));
      if (matches.length === 1) input.value = matches[0];
      else if (matches.length > 1) result(matches.join('  '));
    }
  });
  if (history.length) result(`${history.length} previous command${history.length === 1 ? '' : 's'} restored from this session. Type "history" to review.`);
}
