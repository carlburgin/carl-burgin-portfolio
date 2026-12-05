/* Main Application Entry — Data Loader, Hash Router, Theme Toggle & Navigation */

import { initLightbox } from './lightbox.js';
import { renderHome, escapeHtml } from './render-home.js';
import { renderWorkArchive, renderProjectDetail } from './render-work.js';
import { renderMusic } from './render-music.js';
import { renderAbout } from './render-about.js';
import { renderContact } from './render-contact.js';

const appEl = document.getElementById('app');
const navEl = document.getElementById('main-nav');
const mobileBtn = document.getElementById('mobile-menu-btn');
const themeBtn = document.getElementById('theme-toggle');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');
const footerLinksEl = document.getElementById('footer-links');
const footerYearEl = document.getElementById('footer-year');

let store = null;

/* Theme Handling — Defaults cleanly to Gallery White (Light) */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  iconMoon.style.display = isDark ? 'none' : 'block';
  iconSun.style.display = isDark ? 'block' : 'none';
  themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

function initTheme() {
  const saved = localStorage.getItem('cmb-theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('cmb-theme', next);
    applyTheme(next);
  });
}

/* Mobile Menu */
function initMobileMenu() {
  mobileBtn.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });

  navEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navEl.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Parse Hash Route: #/work?category=light-motion or #/work/honey-badger */
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((val, key) => {
      params[key] = val;
    });
  }
  return { segments, params };
}

function setActiveNav(routeKey) {
  navEl.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === routeKey);
  });
}

function route() {
  if (!store) return;
  const { segments, params } = parseHash();
  const root = segments[0] || '';

  if (root === '' || root === 'home') {
    setActiveNav('home');
    document.title = 'Carl Madison Burgin — Maker / Musician / Artist / Creative Technologist';
    renderHome(appEl, store);
  } else if (root === 'work') {
    setActiveNav('work');
    if (segments[1]) {
      const slug = decodeURIComponent(segments[1]);
      const proj = store.projectsData.projects.find((p) => p.slug === slug);
      document.title = proj ? `${proj.title} — Carl Madison Burgin` : 'Project — Carl Madison Burgin';
      renderProjectDetail(appEl, store, slug);
    } else {
      document.title = 'Work Archive — Carl Madison Burgin';
      renderWorkArchive(appEl, store, params);
    }
  } else if (root === 'music') {
    setActiveNav('music');
    document.title = 'Music & Audio — Carl Madison Burgin';
    renderMusic(appEl, store);
  } else if (root === 'about') {
    setActiveNav('about');
    document.title = 'About & CV — Carl Madison Burgin';
    renderAbout(appEl, store);
  } else if (root === 'contact') {
    setActiveNav('contact');
    document.title = 'Contact — Carl Madison Burgin';
    renderContact(appEl, store);
  } else {
    setActiveNav('home');
    renderHome(appEl, store);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderFooter(profile) {
  footerYearEl.textContent = String(new Date().getFullYear());
  footerLinksEl.innerHTML = [
    `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`,
    ...profile.links.map(
      (l) =>
        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
    ),
  ].join('');
}

async function boot() {
  initTheme();
  initMobileMenu();
  initLightbox();

  try {
    const [profileRes, projectsRes, musicRes] = await Promise.all([
      fetch('data/profile.json'),
      fetch('data/projects.json'),
      fetch('data/music.json'),
    ]);

    if (!profileRes.ok || !projectsRes.ok || !musicRes.ok) {
      throw new Error('Could not load portfolio data JSON files.');
    }

    store = {
      profile: await profileRes.json(),
      projectsData: await projectsRes.json(),
      musicData: await musicRes.json(),
    };

    renderFooter(store.profile);
    window.addEventListener('hashchange', route);
    route();
  } catch (err) {
    appEl.innerHTML = `
      <div style="padding:3rem 0;">
        <h2 style="color:var(--text-primary);">Local Preview Notice</h2>
        <p>Please open this portfolio using the local preview server (<code>python3 scripts/serve.py</code>) so the browser can load the JSON data files.</p>
        <p style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

boot();
