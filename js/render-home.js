/* Home View — Editorial Overview, Discipline Index & Curated Highlights */

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderHome(container, { profile, projectsData, musicData }) {
  const { categories, projects } = projectsData;
  const featured = projects.filter((p) => p.featured);

  const countByCat = (catId) => projects.filter((p) => p.category === catId).length;

  const disciplineTiles = categories
    .map(
      (cat) => `
      <a href="#/work?category=${encodeURIComponent(cat.id)}" class="discipline-tile" data-accent="${escapeHtml(cat.accent)}">
        <span class="discipline-tile-name">${escapeHtml(cat.shortTitle)}</span>
        <span class="discipline-tile-count">${countByCat(cat.id)} projects &rarr;</span>
      </a>
    `
    )
    .join('') + `
      <a href="#/music" class="discipline-tile" data-accent="terracotta">
        <span class="discipline-tile-name">Music &amp; Audio</span>
        <span class="discipline-tile-count">${musicData.releases.length} releases &rarr;</span>
      </a>
    `;

  const featuredCards = featured
    .map((proj) => {
      const hero = proj.media[0];
      const catObj = categories.find((c) => c.id === proj.category);
      const countBadge =
        proj.media.length > 1
          ? `<span class="media-badge">${proj.media.length} photos</span>`
          : '';
      return `
        <a href="#/work/${encodeURIComponent(proj.slug)}" class="project-card">
          <div class="project-card-header">
            <div>
              <span class="project-credit">${escapeHtml(proj.credit)}</span>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            </div>
            <div class="project-card-meta-right">${escapeHtml(catObj ? catObj.shortTitle : '')}</div>
          </div>
          <div class="project-media-frame ${proj.darkBackdrop ? 'dark-backdrop' : ''}">
            <img src="${escapeHtml(hero.src)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
            ${countBadge}
          </div>
          <p class="project-summary">${escapeHtml(proj.summary)}</p>
          <div class="tag-list">
            ${proj.tags.slice(0, 3).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
        </a>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="view-enter">
      <section class="home-hero">
        <p class="hero-lead">${escapeHtml(profile.headline)}</p>
        <div class="hero-aside">
          <p class="hero-meta">
            MFA Music Technology (CalArts) &middot; ${escapeHtml(profile.location)}<br />
            ${escapeHtml(profile.availability)}
          </p>
          <div class="hero-actions">
            <a href="#/work" class="btn btn-accent">Explore All Work</a>
            <a href="#/about" class="btn btn-subtle">Bio &amp; CV</a>
            <a href="#/contact" class="btn btn-subtle">Contact</a>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Disciplines</h2>
          <span class="section-meta">instruments / mechatronics / installations / product design / music</span>
        </div>
        <div class="discipline-strip">${disciplineTiles}</div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Selected Works</h2>
          <span class="section-meta">cross-disciplinary highlights</span>
        </div>
        <div class="project-grid featured-grid">${featuredCards}</div>
        <div style="margin-top: 2rem; display: flex; justify-content: flex-end;">
          <a href="#/work" class="btn">View Complete Archive (${projects.length} Projects) &rarr;</a>
        </div>
      </section>
    </div>
  `;
}
