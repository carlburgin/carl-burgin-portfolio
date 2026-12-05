/* Music & Audio Discography View (Page 2 Adaptation + Role Filters + Bandcamp/Spotify Embeds) */

import { escapeHtml } from './render-home.js';
import { openLightbox } from './lightbox.js';

export function renderMusic(container, { musicData }) {
  const { sections, releases, featuredEmbeds, artistsPerformedWith } = musicData;
  let activeRole = 'all';

  const allRoles = Array.from(new Set(releases.flatMap((r) => r.roleTags))).sort();

  function render() {
    const filtered =
      activeRole === 'all'
        ? releases
        : releases.filter((r) => r.roleTags.includes(activeRole));

    const rolePills = [
      `<button type="button" class="filter-pill filter-pill-tag ${activeRole === 'all' ? 'active' : ''}" data-role="all">All Roles (${releases.length})</button>`,
      ...allRoles.map(
        (role) =>
          `<button type="button" class="filter-pill filter-pill-tag ${activeRole === role ? 'active' : ''}" data-role="${escapeHtml(role)}">${escapeHtml(role)}</button>`
      ),
    ].join('');

    const listenHubHtml = featuredEmbeds
      .map((item) => {
        if (item.iframeSrc) {
          return `
            <div class="listen-card">
              <div>
                <span class="listen-platform">${escapeHtml(item.platform)}</span>
                <h3 class="listen-title">${escapeHtml(item.title)}</h3>
              </div>
              <iframe src="${escapeHtml(item.iframeSrc)}" style="width:100%; height:152px; border:0; margin-top:0.6rem;" loading="lazy" allow="encrypted-media"></iframe>
            </div>
          `;
        }
        return `
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="listen-card">
            <div>
              <span class="listen-platform">${escapeHtml(item.platform)}</span>
              <h3 class="listen-title">${escapeHtml(item.title)}</h3>
              <div class="listen-sub">${escapeHtml(item.subtitle)}</div>
            </div>
            <div style="margin-top:0.75rem; font-size:0.72rem; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:var(--accent-primary);">
              Listen &rarr;
            </div>
          </a>
        `;
      })
      .join('');

    const sectionsHtml = sections
      .map((sec) => {
        const secReleases = filtered.filter((r) => r.section === sec.id);
        if (!secReleases.length) return '';

        const cardsHtml = secReleases
          .map((rel) => {
            const coverHtml = rel.cover
              ? `<button type="button" class="release-cover" data-cover="${escapeHtml(rel.cover)}" data-caption="${escapeHtml(rel.title + ' — ' + rel.artist)}" aria-label="View cover art for ${escapeHtml(rel.title)}">
                  <img src="${escapeHtml(rel.cover)}" alt="${escapeHtml(rel.title)} cover art" loading="lazy" />
                </button>`
              : `<div class="release-cover" style="cursor:default;">
                  <div class="release-cover-placeholder">Unreleased</div>
                </div>`;

            const creditLine = [rel.label, rel.year ? `&copy; ${escapeHtml(rel.year)}` : '']
              .filter(Boolean)
              .join(' ');

            const embedHtml =
              rel.embed && rel.embed.src
                ? `<div class="embed-drawer">
                    <iframe
                      src="${escapeHtml(rel.embed.src)}"
                      height="${rel.embed.type === 'spotify' ? '152' : '120'}"
                      title="${escapeHtml(rel.title)} audio player"
                      loading="lazy"
                      allow="autoplay; encrypted-media"
                    ></iframe>
                  </div>`
                : '';

            return `
              <article class="release-card">
                ${coverHtml}
                <div class="release-info">
                  <h3 class="release-title">${escapeHtml(rel.title)}</h3>
                  <div class="release-artist">${escapeHtml(rel.artist)}</div>
                  <div class="release-meta">
                    <div>${escapeHtml(rel.format)}</div>
                    ${rel.roles.map((r) => `<div>${escapeHtml(r)}</div>`).join('')}
                    ${creditLine ? `<div>${creditLine}</div>` : ''}
                  </div>
                  ${
                    rel.listenUrl
                      ? `<div class="release-actions">
                          <a href="${escapeHtml(rel.listenUrl)}" target="_blank" rel="noopener noreferrer" class="release-link">
                            ${rel.unreleased ? 'Catalog &rarr;' : 'Listen / Stream &rarr;'}
                          </a>
                        </div>`
                      : ''
                  }
                </div>
                ${embedHtml}
              </article>
            `;
          })
          .join('');

        return `
          <section class="section-block">
            <div class="section-header">
              <h2 class="section-title">${escapeHtml(sec.title)}</h2>
              <span class="section-meta">${escapeHtml(sec.processMeta)}</span>
            </div>
            <div class="music-grid">${cardsHtml}</div>
          </section>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="view-enter">
        <section class="section-block" style="margin-bottom:2.5rem;">
          <div class="section-header">
            <h1 class="section-title">Listen &amp; Streaming</h1>
            <span class="section-meta">sahy uhns / proximal records / streaming archive</span>
          </div>
          <div class="listen-hub">${listenHubHtml}</div>
        </section>

        <div class="filter-bar">
          <div class="filter-row" role="group" aria-label="Filter releases by role">
            <span class="filter-label">Filter by Role</span>
            ${rolePills}
          </div>
        </div>

        ${sectionsHtml}

        <section class="section-block">
          <div class="section-header">
            <h2 class="section-title">Artists Performed With</h2>
            <span class="section-meta">live electronic performance</span>
          </div>
          <ul class="artists-list">
            ${artistsPerformedWith.map((artist) => `<li>${escapeHtml(artist)}</li>`).join('')}
          </ul>
        </section>
      </div>
    `;

    container.querySelectorAll('[data-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRole = btn.dataset.role;
        render();
      });
    });

    container.querySelectorAll('[data-cover]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox([{ src: btn.dataset.cover, caption: btn.dataset.caption }], 0);
      });
    });
  }

  render();
}
