function renderTransferCase(root, project) {
  root.classList.add('transfer-case');
  const el = (tag, cls, text) => { const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n; };
  const intro=el('div','case-overview');
  [['핵심 기여','골든노트 정의 · Agent 구성 · 파일럿 운영'],['담당 범위',project[5]]].forEach(([label,value])=>{const block=el('div','');block.append(el('h2','',label),el('p','',value));intro.append(block);});
  root.append(intro);
  const metrics=el('ul','detail-metrics');projectDetails[1].summary.forEach(t=>metrics.append(el('li','',t)));root.append(metrics);
  const nav=el('nav','case-nav');nav.setAttribute('aria-label','프로젝트 목차');
  const names=['해결해야 했던 문제','내가 내린 판단','구현과 검증','결과와 배운 점'];
  names.forEach((name,i)=>{const a=el('a','',`0${i+1} ${name}`);a.href='#case-'+(i+1);nav.append(a);});root.append(nav);
  const sections=projectDetails[1].sections;
  const figure=(data,parent)=>{const f=el('figure','project-figure');const viewport=el('div','figure-viewport');if(data.wide){viewport.classList.add('figure-wide');viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',data.title+'，좌우 스크롤');}const img=el('img','');img.src=data.src;img.alt=data.alt;img.loading='lazy';viewport.append(img);const caption=el('figcaption','',data.caption);const a=el('a','figure-enlarge','이미지 크게 보기 ↗');a.href=data.src;a.target='_blank';a.rel='noopener';f.append(viewport,caption,a);parent.append(f);};
  const figures=projectFigures[1]||[];
  names.forEach((name,i)=>{const section=el('section','detail-section case-section');section.id='case-'+(i+1);section.append(el('p','case-number',`0${i+1}`),el('h2','',name));
    const entries=[[sections[0]],[sections[1],sections[2]],[sections[3]],[sections[4]]][i];
    entries.forEach(([title,text])=>{if(entries.length>1)section.append(el('h3','',title));section.append(el('p','',text));});
    if(i===0&&figures[0])figure(figures[0],section);
    if(i===1&&figures[1])figure(figures[1],section);
    if(i===2&&figures[2])figure(figures[2],section);
    root.append(section);
  });
  const related=el('a','case-related','관련 프로젝트 · 환자 맞춤형 AI 의무기록 요약 서비스 →');related.href='project.html?id=2';root.append(related);
}

function renderClinicalResearch(root, content) {
  root.classList.add('clinical-detail');
  const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text) node.textContent = text; return node; };
  const section = key => { const node = el('section', 'detail-section'); node.id = 'clinical-' + key; node.append(el('h2', '', content.labels[key])); root.append(node); return node; };
  const list = (items, cls = '') => { const ul = el('ul', cls); items.forEach(text => ul.append(el('li', '', text))); return ul; };
  const safeLink = url => { try { return new URL(url).protocol === 'https:'; } catch { return false; } };
  const overview = section('overview'); overview.append(el('p', '', content.overview));
  const facts = el('dl', 'clinical-facts'); content.facts.forEach(([key,value]) => { const group = el('div'); group.append(el('dt', '', key),el('dd', '', value));facts.append(group); }); overview.append(facts);
  const glance = section('glance'); const metrics = el('ul', 'detail-metrics clinical-metrics'); content.metrics.forEach(([value,label]) => { const item = el('li'); item.append(el('strong','',value),el('span','',label)); metrics.append(item); }); glance.append(metrics);
  const portfolio = section('portfolio'); const table = el('table', 'clinical-studies'); table.append(el('caption','',content.labels.tableCaption));
  const showReferences = content.studies.some(study => study.referenceUrl && safeLink(study.referenceUrl));
  const headers = content.labels.columns.slice(0,showReferences ? 7 : 6); const thead = el('thead'); const hr = el('tr'); headers.forEach(label => { const th = el('th','',label); th.scope = 'col'; hr.append(th); }); thead.append(hr); table.append(thead);
  const tbody = el('tbody');
  content.studies.forEach((study,index) => {
    const row = el('tr', 'clinical-study-row'); const name = el('th');name.scope='row';
    const toggle = el('button', 'clinical-study-toggle', study.studyName); toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','study-detail-'+index);
    const toggleText = el('span', '',content.labels.expand+' +'); toggle.append(toggleText);name.append(toggle);row.append(name);
    const typePhase = study.studyName === 'KISQALI PMS' ? '국내 시판 후 조사 (PMS)' : [study.phase,study.studyType].filter(Boolean).join(' · ');
    const markerText = [study.biomarkers.join(', '),study.diagnosticTechnology,study.molecularSubtype].filter(Boolean).join(' · ');
    [typePhase, study.patientPopulation, study.investigationalTreatment, markerText, study.sponsor].forEach((value,i) => { const td=el('td','',value);td.dataset.label=headers[i+1];if(!value)td.classList.add('clinical-empty-cell');row.append(td); });
    if(showReferences) { const td=el('td');td.dataset.label=headers[6]; if(study.referenceUrl && safeLink(study.referenceUrl)){const a=el('a','',content.labels.reference);a.href=study.referenceUrl;a.target='_blank';a.rel='noopener noreferrer';td.append(a);}else td.classList.add('clinical-empty-cell');row.append(td); }
    const expanded=el('tr','clinical-study-expanded');expanded.id='study-detail-'+index;expanded.hidden=true;
    const cell=el('td');cell.colSpan=headers.length; const panel=el('div','clinical-study-panel');const dl=el('dl','clinical-study-facts');
    const values=[['fullTitle',study.fullStudyTitle],['objective',study.studyObjective],['treatment',study.investigationalTreatment],['comparator',study.comparator],['modality',study.therapeuticModality.join(' · ')],['biomarkers',study.biomarkers.join(' · ')],['targets',study.therapeuticTargets.join(' · ')],['technology',study.diagnosticTechnology],['subtype',study.molecularSubtype],['scope',study.studyScope],['group',study.researchGroup]];
    values.forEach(([key,value])=> {if(!value)return;const group=el('div');group.append(el('dt','',content.labels[key]),el('dd','',value));dl.append(group);});panel.append(dl);
    if(content.notes[study.studyName])panel.append(el('p','clinical-study-note',content.notes[study.studyName]));
    const publications=study.publications.filter(item=>item.title && safeLink(item.url));
    if(publications.length){panel.append(el('h3','',content.labels.publications));const ul=el('ul');publications.forEach(item=>{const li=el('li');const a=el('a','',item.title);a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li);});panel.append(ul);}
    cell.append(panel);expanded.append(cell);toggle.addEventListener('click',()=>{expanded.hidden=!expanded.hidden;toggle.setAttribute('aria-expanded',String(!expanded.hidden));toggleText.textContent=expanded.hidden?content.labels.expand+' +':content.labels.collapse+' −';});tbody.append(row,expanded);
  });
  table.append(tbody);portfolio.append(table);
  const responsibilities=section('responsibilities');
  const duties=el('table','clinical-duties');duties.setAttribute('aria-labelledby','clinical-duties-heading');responsibilities.querySelector('h2').id='clinical-duties-heading';
  const dutiesBody=el('tbody');
  content.responsibilities.forEach(([english,korean,summary])=>{
    const row=el('tr');const name=el('th');name.scope='row';name.append(el('span','clinical-duty-name',english),el('span','clinical-duty-translation',korean));
    row.append(name,el('td','',summary));dutiesBody.append(row);
  });duties.append(dutiesBody);responsibilities.append(duties);
  const knowledge=section('knowledge');knowledge.append(el('p','clinical-knowledge-intro',content.knowledgeIntro));const domains=el('div','clinical-domains');content.knowledge.forEach(([title,tags,description])=>{const article=el('article');article.append(el('h3','',title),list(tags,'clinical-tags'),el('p','',description));domains.append(article);});knowledge.append(domains);
  const takeaways=section('takeaways');content.takeaways.forEach(text=>takeaways.append(el('p','',text)));
}

