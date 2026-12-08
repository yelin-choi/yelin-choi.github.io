function renderCommercialProject(root, content) {
  root.classList.add('commercial-detail');
  const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; };
  const section = (key) => { const node = el('section', 'detail-section'); node.id = 'commercial-' + key; node.append(el('h2', '', content.labels[key])); root.append(node); return node; };
  const list = (items, className = '') => { const ul = el('ul', className); items.forEach(text => ul.append(el('li', '', text))); return ul; };
  root.append(el('p', 'commercial-english-title', content.englishTitle));
  const overview = section('overview');
  overview.append(el('p', '', content.overview), el('p', 'commercial-context', content.context));
  const facts = el('dl', 'commercial-facts');
  content.facts.forEach(([name, value]) => { const group = el('div'); group.append(el('dt', '', name), el('dd', '', value)); facts.append(group); });
  overview.append(facts);
  const contributions = section('contributions');
  const metrics = el('ul', 'detail-metrics commercial-metrics');
  content.metrics.forEach(([value, label]) => { const item = el('li'); item.append(el('strong', '', value), el('span', '', label)); metrics.append(item); });
  contributions.append(metrics, el('p', 'commercial-metric-note', content.metricNote));
  const strategy = section('strategy');
  const flow = el('ol', 'commercial-workflow'); content.workflow.forEach(text => flow.append(el('li', '', text))); strategy.append(flow);
  const areas = el('div', 'commercial-areas');
  content.strategy.forEach(area => {
    const article = el('article', 'commercial-area');
    article.append(el('h3', '', area.title), el('p', '', area.summary), list(area.tasks, 'commercial-tasks'));
    if (area.events) article.append(el('h4', '', content.labels.events), list(area.events, 'commercial-events'));
    article.append(el('p', 'commercial-outputs', content.labels.outputs + ' · ' + area.outputs.join(' / '))); areas.append(article);
  });
  strategy.append(areas);
  const deliverables = section('deliverables');
  const gallery = el('div', 'commercial-gallery');
  // src stays null until the corresponding asset is cleared for public use.
  const dialog = el('dialog', 'commercial-lightbox');
  const close = el('button', 'button', content.labels.close); close.type = 'button';
  const enlargedImage = el('img'); const enlargedCaption = el('p');
  dialog.setAttribute('aria-label', content.labels.enlarge); dialog.append(close, enlargedImage, enlargedCaption);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  content.deliverables.forEach(item => {
    const figure = el('figure', 'commercial-deliverable');
    if (item.src) {
      const button = el('button', 'commercial-image-trigger'); button.type = 'button'; button.setAttribute('aria-label', item.title + ' ' + content.labels.enlarge);
      const image = el('img'); image.src = item.src; image.alt = item.title; image.loading = 'lazy'; button.append(image);
      button.addEventListener('click', () => { enlargedImage.src = item.src; enlargedImage.alt = item.title; enlargedCaption.textContent = item.title; dialog.showModal(); }); figure.append(button);
    } else {
      const placeholder = el('div', 'commercial-placeholder'); placeholder.append(el('span', '', item.type), el('strong', '', content.labels.placeholder)); figure.append(placeholder);
    }
    const caption = el('figcaption'); caption.append(el('p', 'commercial-deliverable-type', item.type), el('h3', '', item.title), el('p', '', item.description));
    if (item.reconstructed) caption.append(el('p', 'commercial-reconstructed', content.labels.reconstructed));
    figure.append(caption); gallery.append(figure);
  });
  deliverables.append(gallery); root.append(dialog);
  const takeaways = section('takeaways'); content.takeaways.forEach(text => takeaways.append(el('p', '', text)));
}

