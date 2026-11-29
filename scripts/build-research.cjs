const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const items = JSON.parse(fs.readFileSync(path.join(root, 'research-data.json'), 'utf8'));
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for (const lang of ['es', 'en']) {
  const es = lang === 'es', t = (a, b) => es ? a : b;
  const home = es ? 'index-es.html' : 'index.html', page = es ? 'research-es.html' : 'research.html';
  const heading = t('Investigaciones y proyectos', 'Research and projects');
  const status = item => item.status === 'preliminary' ? t('Resultados preliminares', 'Preliminary findings')
    : item.status === 'review' ? t('En revisión', 'Under review')
    : item.status === 'prototype' ? t('Prototipo público', 'Public prototype')
    : item.status === 'local' ? t('Herramienta local', 'Local tool')
    : item.documentationPending ? t('Documentación pendiente', 'Documentation pending') : '';
  const badge = item => status(item) ? `<span class="project-tag record-status">${escape(status(item))}</span>` : '';
  let homepage = fs.readFileSync(path.join(root, home), 'utf8');
  if (!homepage.includes('assets/css/research.css')) homepage = homepage.replace('</head>', '  <link href="assets/css/research.css" rel="stylesheet">\n</head>');
  const previews = items.map(item => {
    const d = item[lang];
    return `<article class="research-preview"><div><span class="project-tag">${escape(d.type)}</span>${d.date ? `<p class="research-date">${escape(d.date)}</p>` : ''}${badge(item)}</div><div><h3><a href="${page}#${item.id}">${escape(d.title)}</a></h3>${item.authors ? `<p class="research-preview-author">${escape(item.authors)}</p>` : ''}<div class="research-preview-actions"><a href="${page}#${item.id}">${t('Ver ficha completa', 'View full overview')} ↗</a>${d.sourceLabel && item.url ? `<a href="${escape(item.url)}" target="_blank" rel="noopener noreferrer">${escape(d.sourceLabel)} ↗</a>` : ''}</div></div></article>`;
  }).join('\n');
  homepage = homepage.replace(/<section id="projects"[\s\S]*?<\/section>/,
    `<section id="projects" class="section"><div class="section-title"><h2>${heading}</h2><p>${t('Con experiencia en el sector agua y saneamiento, competencia económica y procedimientos de innovación pública. En las siguientes fichas se podrán encontrar algunos de mis trabajos', 'My experience spans water and sanitation, economic competition and public innovation processes. The following overviews present a selection of my work.')}</p></div><div class="research-preview-list">${previews}</div><a class="button research-all" href="${page}">${t('Explorar todos los trabajos', 'Explore all work')} ↗</a></section>`);
  fs.writeFileSync(path.join(root, home), homepage);
  const head = homepage.match(/<head>([\s\S]*?)<\/head>/)[1]
    .replace(/<title>.*?<\/title>/, `<title>${heading} | Andrés Soto</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${t('Investigaciones y proyectos de Andrés Soto en agua y saneamiento, ciencia de datos e innovación pública.', 'Research and projects by Andrés Soto in water and sanitation, data science and public innovation.')}">`);
  const header = homepage.match(/<header class="brand-panel">[\s\S]*?<\/header>/)[0].replace('href="#hero"', `href="${home}"`);
  const records = items.map(item => {
    const d = item[lang];
    const metadata = [
      [item.leadAuthor ? t('Autor principal', 'Lead author') : t('Autoría', 'Authors'), item.authors],
      [t('Ámbito', 'Scope'), d.scope],
      [t('Contexto del trabajo', 'Work context'), d.context],
      [t('Mi participación', 'My contribution'), d.role],
      [t('Idioma', 'Language'), item.url ? t('Español', 'Spanish') : null]
    ].filter(([, value]) => value).map(([label, value]) => `<dt>${label}</dt><dd>${escape(value)}</dd>`).join('');
    const source = item.url
      ? `<a class="button" href="${escape(item.url)}" target="_blank" rel="noopener noreferrer">${escape(d.sourceLabel || t('Leer documento original', 'Read original document'))} ↗</a>`
      : `<p class="${item.documentationPending ? 'record-missing-source' : 'record-source-note'}">${escape(d.sourceNote || t('Se deben subir los documentos para completar esta ficha.', 'Documents need to be uploaded to complete this overview.'))}</p>`;
    return `<article id="${item.id}" class="research-record" aria-labelledby="title-${item.id}"><div class="research-record-header"><span class="project-tag">${escape(d.type)}</span>${badge(item)}${d.date ? `<span class="research-date">${escape(d.date)}</span>` : ''}</div><h2 id="title-${item.id}">${escape(d.title)}</h2><p class="research-intro">${escape(d.intro)}</p><div class="research-record-grid"><aside class="research-metadata" aria-label="${t('Datos del trabajo', 'Work information')}">${metadata ? `<dl>${metadata}</dl>` : ''}${source}</aside><div class="research-copy">${d.sections.map(([title, text]) => `<section><h3>${escape(title)}</h3><p>${escape(text)}</p></section>`).join('')}<a href="#research-index">${t('Volver al índice', 'Back to index')} ↑</a></div></div></article>`;
  }).join('\n');
  const nav = items.map(item => `<a href="#${item.id}">${escape(item[lang].title)}</a>`).join('');
  const footer = homepage.match(/<footer[\s\S]*?<\/footer>/)[0];
  fs.writeFileSync(path.join(root, page), `<!DOCTYPE html>\n<html lang="${lang}"><head>${head}</head><body class="research-page"><a class="skip-link" href="#research-index">${t('Saltar al contenido', 'Skip to content')}</a>${header}<main class="main"><section id="research-index" class="section research-header"><div class="page-tools"><a href="${home}#projects">← ${t('Volver al portafolio', 'Back to portfolio')}</a><nav aria-label="${t('Idioma', 'Language')}"><a href="research-es.html" ${es ? 'aria-current="page"' : ''}>ES</a> / <a href="research.html" ${!es ? 'aria-current="page"' : ''}>EN</a></nav></div><p class="eyebrow">ANDRÉS SOTO</p><h1>${t('Investigaciones<br>y proyectos', 'Research<br>and projects')}</h1><p class="research-deck">${t('Evidencia y herramientas para los servicios públicos y la innovación.', 'Evidence and tools for public services and innovation.')}</p><nav class="research-index-links" aria-label="${t('Índice de trabajos', 'Work index')}">${nav}</nav></section>${records}</main>${footer}</body></html>\n`);
}

