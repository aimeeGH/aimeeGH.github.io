// Keep the footer copyright year current, rolling over at midnight Pacific Time.
(() => {
  const updateCopyrightYear = () => {
    const pacificYear = Number(
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric' }).format(new Date())
    );
    const year = Math.max(2026, pacificYear);
    document.querySelectorAll('.footer-left').forEach((el) => {
      el.textContent = el.textContent.replace(/©\s*\d{4}/, `© ${year}`);
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateCopyrightYear);
  } else {
    updateCopyrightYear();
  }
})();

(() => {
  // Equinox has its own always-dark design; leave it alone.
  if (location.pathname.includes('/equinox/')) return;

  const STORAGE_KEY = 'aimee-theme';

  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem(STORAGE_KEY, theme);

    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    button.dataset.mode = theme;
  };

  const saved = localStorage.getItem(STORAGE_KEY);
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(saved === 'dark' || saved === 'light' ? saved : preferred);

  const style = document.createElement('style');
  style.id = 'theme-toggle-styles';
  style.textContent = `
    :root[data-theme="dark"] {
      --bg: #151716;
      --paper: #151716;
      --card: #202320;
      --card-bg: #202320;
      --surface: #202320;
      --surface2: #292c29;
      --ink: #f3f1e9;
      --text: #f3f1e9;
      --muted: #b8bdb7;
      --text-muted: #b8bdb7;
      --dim: #aaa;
      --white: #f8f7f1;
      --sage: #9ab69b;
      --sage-light: #26382b;
      --sage-mid: #5f7864;
      --border: rgba(243,241,233,.14);
      --line: rgba(243,241,233,.14);
    }
    :root[data-theme="dark"] body {
      background: var(--bg) !important;
      color: var(--text) !important;
    }
    :root[data-theme="dark"] .container,
    :root[data-theme="dark"] main,
    :root[data-theme="dark"] .card,
    :root[data-theme="dark"] .now-card,
    :root[data-theme="dark"] .project-card,
    :root[data-theme="dark"] .writing-card,
    :root[data-theme="dark"] .estimator-card,
    :root[data-theme="dark"] .approach-item,
    :root[data-theme="dark"] .split-card,
    :root[data-theme="dark"] .joint,
    :root[data-theme="dark"] .toc {
      color: var(--text);
    }
    :root[data-theme="dark"] .card-bg,
    :root[data-theme="dark"] .now-card,
    :root[data-theme="dark"] .project-card,
    :root[data-theme="dark"] .writing-card,
    :root[data-theme="dark"] .estimator-card,
    :root[data-theme="dark"] .split-card,
    :root[data-theme="dark"] .joint,
    :root[data-theme="dark"] .toc,
    :root[data-theme="dark"] .tabs,
    :root[data-theme="dark"] .card {
      background-color: var(--card-bg) !important;
      border-color: var(--border) !important;
    }
    :root[data-theme="dark"] .writing-card,
    :root[data-theme="dark"] .project-card,
    :root[data-theme="dark"] .now-card,
    :root[data-theme="dark"] .estimator-card,
    :root[data-theme="dark"] .card,
    :root[data-theme="dark"] .tabs {
      box-shadow: none;
    }
    :root[data-theme="dark"] input,
    :root[data-theme="dark"] textarea,
    :root[data-theme="dark"] select,
    :root[data-theme="dark"] .money,
    :root[data-theme="dark"] .basis-btns {
      background: var(--card-bg) !important;
      color: var(--text) !important;
      border-color: var(--border) !important;
    }
    .theme-toggle {
      width: 38px;
      height: 38px;
      display: inline-grid;
      place-items: center;
      flex: 0 0 38px;
      border: 1px solid var(--border);
      border-radius: 50%;
      background: var(--card-bg);
      color: var(--text);
      cursor: pointer;
      transition: background .2s ease, color .2s ease, transform .2s ease, border-color .2s ease;
    }
    /* Accent background instead of white: sage on regular pages, holiday colors on the homepage */
    .theme-toggle { background: #dde8dd; color: #3d6b45; border-color: transparent; }
    :root[data-theme="dark"] .theme-toggle { background: #2f4a35; color: #b9d8ba; }
    :root.holiday-theme .theme-toggle { background: #ecdfbb; color: #1f6b45; }
    :root.holiday-theme[data-theme="dark"] .theme-toggle { background: rgba(232,194,100,0.14); color: #e8c264; border-color: rgba(232,194,100,0.35); }
    /* From Jan 2 (homepage) in dark mode: the regular sage toggle again */
    :root.holiday-theme.new-year:not(.new-years-day)[data-theme="dark"] .theme-toggle { background: #2f4a35; color: #b9d8ba; border-color: transparent; }
    .theme-toggle:hover { transform: translateY(-1px); border-color: var(--sage); }
    .theme-toggle:focus-visible { outline: 2px solid var(--sage); outline-offset: 3px; }
    .theme-toggle svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    /* Show the mode you'll switch to: moon in light mode, sun in dark mode */
    .theme-toggle .sun-icon { display: none; }
    :root[data-theme="dark"] .theme-toggle .moon-icon { display: none; }
    :root[data-theme="dark"] .theme-toggle .sun-icon { display: block; }
  `;
  document.head.appendChild(style);

  const addToggleButton = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.innerHTML = `
      <svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path>
      </svg>
      <svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"></path>
      </svg>`;

    button.addEventListener('click', () => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    const navLinks = document.querySelector('nav .nav-links');
    if (navLinks) {
      const item = document.createElement('li');
      item.className = 'theme-toggle-item';
      item.appendChild(button);
      navLinks.appendChild(item);
      if (!document.querySelector('#theme-toggle-layout')) {
        // Phones and narrow windows (≤560px): name on its own line, links + toggle spread evenly on one row below.
        const layout = document.createElement('style');
        layout.id = 'theme-toggle-layout';
        layout.textContent = `.nav-links { align-items:center; } .theme-toggle-item { display:flex; align-items:center; } @media (max-width:560px) { nav { flex-wrap:wrap; row-gap:0.75rem; } .nav-name { white-space:nowrap; } nav .nav-links { flex:1 0 100%; flex-wrap:nowrap; justify-content:space-between; gap:0.5rem; } }`;
        document.head.appendChild(layout);
      }
    } else {
      button.style.position = 'fixed';
      button.style.top = '16px';
      button.style.right = '16px';
      button.style.zIndex = '100';
      button.style.boxShadow = '0 4px 14px rgba(0,0,0,.12)';
      document.body.appendChild(button);
    }

    setTheme(document.documentElement.dataset.theme || preferred);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addToggleButton);
  } else {
    addToggleButton();
  }
})();