const grid = document.querySelector('#project-grid');
const categories = ['전체', 'AI 제품 기획', '운영 전략', '영업·마케팅'];
function card(project, index) {
  const [category, period, title, description, result] = project;
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.category = category;
  const visual = document.createElement('div');
  visual.className = 'project-visual';
  if (index === 3 && commercialProject.thumbnail.src) {
    const image = document.createElement('img'); image.src = commercialProject.thumbnail.src; image.alt = commercialProject.thumbnail.alt; visual.append(image);
  } else {
    visual.innerHTML = index === 3 ? '<span>제품 마케팅 · 현장 활동</span><small>산출물 이미지 준비 중</small>' : '<span>실제 산출물 업로드</span><small>공개 가능한 자료만 사용합니다.</small>';
  }
  article.append(visual);
  for (const [className, text, tag] of [['category', category, 'p'], ['period', period, 'p'], ['', title, 'h3'], ['description', description, 'p'], ['result', result, 'p']]) {
    const el = document.createElement(tag); el.className = className; el.textContent = text; article.append(el);
    if (index === 3 && tag === 'h3') { const english = document.createElement('p'); english.className = 'commercial-card-english'; english.textContent = commercialProject.englishTitle; article.append(english); }
  }
  const link = document.createElement('a');
  link.className = 'detail-link'; link.href = `project.html?id=${index + 1}`;
  link.textContent = '자세히 보기 →'; link.setAttribute('aria-label', `${title} 자세히 보기`);
  article.append(link); return article;
}
if (grid) projects.forEach((project, index) => grid.append(card(project, index)));
const filters = document.querySelector('.filters');
if (filters) {
  function selectCategory(category) {
    filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.textContent === category)));
    let count = 0;
    grid.querySelectorAll('.project-card').forEach(el => { el.hidden = category !== '전체' && el.dataset.category !== category; if (!el.hidden) count++; });
    document.querySelector('#filter-status').textContent = `${category} 프로젝트 ${count}개`;
  }
  categories.forEach(category => {
    const button = document.createElement('button'); button.className = 'button'; button.type = 'button'; button.textContent = category;
    button.addEventListener('click', () => { selectCategory(category); const url = new URL(location.href); category === '전체' ? url.searchParams.delete('category') : url.searchParams.set('category', category); history.replaceState(null, '', url); });
    filters.append(button);
  });
  const category = new URLSearchParams(location.search).get('category'); selectCategory(categories.includes(category) ? category : '전체');
}
const detail = document.querySelector('#project-detail');
if (detail) {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const project = Number.isInteger(id) ? projects[id - 1] : null;
  const back = document.createElement('a'); back.className = 'back-link'; back.href = 'work.html'; back.textContent = '← 전체 프로젝트'; detail.append(back);
  if (project) {
    document.title = `${project[2]} | 최예린 · Yelin Choi`;
    for (const [tag, className, text] of [['p','eyebrow',project[0]],['h1','',project[2]],['p','period',project[1]],['p','detail-lead',project[3]]]) {
      const el = document.createElement(tag); el.className = className; el.textContent = text; detail.append(el);
    }
    if (id === 4) {
      renderCommercialProject(detail, commercialProject);
    } else {
    const detailData = projectDetails[id];
    if (detailData) {
      const metrics = document.createElement('ul'); metrics.className = 'detail-metrics';
      detailData.summary.forEach(text => { const li = document.createElement('li'); li.textContent = text; metrics.append(li); });
      detail.append(metrics);
    }
    const sections = detailData ? [['담당 업무 및 기여', project[5]], ...detailData.sections] : [['담당 업무 및 기여',project[5]],['주요 성과',project[4]]];
    for (const [title,text] of sections) {
      const section = document.createElement('section'); section.className = 'detail-section';
      const h = document.createElement('h2'); h.textContent = title; const p = document.createElement('p'); p.textContent = text; section.append(h,p); detail.append(section);
    }
    for (const figureData of projectFigures[id] || []) {
      const section = document.createElement('section'); section.className = 'detail-section';
      section.id = figureData.src.split('/').pop().replace('.png', '');
      const h = document.createElement('h2'); h.textContent = figureData.title;
      const figure = document.createElement('figure'); figure.className = 'project-figure';
      const viewport = document.createElement('div'); viewport.className = 'figure-viewport';
      if (figureData.wide) { viewport.classList.add('figure-wide'); viewport.tabIndex = 0; viewport.setAttribute('role', 'region'); viewport.setAttribute('aria-label', figureData.title + ' 이미지, 좌우로 스크롤할 수 있습니다'); }
      const image = document.createElement('img'); image.src = figureData.src; image.alt = figureData.alt; image.loading = 'lazy';
      viewport.append(image);
      const caption = document.createElement('figcaption'); caption.textContent = figureData.caption;
      const link = document.createElement('a'); link.href = figureData.src; link.target = '_blank'; link.rel = 'noopener'; link.className = 'figure-enlarge'; link.textContent = '이미지 크게 보기 ↗'; link.setAttribute('aria-label', figureData.title + ' 이미지 크게 보기 (새 탭)');
      figure.append(viewport,caption,link);
      if (figureData.wide) { const hint = document.createElement('p'); hint.className = 'figure-hint'; hint.textContent = '이미지를 좌우로 밀어 전체 흐름을 볼 수 있어요.'; figure.append(hint); }
      section.append(h,figure); detail.append(section);
    }
    if (id !== 1) {
      const note = document.createElement('p'); note.className = 'detail-note'; note.textContent = '수치는 실제 프로젝트 또는 팀 성과이며, 개인 단독 성과가 아닙니다. 공개 가능한 프로젝트 개요만 소개합니다.'; detail.append(note);
    }
    }
    const actions = document.createElement('div'); actions.className = 'actions';
    const next = document.createElement('a'); next.className = 'button'; next.href = `project.html?id=${id % projects.length + 1}`; next.textContent = '다음 프로젝트 →';
    const contact = document.createElement('a'); contact.className = 'button primary'; contact.href = 'mailto:ajh02060@gmail.com'; contact.textContent = '프로젝트 문의하기'; actions.append(next,contact); detail.append(actions);
  } else { const h = document.createElement('h1'); h.textContent = '프로젝트를 찾을 수 없습니다.'; detail.append(h); }
}
const copy = document.querySelector('#copy-email');
const primaryCopy = document.querySelector('.contact-card-copy-trigger, .contact .button.primary');
if (copy || primaryCopy) {
  let toastTimer;
  const copyAddress = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const status = document.querySelector('#copy-status');
    const address = document.querySelector('.contact-email-text')?.textContent.trim() || document.querySelector('.email')?.textContent.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
      } else {
        const input = document.createElement('textarea');
        input.value = address;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.append(input);
        input.select();
        const success = document.execCommand('copy');
        input.remove();
        if (!success) throw new Error('Copy unavailable');
      }
      status.textContent = '이메일 주소를 복사했습니다.';
    } catch {
      status.textContent = '복사하지 못했습니다. 이메일 주소를 직접 선택해 주세요.';
    }
    clearTimeout(toastTimer);
    status.classList.add('is-visible');
    toastTimer = setTimeout(() => status.classList.remove('is-visible'), 2400);
  };
  [copy, primaryCopy].filter(Boolean).forEach(button => button.addEventListener('click', copyAddress));
}
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-header nav a').forEach(a => { if (a.getAttribute('href') === currentPage) a.setAttribute('aria-current','page'); });