function renderCommercialProject(root, content) {
  root.classList.add('commercial-detail');
  const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; };
  const section = (key) => { const node = el('section', 'detail-section'); node.id = 'commercial-' + key; node.append(el('h2', '', content.labels[key])); root.append(node); return node; };
  const list = (items, className = '') => { const ul = el('ul', className); items.forEach(text => ul.append(el('li', '', text))); return ul; };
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
  const areas = el('div', 'commercial-strategy-rows');
  content.strategy.forEach(area => {
    const article = el('article', 'commercial-strategy-row');
    const copy = el('div', 'commercial-strategy-copy');copy.append(el('p', '', area.summary));
    if (area.events) copy.append(el('p', 'commercial-event-line', area.events.join(' · ')));
    article.append(el('h3', '', area.title),copy);areas.append(article);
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
  content.deliverables.filter(item => item.key !== 'patient-communications' || item.serviceReferral === true).forEach(item => {
    const figure = el('figure', 'commercial-deliverable');
    if (item.src) {
      const button = el('button', 'commercial-image-trigger'); button.type = 'button'; button.setAttribute('aria-label', item.title + ' ' + content.labels.enlarge);
      const image = el('img'); image.src = item.src; image.alt = item.title; image.loading = 'lazy'; button.append(image);
      button.addEventListener('click', () => { enlargedImage.src = item.src; enlargedImage.alt = item.title; enlargedCaption.textContent = item.title; dialog.showModal(); }); figure.append(button);
    } else {
      const visual = el('div', 'commercial-type-visual', item.type); figure.append(visual);
    }
    const caption = el('figcaption'); if (item.src) caption.append(el('p', 'commercial-deliverable-type', item.type)); caption.append(el('h3', '', item.title));
    if (item.reconstructed) caption.append(el('p', 'commercial-reconstructed', content.labels.reconstructed));
    figure.append(caption); gallery.append(figure);
  });
  deliverables.append(gallery); root.append(dialog);
  const takeaways = section('takeaways'); content.takeaways.forEach(text => takeaways.append(el('p', '', text)));
}

const grid = document.querySelector('#project-grid');
const categories = ['전체', ...new Set(projects.map(project => project[0]))];
function card(project, index) {
  const [category, period, title, description, result] = project;
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.category = category;
  const visual = document.createElement('div');
  visual.className = 'project-visual';
  if (index === 5) {
    visual.classList.add('clinical-thumbnail');
    const eyebrow = document.createElement('span'); eyebrow.textContent = clinicalResearch.thumbnailTitle;
    const title = document.createElement('strong'); title.textContent = '유방암 임상연구 8건';
    const counts = document.createElement('ul'); counts.className = 'clinical-thumbnail-counts';
    ['글로벌 Phase III 연구 3건', '연구자 주도 연구 4건', '시판 후 조사 1건'].forEach(text => {const li=document.createElement('li');li.textContent=text;counts.append(li);});
    const keywords = document.createElement('small');keywords.textContent=clinicalResearch.keywords.join(' · ');
    visual.append(eyebrow,title,counts,keywords);
  } else if (index === 3 && commercialProject.thumbnail.src) {
    const image = document.createElement('img'); image.src = commercialProject.thumbnail.src; image.alt = commercialProject.thumbnail.alt; visual.append(image);
  } else {
    visual.innerHTML = index === 3 ? '<span>제품 마케팅 · 현장 활동</span><small>산출물 이미지 준비 중</small>' : '<span>실제 산출물 업로드</span><small>공개 가능한 자료만 사용합니다.</small>';
  }
  article.append(visual);
  for (const [className, text, tag] of [['category', category, 'p'], ['period', period, 'p'], ['', title, 'h3'], ['description', description, 'p'], ['result', result, 'p']]) {
    const el = document.createElement(tag); el.className = className; el.textContent = text; article.append(el);
    if (index === 5 && className === 'period') { const role = document.createElement('p'); role.className = 'period'; role.textContent = 'Clinical Research Coordinator (CRC)'; article.append(role); }
    if ((index === 3 || index === 5) && tag === 'h3') { const english = document.createElement('p'); english.className = 'commercial-card-english'; english.textContent = index === 5 ? clinicalResearch.englishTitle : commercialProject.englishTitle; article.append(english); }
  }
  const link = document.createElement('a');
  link.className = 'detail-link'; link.href = `project.html?id=${index + 1}`;
  link.textContent = '자세히 보기 →'; link.setAttribute('aria-label', `${title} 자세히 보기`);
  article.append(link); return article;
}
// Work uses a compact, single-link card; Home keeps its existing presentation.
function workCard(project, index) {
  const [category, period, title, description, result] = project;
  const card = document.createElement('a');
  card.className = 'project-card work-project-card';
  card.dataset.category = category;
  card.href = `project.html?id=${index + 1}`;
  const add = (tag, cls, text, parent = card) => {
    const node = document.createElement(tag); node.className = cls; node.textContent = text; parent.append(node); return node;
  };
  const visual = add('div', 'project-visual work-thumbnail', '');
  visual.setAttribute('aria-hidden', 'true');
  if (index === 3 && commercialProject.thumbnail.src) {
    const image = document.createElement('img'); image.src = commercialProject.thumbnail.src; image.alt = ''; image.loading = 'lazy'; visual.append(image);
  } else {
    add('span', 'work-thumbnail-label', category, visual);
    const thumbnailCopy = [
      ['60–90분 → 5–10분', '의무기록 검토 시간'],
      ['의료정보 → 환자의 언어', '환자 맞춤형 의무기록 요약'],
      ['40% → 60%', '서비스 등록률'],
      ['의료진과 제품을 연결', 'HCP Engagement & Product Marketing'],
      ['30분 → 5분', '상담 피드백 작성 시간'],
      ['8 Studies', '유방암 임상연구 운영']
    ][index];
    add('strong', 'work-thumbnail-title', thumbnailCopy[0], visual);
    add('span', 'work-thumbnail-caption', thumbnailCopy[1], visual);
  }
  add('p', 'work-card-meta', `${period.split(' · ')[0]} · ${category}`);
  add('h2', 'work-card-title', title);
  add('p', 'work-card-summary', result || description);
  add('span', 'detail-link', '자세히 보기 →');
  return card;
}
if (grid) {
  const featured = grid.dataset.featured?.split(',').map(Number);
  if (featured) grid.classList.add('featured-project-grid');
  projects.forEach((project, index) => {
    if (!featured || featured.includes(index + 1)) grid.append(workCard(project, index));
  });
}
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
    if (id === 1) {
      renderTransferCase(detail, project);
    } else if (id === 4) {
      renderCommercialProject(detail, commercialProject);
    } else if (id === 6) {
      renderClinicalResearch(detail, clinicalResearch);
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
// KR editorial convention: English headings, Korean copy and metadata labels.
if (detail) {
  const headingLabels = {
    '핵심 기여':'Key Contributions', '담당 범위':'Scope',
    '해결해야 했던 문제':'The Problem', '내가 내린 판단':'Key Decisions',
    '구현과 검증':'Implementation & Validation', '결과와 배운 점':'Outcomes & Learnings',
    '담당 업무 및 기여':'Responsibilities', '주요 성과':'Outcomes',
    '문제 발견':'The Problem', '문제 정의':'The Problem',
    '가설과 요약 기준':'Hypothesis & Summary Criteria', 'AI Agent 설계':'AI Agent Design',
    '2단계 파일럿':'Two-stage Pilot', '성과':'Outcomes',
    '가설과 MVP 기획':'Hypothesis & MVP', 'PDF에서 인앱 서비스로':'From PDF to In-app',
    '성과와 사용자 반응':'Outcomes & Feedback', '가설':'Hypothesis', '실행':'Execution',
    '서비스 흐름':'Service Flow', '골든노트 · 요약 기준':'Golden Notes',
    '교수님용 Web 프로토타입':'Web Prototype', '서비스 산출물':'Deliverables',
    '상담 서비스 운영 흐름':'Service Operations Flow', '상담 QA 리포트':'Consultation QA Report',
    '주요 참여 학술대회':'Selected Congresses',
    '의료진 세분화 및 Engagement 전략 도식':'HCP Engagement Strategy',
    '의료진 대상 제품 브로슈어':'HCP Product Brochure', '학술대회 현장 사진':'Congress Activities',
    '학회 전시 자료':'Exhibition Materials', '영업 교육 자료':'Sales Training Materials',
    '환자 대상 서비스 소개 인포그래픽 및 카드뉴스':'Patient Communications',
    '공개 논문·연구 자료':'Publications & References'
  };
  detail.querySelectorAll('h2,h3,h4').forEach(heading => {
    const label = heading.textContent.trim();
    if (headingLabels[label]) heading.textContent = headingLabels[label];
  });
  detail.querySelectorAll('.case-number').forEach(number => number.remove());
  detail.querySelectorAll(':scope > .detail-section').forEach((section,index) => {
    const heading = section.querySelector(':scope > h2');
    if (!heading) return;
    const number = document.createElement('span'); number.className = 'detail-section-number';
    number.textContent = String(index + 1).padStart(2,'0');
    const title = document.createElement('span'); title.className = 'detail-section-title'; title.textContent = heading.textContent;
    heading.replaceChildren(number,title); heading.classList.add('detail-editorial-heading');
  });
  const factLabels = {'Company':'회사','Organization':'소속','Role':'역할','Domain':'분야','Scope':'담당 범위','Period':'기간','Therapeutic Area':'질환 영역'};
  detail.querySelectorAll('.clinical-facts dt,.commercial-facts dt').forEach(term => {
    if (factLabels[term.textContent]) term.textContent = factLabels[term.textContent];
  });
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

// Keep navigation on the current release when older HTML remains in browser cache.
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  const target = new URL(href, location.href);
  if (target.origin === location.origin && target.pathname.endsWith('.html')) {
    target.searchParams.set('v', '20261208-release3');
    link.setAttribute('href', target.pathname.split('/').pop() + target.search + target.hash);
  }
});
