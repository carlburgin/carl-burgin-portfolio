/* Contact & Links View (Privacy-Safe Public Profile) */

import { escapeHtml } from './render-home.js';

export function renderContact(container, { profile }) {
  const linksHtml = profile.links
    .map(
      (link) => `
      <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="external-link-row">
        <span class="external-link-label">${escapeHtml(link.label)}</span>
        <span class="external-link-display">${escapeHtml(link.display)} &#8599;</span>
      </a>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="view-enter">
      <div class="contact-grid">
        <section>
          <div class="section-header">
            <h1 class="section-title">Contact</h1>
            <span class="section-meta">${escapeHtml(profile.location)}</span>
          </div>
          <p style="margin-top:0; font-size:var(--text-md); color:var(--text-primary); line-height:1.5;">
            ${escapeHtml(profile.availability)}
          </p>
          <div>
            <a href="mailto:${escapeHtml(profile.email)}" class="contact-email-large">${escapeHtml(profile.email)}</a>
          </div>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:0.5rem;">
            <a href="mailto:${escapeHtml(profile.email)}" class="btn btn-accent">Send Email</a>
            <button type="button" class="btn btn-subtle" id="copy-email-btn">Copy Email Address</button>
          </div>
          <p style="margin-top:2rem; font-size:var(--text-sm); color:var(--text-muted);">
            Based in <strong>${escapeHtml(profile.location)}</strong>. ${escapeHtml(profile.referencesNote)}
          </p>
        </section>

        <section>
          <div class="section-header">
            <h2 class="section-title">Links &amp; Platforms</h2>
            <span class="section-meta">studio / music / profile</span>
          </div>
          <div class="links-stack">${linksHtml}</div>
        </section>
      </div>
    </div>
  `;

  const copyBtn = container.querySelector('#copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Email Address';
        }, 2000);
      } catch {
        window.location.href = `mailto:${profile.email}`;
      }
    });
  }
}
