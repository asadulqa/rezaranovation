document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = id && window.PROJECTS ? window.PROJECTS[id] : null;

  const mainEl = document.getElementById('project-detail-main');
  const missingEl = document.getElementById('project-detail-missing');

  if (!project) {
    if (mainEl) mainEl.hidden = true;
    if (missingEl) missingEl.hidden = false;
    document.title = 'Project not found | Rafihing Renovations Sdn. Bhd.';
    const canMiss = document.getElementById('canonical-link');
    if (canMiss) canMiss.setAttribute('href', `${siteOrigin()}/index.html#projects`);
    return;
  }

  if (missingEl) missingEl.hidden = true;
  applyProjectSeo(project, id);

  const hero = document.getElementById('pd-hero');
  if (hero) {
    hero.style.backgroundImage = `url('${project.heroImage}')`;
  }

  const catEl = document.getElementById('pd-cat');
  if (catEl) catEl.textContent = project.cat;

  const titleEl = document.getElementById('pd-title');
  if (titleEl) titleEl.textContent = project.title;

  const locEl = document.getElementById('pd-location');
  if (locEl) locEl.textContent = project.location;

  const crumbEl = document.getElementById('pd-breadcrumb-title');
  if (crumbEl) crumbEl.textContent = project.title;

  const bodyEl = document.getElementById('pd-body');
  if (bodyEl && Array.isArray(project.paragraphs)) {
    bodyEl.innerHTML = project.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  }

  const galleryEl = document.getElementById('pd-gallery');
  const galleryWrap = document.getElementById('pd-gallery-wrap');
  const raw =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [project.heroImage];
  const imgs = [...new Set(raw)];

  if (galleryEl && imgs.length) {
    galleryEl.innerHTML = imgs
      .map(
        (src, i) =>
          `<div class="pd-gallery-item"><img src="${escapeAttr(src)}" alt="${escapeAttr(project.title)} — photo ${i + 1}" loading="${i < 3 ? 'eager' : 'lazy'}" /></div>`
      )
      .join('');
    if (galleryWrap) galleryWrap.hidden = false;
  } else if (galleryWrap) {
    galleryWrap.hidden = true;
  }
});

function siteOrigin() {
  return String(window.SITE_ORIGIN || 'https://www.rafihingrenovations.com.my').replace(/\/$/, '');
}

function toAbsoluteAsset(path) {
  if (!path || String(path).startsWith('http')) return path;
  const p = String(path).replace(/^\//, '');
  return `${siteOrigin()}/${p}`;
}

function setMetaContent(elId, value) {
  const el = document.getElementById(elId);
  if (el) el.setAttribute('content', value);
}

function applyProjectSeo(project, projectId) {
  const title = `${project.title} — ${project.cat}`;
  const desc = `${project.title} (${project.cat}) in ${project.location}. Portfolio by Rafihing Renovations Sdn. Bhd. — renovation contractor Malaysia.`;
  const pageUrl = `${siteOrigin()}/project-detail.html?id=${encodeURIComponent(projectId)}`;
  const heroAbs = toAbsoluteAsset(project.heroImage);

  document.title = `${project.title} | Rafihing Renovations Sdn. Bhd.`;
  setMetaContent('seo-description', desc);
  setMetaContent('og-url', pageUrl);
  setMetaContent('og-title', title);
  setMetaContent('og-desc', desc);
  setMetaContent('og-image', heroAbs);
  setMetaContent('tw-title', title);
  setMetaContent('tw-desc', desc);
  setMetaContent('tw-image', heroAbs);

  const can = document.getElementById('canonical-link');
  if (can) can.setAttribute('href', pageUrl);

  injectBreadcrumbJsonLd(project, projectId);
}

function injectBreadcrumbJsonLd(project, projectId) {
  const existing = document.getElementById('seo-breadcrumb-ld');
  if (existing) existing.remove();

  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteOrigin()}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${siteOrigin()}/index.html#projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${siteOrigin()}/project-detail.html?id=${encodeURIComponent(projectId)}`,
      },
    ],
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'seo-breadcrumb-ld';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function escapeAttr(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/'/g, '&#39;');
}
