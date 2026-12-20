(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeLabel = document.querySelector('.theme-label');
  const themeNames = ['light', 'dark', 'system'];
  const themeText = { en: { light: 'Light', dark: 'Dark', system: 'System' }, fa: { light: 'روشن', dark: 'تیره', system: 'خودکار' } };
  const locale = root.lang === 'fa' ? 'fa' : 'en';
  const savedTheme = (() => { try { return localStorage.getItem('portfolio-theme'); } catch { return null; } })();
  let theme = themeNames.includes(savedTheme) ? savedTheme : 'system';

  function applyTheme() {
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.dataset.theme = theme;
    if (themeLabel) themeLabel.textContent = themeText[locale][theme];
    if (themeButton) themeButton.setAttribute('aria-label', locale === 'fa' ? `پوستهٔ فعلی: ${themeText.fa[theme]}؛ برای تغییر کلیک کنید` : `Current theme: ${theme}; click to change`);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#10151b' : '#f6f7f8';
  }
  applyTheme();
  themeButton?.addEventListener('click', () => {
    theme = themeNames[(themeNames.indexOf(theme) + 1) % themeNames.length];
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works for this page session. */ }
    applyTheme();
  });

  const output = document.querySelector('#terminal-output');
  const form = document.querySelector('#terminal-form');
  const input = document.querySelector('#terminal-input');
  if (!output || !form || !input) return;
  const copy = {
    help: 'Available commands: help, whoami, about, skills, experience, projects, contact, resume, clear, ls, pwd, cat, history.\nUse Tab to complete commands and Arrow Up/Down to browse history.',
    whoami: 'Mahdyar Shekari — Software Engineer | Backend & Platform. Based in Tehran, Iran.',
    about: 'I build reliable software systems through thoughtful architecture, practical engineering, and end-to-end technical ownership. My background spans backend services, Android and AOSP, Linux-based systems, and hardware integration.',
    skills: 'Languages: Python, Go, Kotlin, Java, PHP, C++, TypeScript, JavaScript, SQL. Backend and data: FastAPI, Django, Flask, Node.js, REST APIs, PostgreSQL, MySQL, SQLite, Redis. Platform: Android, AOSP, Gradle, Bazel, Linux. Delivery: Git, Docker, NGINX, GitHub Actions.',
    experience: 'Software Engineer — Hamta Sharif (Apr 2023–present)\nFreelance Software Engineer — Ponisha (Oct 2021–present)\nBusiness Process Management Developer — VIRA Software CO. (Oct 2020–Sep 2021)',
    projects: 'Public project case studies are being prepared for release. No project details are published yet.',
    contact: 'Email: mahdyarshk@gmail.com\nGitHub: https://github.com/mahdyarshk\nLinkedIn: https://www.linkedin.com/in/mahdyarshk',
    resume: 'Download the approved English résumé: /assets/Mahdyar_Shekari_Resume.pdf',
    ls: 'about.md  experience.md  skills.md  projects/  resume.pdf',
    pwd: '/home/mahdyar/portfolio',
    'cat about.md': 'Software Engineer focused on backend systems, platform engineering, and software architecture.',
    'cat skills.md': 'Python · Go · Kotlin · Java · PHP · C++ · TypeScript · JavaScript · SQL · Android · AOSP · Linux · PostgreSQL · MySQL · Docker',
    'cat experience.md': 'Hamta Sharif (Apr 2023–present) · Ponisha (Oct 2021–present) · VIRA Software CO. (Oct 2020–Sep 2021)',
    'cat resume.pdf': 'This file is a PDF. Use the résumé link on the website to download it.',
    error: 'Command not found. Type "help" to see available commands.'
  };
  const allowed = ['help', 'whoami', 'about', 'skills', 'experience', 'projects', 'contact', 'resume', 'clear', 'ls', 'pwd', 'cat', 'history'];
  const commandHistory = (() => { try { const value = JSON.parse(sessionStorage.getItem('portfolio-terminal-history') || '[]'); return Array.isArray(value) ? value.filter(item => typeof item === 'string').slice(-60) : []; } catch { return []; } })();
  let historyIndex = commandHistory.length;
  let draft = '';

  function scrollOutput() { output.scrollTop = output.scrollHeight; }
  function addLine(text, kind) {
    const row = document.createElement('p');
    row.className = `terminal-row ${kind}`;
    row.textContent = text;
    output.append(row);
    scrollOutput();
  }
  function addResult(text) { addLine(text, text === copy.error ? 'terminal-error' : 'terminal-result'); }
  function saveHistory() { try { sessionStorage.setItem('portfolio-terminal-history', JSON.stringify(commandHistory.slice(-60))); } catch { /* History remains available in memory. */ } }
  function run(raw) {
    const command = raw.trim();
    if (!command) return;
    addLine(`mahdyar@portfolio ~ $ ${command}`, 'terminal-command');
    if (command === 'clear') {
      output.replaceChildren();
      return;
    }
    if (command === 'history') {
      addResult(commandHistory.length ? commandHistory.map((item, index) => `${String(index + 1).padStart(2, ' ')}  ${item}`).join('\n') : 'No previous commands in this session.');
      return;
    }
    if (command === 'cat') { addResult('Usage: cat about.md | skills.md | experience.md | resume.pdf'); return; }
    if (command.startsWith('cat ')) {
      const file = command.slice(4).trim();
      addResult(Object.hasOwn(copy, `cat ${file}`) ? copy[`cat ${file}`] : 'File not found. Try about.md, skills.md, experience.md, or resume.pdf.');
      return;
    }
    addResult(allowed.includes(command) ? copy[command] : copy.error);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value;
    if (value.trim()) {
      commandHistory.push(value.trim());
      if (commandHistory.length > 60) commandHistory.splice(0, commandHistory.length - 60);
      saveHistory();
      run(value);
    }
    historyIndex = commandHistory.length;
    draft = '';
    input.value = '';
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp') {
      if (!commandHistory.length) return;
      event.preventDefault();
      if (historyIndex === commandHistory.length) draft = input.value;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = commandHistory[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (event.key === 'ArrowDown') {
      if (historyIndex === commandHistory.length) return;
      event.preventDefault();
      historyIndex = Math.min(commandHistory.length, historyIndex + 1);
      input.value = historyIndex === commandHistory.length ? draft : commandHistory[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const query = input.value.trim().toLowerCase();
      const options = query.startsWith('cat ') ? ['cat about.md', 'cat skills.md', 'cat experience.md', 'cat resume.pdf'] : allowed;
      const matches = options.filter(item => item.startsWith(query));
      if (matches.length === 1) input.value = matches[0];
      else if (matches.length > 1) { addResult(matches.join('  ')); }
    }
  });
  if (commandHistory.length) addResult(`${commandHistory.length} previous command${commandHistory.length === 1 ? '' : 's'} restored from this session. Type "history" to review.`);
})();
