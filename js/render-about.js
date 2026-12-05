/* About & CV View (Page 1 Adaptation + Privacy-Safe Print/Save-as-PDF CV) */

import { escapeHtml } from './render-home.js';

export function renderAbout(container, { profile }) {
  const skillsHtml = profile.skills
    .map(
      (col) => `
      <div class="skill-col" data-accent="${escapeHtml(col.accent)}">
        <h3 class="skill-col-title">${escapeHtml(col.category)}</h3>
        <ul class="skill-list">
          ${col.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  const expHtml = profile.experience
    .map(
      (row) => `
      <div class="cv-row">
        <div>
          <span class="cv-org">${escapeHtml(row.organization)}</span>
          <span class="cv-descriptor">${escapeHtml(row.descriptor)}</span>
        </div>
        <div class="cv-period">${escapeHtml(row.period)}</div>
        <div class="cv-roles">
          ${row.roles.map((r) => escapeHtml(r)).join('<span class="dot">&middot;</span>')}
        </div>
      </div>
    `
    )
    .join('');

  const eduHtml = profile.education
    .map(
      (row) => `
      <div class="cv-row">
        <div class="cv-org">${escapeHtml(row.institution)}</div>
        <div class="cv-period">${escapeHtml(row.period)}</div>
        <div class="cv-roles">
          ${escapeHtml(row.degree)}${row.note ? ` <span style="color:var(--text-muted)">— ${escapeHtml(row.note)}</span>` : ''}
        </div>
      </div>
    `
    )
    .join('');

  const resumeDownloadBtn = profile.resumePdfPath
    ? `<a href="${escapeHtml(profile.resumePdfPath)}" download class="btn btn-subtle">Download PDF</a>`
    : '';

  container.innerHTML = `
    <div class="view-enter">
      <!-- Visible only when printing / saving CV as PDF -->
      <div class="print-contact-strip">
        <span>${escapeHtml(profile.location)}</span>
        <span>${escapeHtml(profile.email)}</span>
        <span>difficultmedia.com &middot; linkedin.com/in/carl-burgin</span>
      </div>

      <div class="cv-toolbar no-print">
        <span class="section-meta">${escapeHtml(profile.location)} &middot; ${escapeHtml(profile.email)}</span>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-accent" id="print-cv-btn">Print / Save CV as PDF</button>
          ${resumeDownloadBtn}
        </div>
      </div>

      <div class="about-top-grid">
        <section>
          <div class="section-header">
            <h1 class="section-title">Bio</h1>
          </div>
          <div class="bio-copy">
            ${profile.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          </div>
        </section>

        <section>
          <div class="section-header">
            <h2 class="section-title">Skills</h2>
            <span class="section-meta">audio / visual / physical / software</span>
          </div>
          <div class="skills-matrix">${skillsHtml}</div>
        </section>
      </div>

      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Work Experience</h2>
          <span class="section-meta">2005 – 2026</span>
        </div>
        <div class="cv-table">${expHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Education</h2>
          <span class="section-meta">music technology &amp; fine arts</span>
        </div>
        <div class="cv-table">${eduHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">References</h2>
          <span class="section-meta">upon request</span>
        </div>
        <div class="references-note">
          ${escapeHtml(profile.referencesNote)}
          <a href="#/contact" class="no-print" style="color:var(--accent-primary); font-weight:600; margin-left:0.35rem;">Request via Contact &rarr;</a>
        </div>
      </section>
    </div>
  `;

  const printBtn = container.querySelector('#print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
