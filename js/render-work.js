/* Work Archive & Project Detail View (Filterable + Lightbox + Video/Embed Support) */

import { escapeHtml } from './render-home.js';
import { openLightbox } from './lightbox.js';

export function renderWorkArchive(container, { projectsData }, queryParams = {}) {
  const { categories, projects } = projectsData;
  let activeCategory = queryParams.category || 'all';
  let activeTag = queryParams.tag || 'all';

  // Gather popular tags across visible projects
  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();

  function render() {
    const filtered = projects.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const tagOk = activeTag === 'all' || p.tags.includes(activeTag);
      return catOk && tagOk;
    });

    const catPills = [
      `<button type="button" class="filter-pill ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">All (${projects.length})</button>`,
      ...categories.map((cat) => {
        const count = projects.filter((p) => p.category === cat.id).length;
        return `<button type="button" class="filter-pill ${activeCategory === cat.id ? 'active' : ''}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.shortTitle)} (${count})</button>`;
      }),
    ].join('');

    const tagPills = [
      `<button type="button" class="filter-pill filter-pill-tag ${activeTag === 'all' ? 'active' : ''}" data-tag="all">All Tags</button>`,
      ...allTags.map(
        (tag) =>
          `<button type="button" class="filter-pill filter-pill-tag ${activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      ),
    ].join('');

    // Group filtered projects by category preserving PDF section order
    const sectionsHtml = categories
      .map((cat) => {
        const catProjects = filtered.filter((p) => p.category === cat.id);
        if (!catProjects.length) return '';

        const cardsHtml = catProjects
          .map((proj) => {
            const hero = proj.media[0];
            const extraThumbs = proj.media.slice(1, 5);
            const thumbStrip =
              extraThumbs.length > 0
                ? `<div class="project-thumb-strip">
                    ${extraThumbs
                      .map(
                        (m) =>
                          `<img src="${escapeHtml(m.src)}" alt="${escapeHtml(m.caption || proj.title)}" loading="lazy" />`
                      )
                      .join('')}
                  </div>`
                : '';

            const badge =
              proj.media.length > 1 || proj.videoDemo
                ? `<span class="media-badge">${proj.videoDemo ? 'Video &middot; ' : ''}${proj.media.length} ${proj.media.length === 1 ? 'photo' : 'photos'}</span>`
                : '';

            return `
              <article class="project-card" data-slug="${escapeHtml(proj.slug)}">
                <a href="#/work/${encodeURIComponent(proj.slug)}" style="display:flex;flex-direction:column;height:100%;">
                  <div class="project-card-header">
                    <div>
                      <span class="project-credit">${escapeHtml(proj.credit)}</span>
                      <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                    </div>
                    <div class="project-card-meta-right">
                      <div>${escapeHtml(proj.subtitle)}</div>
                      <div>${escapeHtml(proj.role)}</div>
                    </div>
                  </div>
                  <div class="project-media-frame ${proj.darkBackdrop ? 'dark-backdrop' : ''}">
                    <img src="${escapeHtml(hero.src)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
                    ${badge}
                  </div>
                  ${thumbStrip}
                  <p class="project-summary">${escapeHtml(proj.summary)}</p>
                  <div class="tag-list">
                    ${proj.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
                  </div>
                </a>
              </article>
            `;
          })
          .join('');

        return `
          <section class="section-block">
            <div class="section-header">
              <h2 class="section-title">${escapeHtml(cat.title)}</h2>
              <span class="section-meta">${escapeHtml(cat.processMeta)}</span>
            </div>
            <div class="project-grid">${cardsHtml}</div>
          </section>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="view-enter">
        <div class="filter-bar">
          <div class="filter-row" role="group" aria-label="Filter by discipline">
            <span class="filter-label">Discipline</span>
            ${catPills}
          </div>
          <div class="filter-row" role="group" aria-label="Filter by tag">
            <span class="filter-label">Tags</span>
            ${tagPills}
          </div>
        </div>
        ${
          sectionsHtml ||
          `<p style="color:var(--text-muted); padding: 2rem 0;">No projects match this combination of discipline and tag. <button type="button" class="btn btn-subtle" id="reset-filters" style="margin-left:0.75rem;">Reset Filters</button></p>`
        }
      </div>
    `;

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        render();
      });
    });

    container.querySelectorAll('[data-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTag = btn.dataset.tag;
        render();
      });
    });

    const resetBtn = container.querySelector('#reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activeTag = 'all';
        render();
      });
    }
  }

  render();
}

export function renderProjectDetail(container, { projectsData }, slug) {
  const { categories, projects } = projectsData;
  const idx = projects.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    container.innerHTML = `
      <div class="view-enter">
        <p>Project not found.</p>
        <a href="#/work" class="btn">&larr; Back to Work Archive</a>
      </div>
    `;
    return;
  }

  const proj = projects[idx];
  const cat = categories.find((c) => c.id === proj.category);
  const prevProj = projects[(idx - 1 + projects.length) % projects.length];
  const nextProj = projects[(idx + 1) % projects.length];

  const galleryHtml = proj.media
    .map((m, i) => {
      const spanClass = i === 0 || proj.media.length === 1 ? 'hero-span' : '';
      return `
        <button
          type="button"
          class="detail-gallery-item ${spanClass} ${proj.darkBackdrop ? 'dark-backdrop' : ''}"
          data-lb-index="${i}"
          aria-label="Open full-screen view: ${escapeHtml(m.caption || proj.title)}"
        >
          <img src="${escapeHtml(m.src)}" alt="${escapeHtml(m.caption || proj.title)}" />
          ${m.caption ? `<div class="detail-caption">${escapeHtml(m.caption)}</div>` : ''}
        </button>
      `;
    })
    .join('');

  // Optional Video / Looping Demo Support (local MP4/WebM or YouTube/Vimeo embed)
  let videoHtml = '';
  if (proj.videoDemo && proj.videoDemo.src) {
    if (proj.videoDemo.type === 'embed') {
      videoHtml = `
        <div class="video-demo-box">
          <iframe src="${escapeHtml(proj.videoDemo.src)}" title="${escapeHtml(proj.title)} demo video" allowfullscreen loading="lazy"></iframe>
        </div>
      `;
    } else {
      const loopAttrs = proj.videoDemo.loop ? 'autoplay loop muted playsinline' : 'controls playsinline';
      videoHtml = `
        <div class="video-demo-box">
          <video src="${escapeHtml(proj.videoDemo.src)}" ${loopAttrs} controls></video>
        </div>
      `;
    }
  }

  const specsHtml =
    proj.specs && proj.specs.length
      ? `
        <div>
          <div class="section-header" style="margin-bottom:0.75rem;">
            <h2 class="section-title" style="font-size:var(--text-sm);">Specifications &amp; Process</h2>
          </div>
          <ul class="spec-list">
            ${proj.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ul>
        </div>
      `
      : '';

  container.innerHTML = `
    <div class="view-enter">
      <div class="breadcrumb-row">
        <a href="#/work?category=${encodeURIComponent(proj.category)}" class="back-link">&larr; ${escapeHtml(cat ? cat.shortTitle : 'Work Archive')}</a>
        <span class="section-meta">${escapeHtml(proj.subcategory)}</span>
      </div>

      <header class="detail-header">
        <div>
          <span class="project-credit">${escapeHtml(proj.credit)}</span>
          <h1 class="detail-title">${escapeHtml(proj.title)}</h1>
        </div>
        <div class="detail-meta-right">
          <div>${escapeHtml(proj.subtitle)}</div>
          <div>${escapeHtml(proj.role)}</div>
        </div>
      </header>

      <div class="detail-layout">
        <div>
          <div class="detail-gallery">${galleryHtml}</div>
          ${videoHtml}
        </div>

        <aside class="detail-sidebar">
          <p class="detail-description">${escapeHtml(proj.description)}</p>
          ${specsHtml}
          <div class="tag-list">
            ${proj.tags
              .map(
                (t) =>
                  `<a href="#/work?tag=${encodeURIComponent(t)}" class="tag-chip">${escapeHtml(t)}</a>`
              )
              .join('')}
          </div>
          <p style="font-size:0.76rem; color:var(--text-muted); margin:0;">
            Click any photograph to open the full-screen lightbox viewer (use &larr; / &rarr; keys to browse).
          </p>
        </aside>
      </div>

      <nav class="detail-pager" aria-label="Adjacent projects">
        <a href="#/work/${encodeURIComponent(prevProj.slug)}" class="btn btn-subtle">&larr; ${escapeHtml(prevProj.title)}</a>
        <a href="#/work/${encodeURIComponent(nextProj.slug)}" class="btn btn-subtle">${escapeHtml(nextProj.title)} &rarr;</a>
      </nav>
    </div>
  `;

  container.querySelectorAll('[data-lb-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(proj.media, Number(btn.dataset.lbIndex));
    });
  });
}
