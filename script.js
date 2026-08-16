// ===== Day-of-week accent color =====
// Yeşil / Siyah / Lacivert / Turkuaz / Bordo / Kahverengi / Mor — cycling through
// the week (Monday → Sunday). Only the accent ("pass") color changes; the base
// dark test-report palette stays the same every day.
const DAY_THEMES = {
  1: { pass: '#4ADE95', dim: '#1F4A38' }, // Pazartesi — Yeşil
  2: { pass: '#E7E9EC', dim: '#33383E' }, // Salı — Siyah (monochrome/silver on dark bg)
  3: { pass: '#6C8CFF', dim: '#1E2A57' }, // Çarşamba — Lacivert
  4: { pass: '#2DD4BF', dim: '#113A38' }, // Perşembe — Turkuaz
  5: { pass: '#E5637A', dim: '#4A1620' }, // Cuma — Bordo
  6: { pass: '#C9A26D', dim: '#3A2A18' }, // Cumartesi — Kahverengi
  0: { pass: '#B18AFF', dim: '#322254' }, // Pazar — Mor
};

(function applyDayTheme() {
  const theme = DAY_THEMES[new Date().getDay()];
  const root = document.documentElement.style;
  root.setProperty('--pass', theme.pass);
  root.setProperty('--pass-dim', theme.dim);
})();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const dock = document.getElementById('dock');

navToggle.addEventListener('click', () => {
  const open = dock.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});

dock.querySelectorAll('.dock-link').forEach(link => {
  link.addEventListener('click', () => {
    dock.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Active section highlight =====
const links = document.querySelectorAll('.dock-link');
const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href')));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(s => { if (s) sectionObserver.observe(s); });

// ===== i18n =====
let currentLang = 'tr';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let terminalPlayed = false;

function formatDuration(startStr, endStr, lang) {
  const months = MONTHS[lang] || MONTHS.en;
  const present = PRESENT_WORD[lang] || PRESENT_WORD.en;

  function fmt(str) {
    const [y, m] = str.split('-').map(Number);
    return `${months[m - 1]} ${y}`;
  }

  const start = fmt(startStr);
  const end = endStr === 'present' ? present : fmt(endStr);
  return `${start} — ${end}`;
}

function applyTranslations(lang) {
  const dict = translations[lang] || translations.tr;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('.case-duration[data-start]').forEach(el => {
    const start = el.getAttribute('data-start');
    const end = el.getAttribute('data-end');
    el.textContent = formatDuration(start, end, lang);
  });

  document.documentElement.lang = lang === 'pt-BR' ? 'pt-BR' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

function renderTerminalStatic(lang) {
  const texts = TERMINAL_TEXT[lang] || TERMINAL_TEXT.en;
  const body = document.getElementById('terminalBody');
  body.innerHTML = TERMINAL_TYPES.map((type, i) =>
    `<span class="ln ${type}">${texts[i]}</span>`
  ).join('');
}

function typeTerminal(lang) {
  const texts = TERMINAL_TEXT[lang] || TERMINAL_TEXT.en;
  const body = document.getElementById('terminalBody');
  body.innerHTML = '';
  let li = 0;

  function typeNext() {
    if (li >= texts.length) {
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      body.appendChild(cursor);
      return;
    }
    const type = TERMINAL_TYPES[li];
    const text = texts[li];
    const span = document.createElement('span');
    span.className = 'ln ' + type;
    body.appendChild(span);

    let ci = 0;
    const speed = type === 'prompt' ? 34 : 14;

    function typeChar() {
      if (ci < text.length) {
        span.textContent += text[ci];
        ci++;
        setTimeout(typeChar, speed);
      } else {
        li++;
        setTimeout(typeNext, type === 'prompt' ? 200 : 380);
      }
    }
    typeChar();
  }
  typeNext();
}

function setLanguage(lang) {
  currentLang = lang;
  applyTranslations(lang);
  if (terminalPlayed || reduceMotion) {
    renderTerminalStatic(lang);
  }
  // if terminal hasn't played yet, the pending intersection-triggered
  // typing animation will pick up `currentLang` when it fires.
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.getAttribute('data-lang'));
  });
});

// initial paint (covers duration formatting even before terminal plays)
applyTranslations(currentLang);

// ===== Terminal typing animation (plays once, in whichever language is active) =====
if (reduceMotion) {
  renderTerminalStatic(currentLang);
  terminalPlayed = true;
} else if ('IntersectionObserver' in window) {
  let started = false;
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        terminalPlayed = true;
        typeTerminal(currentLang);
      }
    });
  }, { threshold: 0.3 });
  heroObserver.observe(document.getElementById('terminal'));
} else {
  typeTerminal(currentLang);
  terminalPlayed = true;
}
