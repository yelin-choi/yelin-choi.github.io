// Shared static-site project detail components. No framework or generated assets.
function projectNode(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function projectList(items, className = '') {
  const list = projectNode('ul', className);
  items.forEach(text => list.append(projectNode('li', '', text)));
  return list;
}
function safeProjectLink(url) {
  try { return new URL(url).protocol === 'https:'; } catch { return false; }
}

function renderProjectClinicalTrials(parent) {
  const content = clinicalResearch, el = projectNode, list = projectList, safeLink = safeProjectLink;
  const table = el('table', 'clinical-studies'); table.append(el('caption','',content.labels.tableCaption+' 프로젝트 목록의 8 Studies·바이오마커 그래픽은 연구 경험을 요약한 개념 그래픽입니다.'));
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
  table.append(tbody);parent.append(table);
}

function renderProjectClinicalDuties(parent) {
  const content = clinicalResearch, el = projectNode, list = projectList, safeLink = safeProjectLink;
  const duties=el('table','clinical-duties');duties.setAttribute('aria-labelledby','clinical-duties-heading');parent.querySelector('h2').id='clinical-duties-heading';
  const dutiesBody=el('tbody');
  content.responsibilities.forEach(([english,korean,summary])=>{
    const row=el('tr');const name=el('th');name.scope='row';name.append(el('span','clinical-duty-name',english),el('span','clinical-duty-translation',korean));
    row.append(name,el('td','',summary));dutiesBody.append(row);
  });duties.append(dutiesBody);parent.append(duties);
}

function renderProjectClinicalKnowledge(parent) {
  const content = clinicalResearch, el = projectNode, list = projectList, safeLink = safeProjectLink;
  const knowledge=parent;knowledge.append(el('p','clinical-knowledge-intro',content.knowledgeIntro));const domains=el('div','clinical-domains');content.knowledge.forEach(([title,tags,description])=>{const article=el('article');article.append(el('h3','',title),el('p','clinical-domain-description',description),el('p','clinical-domain-keywords',tags.join(' · ')));domains.append(article);});knowledge.append(domains);
}

function createProjectLightbox(root) {
  const dialog = projectNode('dialog', 'project-lightbox');
  dialog.setAttribute('aria-label', '산출물 이미지 확대');
  const close = projectNode('button', 'button', '닫기'); close.type = 'button';
  const image = projectNode('img');
  const caption = projectNode('p');
  const imageFrame = projectNode('div', 'lightbox-image-frame'); imageFrame.append(image);
  dialog.append(close, imageFrame, caption);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  root.append(dialog);
  return {
    show(item) {
      imageFrame.classList.toggle('is-rotated', Boolean(item.rotateForDisplay));
      image.src = item.src; image.alt = item.alt || item.title;
      caption.textContent = item.caption || item.description || item.title;
      dialog.showModal();
    }
  };
}

function renderProjectFigure(parent, item, lightbox, gallery = false) {
  const figure = projectNode('figure', gallery ? 'project-figure project-gallery-figure' : 'project-figure');
  const viewport = projectNode('div', 'figure-viewport');
  if (item.wide && !gallery) {
    viewport.classList.add('figure-wide'); viewport.tabIndex = 0;
    viewport.setAttribute('role','region');
    viewport.setAttribute('aria-label', item.title + ' 이미지, 좌우로 스크롤할 수 있습니다');
  }
  const button = projectNode('button', 'project-image-button'); button.type = 'button';
  button.setAttribute('aria-label', item.title + ' 이미지 확대');
  const image = projectNode('img'); image.src = item.src; image.alt = item.alt || item.title; image.loading = 'lazy';
  if (item.rotateForDisplay) button.classList.add('is-rotated');
  button.append(image); button.addEventListener('click', () => lightbox.show(item));
  viewport.append(button); figure.append(viewport);
  const caption = projectNode('figcaption');
  if (gallery) {
    caption.append(projectNode('p','project-caption-type',item.type),projectNode('h3','',item.title));
  }
  if (item.caption || item.description) caption.append(projectNode('p','',item.caption || item.description));
  if (item.reconstructed) caption.append(projectNode('p','project-caption-type','Reconstructed Sample'));
  const original = projectNode('a','figure-enlarge','이미지 크게 보기 ↗');
  original.href = item.src; original.target = '_blank'; original.rel = 'noopener';
  original.setAttribute('aria-label',item.title+' 원본 이미지 크게 보기 (새 탭)');
  if (!gallery) caption.append(original);
  figure.append(caption);
  if (item.wide && !gallery) figure.append(projectNode('p','figure-hint','이미지를 좌우로 밀어 전체 흐름을 볼 수 있어요.'));
  parent.append(figure);
}

// Patient-summary implementation: reuse source artifacts without repeating the home screen.
function renderPatientImplementation(parent, data, lightbox) {
  const el = projectNode;
  parent.classList.add('patient-implementation');
  const figure = (host, item, className = '') => {
    const wrap = el('figure', 'patient-artifact ' + className);
    const button = el('button', 'patient-artifact-button'); button.type = 'button';
    button.setAttribute('aria-label', item.title + ' 원본 이미지 확대');
    const img = el('img'); img.src = item.src; img.alt = item.alt || item.title; img.loading = 'lazy';
    const icon = el('span', 'patient-expand', '⤢'); icon.setAttribute('aria-hidden', 'true');
    button.append(img, icon); button.addEventListener('click', () => lightbox.show(item));
    wrap.append(button);
    if (item.caption) wrap.append(el('figcaption', '', item.caption));
    host.append(wrap);
  };
  parent.append(el('h3', 'patient-implementation-headline', 'PDF로 시작해, 인앱 프로토타입으로 확장했습니다.'));
  (data.paragraphs || []).forEach(text => parent.append(el('p', 'patient-implementation-summary', text)));
  const evolution = el('div', 'patient-phase'); evolution.append(el('h3', '', 'Product Evolution'));
  const cards = el('div', 'patient-evolution-grid');
  [
    {step:'STEP 01', title:'PDF MVP', text:'약 500명에게 맞춤형 PDF 요약본 제공', src:'assets/patient-summary-pdf.png', caption:'기존 포트폴리오에 수록된 PDF 요약본 1.0입니다.'},
    {step:'STEP 02', title:'In-app Prototype', text:'사용자 피드백을 반영한 인앱 확장', src:'assets/patient-summary/prototype-home.png', caption:'NEED에서 제작한 실제 홈 프로토타입입니다. 기존 화면 자료에서 발췌했습니다.'}
  ].forEach(item => {
    const card = el('article', 'patient-evolution-card');
    card.append(el('p', 'patient-step', item.step), el('h4', '', item.title), el('p', 'patient-step-value', item.text));
    figure(card, item, 'patient-evolution-artifact'); cards.append(card);
  });
  evolution.append(cards); parent.append(evolution);
  const design = data.blocks.find(block => block.title === 'Screen Design');
  const screen = el('div', 'patient-phase'); screen.append(el('h3', '', design.title), el('p', '', design.text));
  const flow = el('ol', 'patient-user-flow');
  ['홈', '치료 타임라인', '치료 경과 상세'].forEach((label, i) => {
    const item = el('li'); item.append(el('span', '', '0' + (i + 1)), el('strong', '', label)); flow.append(item);
  });
  screen.append(flow);
  figure(screen, {...design.figures[0], src:'assets/patient-summary/prototype-flow.png', alt:'치료 타임라인과 치료 경과 상세·용어 풀이 및 기존 기능 정의. 홈 화면은 상단 Product Evolution에 표시됩니다.'});
  parent.append(screen);
  const specs = data.blocks.find(block => block.title === 'Screen Specifications');
  const specification = el('div', 'patient-phase'); specification.append(el('h3', '', specs.title), el('p', '', specs.text));
  const disclosure = el('details', 'patient-specifications');
  const summary = el('summary');
  summary.append(el('span', 'patient-spec-label', '화면설계서 · 기능명세 및 예외 정책'));
  const preview = el('img', 'patient-spec-preview'); preview.src = specs.figures[0].src; preview.alt = '화면설계서 미리보기'; preview.loading = 'lazy';
  summary.append(preview, el('span', 'patient-spec-toggle', '펼쳐보기 / 접기'));
  disclosure.append(summary); figure(disclosure, specs.figures[0]);
  specification.append(disclosure, el('p', 'patient-source-note', specs.figures[0].caption)); parent.append(specification);
}

function renderProjectCommercialStrategy(parent, items) {
  const rows = projectNode('div','commercial-strategy-rows');
  items.forEach(item => {
    const row = projectNode('article','commercial-strategy-row');
    const copy = projectNode('div','commercial-strategy-copy'); copy.append(projectNode('p','',item.summary));
    if (item.events) copy.append(projectNode('p','commercial-event-line',item.events.join(' · ')));
    row.append(projectNode('h3','',item.title),copy); rows.append(row);
  });
  parent.append(rows);
}

function renderProjectDeliverables(parent, items, lightbox) {
  const titles = {
    'hcp-segmentation':'HCP Engagement Strategy', 'hcp-brochure':'HCP Product Brochure',
    'medical-congress':'Congress Activities', 'congress-exhibition':'Exhibition Materials',
    'sales-enablement':'Sales Training Materials', 'patient-communications':'Patient Communications'
  };
  const visible = items.filter(item => item.key !== 'patient-communications' || item.serviceReferral === true);
  const images = visible.filter(item => item.src);
  if (images.length) {
    const gallery = projectNode('div','project-deliverable-gallery');
    images.forEach(item => renderProjectFigure(gallery,{...item,title:item.englishTitle || titles[item.key] || item.title},lightbox,true));
    parent.append(gallery);
  }
  const references = visible.filter(item => !item.src);
  if (references.length) {
    const list = projectNode('ul','project-deliverable-index');
    references.forEach(item => {
      const li = projectNode('li');
      li.append(projectNode('span','project-caption-type',item.type),projectNode('h3','',titles[item.key] || item.title));
      list.append(li);
    }); parent.append(list);
  }
}

function renderPortfolioProject(root, page) {
  const el = projectNode;
  root.classList.add('project-system');
  if (page.id === 3) {
    root.classList.add('operations-case');
    const palette=document.createElementNS('http://www.w3.org/2000/svg','svg');
    palette.setAttribute('aria-hidden','true');palette.setAttribute('width','0');palette.setAttribute('height','0');palette.style.position='absolute';
    palette.innerHTML='<defs><filter id="operations-brand-colors" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".87 0 0 0 .13 0 .694 0 0 .306 0 0 .77 0 .23 0 0 0 1 0"/></filter></defs>';
    root.append(palette);
  }
  if (page.type === 'clinical') root.classList.add('clinical-detail');
  if (page.type === 'commercial') root.classList.add('commercial-detail');
  document.title = page.header.title + ' | 최예린 · Yelin Choi';
  const back = el('a','back-link','← 전체 프로젝트'); back.href = 'work.html'; root.append(back);
  const header = el('header','project-header');
  header.append(el('p','eyebrow',page.header.category),el('h1','',page.header.title));
  const meta = el('dl','project-header-meta');
  [['소속',page.header.organization],['수행 기간',page.header.period]].forEach(([label,value]) => {
    const group = el('div'); group.append(el('dt','',label),el('dd','',value)); meta.append(group);
  });
  header.append(meta,el('p','project-lead',page.header.lead)); root.append(header);
  const sections = [
    {key:'overview',title:'Overview',kind:'overview'},
    {key:'highlights',title:'Key Highlights',kind:'highlights'},
    ...page.sections,
    {key:'takeaways',title:'Key Takeaways',paragraphs:page.takeaways}
  ];
  const sectionId = key => {
    if (page.id === 6) return 'clinical-' + ({highlights:'glance',trials:'portfolio'}[key] || key);
    if (page.id === 4) return 'commercial-' + (key === 'highlights' ? 'contributions' : key);
    if (page.id === 1 && ['problem','decisions','implementation','outcomes'].includes(key)) return 'case-' + ({problem:1,decisions:2,implementation:3,outcomes:4}[key]);
    return 'project-' + page.id + '-' + key;
  };
  const lightbox = createProjectLightbox(root);
  const content = el('div','project-content'); root.insertBefore(content,root.querySelector('dialog'));
  sections.forEach((data,index) => {
    const section = el('section','detail-section'); section.id = sectionId(data.key);
    const heading = el('h2','detail-editorial-heading'); heading.id = section.id + '-heading';
    heading.append(el('span','detail-section-number',String(index+1).padStart(2,'0')),el('span','detail-section-title',data.title));
    section.append(heading);
    if (page.id === 1) {
      renderTransferCaseSection(section,data.key,page,lightbox);
    } else if (data.kind === 'overview') {
      page.overview.forEach(text => section.append(el('p','',text)));
      const facts = el('dl','project-overview-facts');
      page.facts.forEach(([label,value]) => { const group = el('div'); group.append(el('dt','',label),el('dd','',value)); facts.append(group); }); section.append(facts);
    } else if (data.kind === 'highlights') {
      const metrics = el('ul','project-highlights'); metrics.style.setProperty('--highlight-count',page.highlights.length);
      page.highlights.forEach(item => {
        const li = el('li'); const value = el('strong','project-highlight-value',item.value);
        if (item.value.length > 12) value.classList.add('is-long');
        li.append(value,el('span','project-highlight-label',item.label));
        if (item.note) li.append(el('span','project-highlight-note',item.note)); metrics.append(li);
      }); section.append(metrics);
      if (page.highlightNote) section.append(el('p','project-highlight-context',page.highlightNote));
    } else if (data.kind === 'clinical-trials') renderProjectClinicalTrials(section);
    else if (data.kind === 'clinical-responsibilities') renderProjectClinicalDuties(section);
    else if (data.kind === 'clinical-knowledge') renderProjectClinicalKnowledge(section);
    else if (data.kind === 'patient-implementation') renderPatientImplementation(section,data,lightbox);
    else if (data.kind === 'commercial-strategy') renderProjectCommercialStrategy(section,data.items);
    else if (data.kind === 'commercial-deliverables') renderProjectDeliverables(section,data.items,lightbox);
    else {
      (data.paragraphs || []).forEach(text => section.append(el('p','',text)));
      (data.blocks || []).forEach(block => { section.append(el('h3','',block.title),el('p','',block.text)); (block.figures || []).forEach(item => renderProjectFigure(section,item,lightbox)); });
      (data.figures || []).filter(Boolean).forEach(item => renderProjectFigure(section,item,lightbox));
      if (data.feedback?.length) {
        const feedback = el('div','project-user-feedback');
        feedback.append(el('p','feedback-eyebrow','User Feedback'),el('h3','feedback-heading','환자들이 경험한 변화'));
        const cards=el('div','feedback-grid');
        data.feedback.forEach((item,index) => {
          const card = el('article','feedback-card');
          const avatar=el('div','feedback-avatar',String.fromCharCode(65+index));avatar.setAttribute('aria-hidden','true');
          const content=el('div','feedback-message');
          content.append(el('h4','feedback-user','사용자 '+String.fromCharCode(65+index)));
          const bubble=el('div','feedback-bubble');
          bubble.append(el('p','feedback-value',item.value),el('p','feedback-insight',item.insight));
          content.append(bubble);card.append(avatar,content);cards.append(card);
        });
        feedback.append(cards,el('p','feedback-note','기존 사용자 피드백을 익명화해 정리한 인사이트입니다. 직접 인용이 아닙니다.'));
        section.append(feedback);
      }
    }
    content.append(section);
    if (data.key === 'highlights' && sections.length >= 6) {
      const nav = el('nav','project-section-nav'); nav.setAttribute('aria-label','프로젝트 목차');
      sections.forEach((item,i) => { const a=el('a','',String(i+1).padStart(2,'0')+' '+item.title);a.href='#'+sectionId(item.key);nav.append(a); }); content.append(nav);
    }
  });
  if (page.id === 1) enhanceTransferCase(root,header,lightbox);
  const nextId = page.id % projects.length + 1;
  const nextProject = projects[nextId - 1];
  if (page.related?.some(item => item.id !== nextId)) {
    const related = el('aside','project-related'); related.setAttribute('aria-label','관련 프로젝트');
    page.related.filter(item => item.id !== nextId).forEach(item => {const a=el('a','', '관련 프로젝트 · '+item.label+' →');a.href='project.html?id='+item.id;related.append(a);});content.append(related);
  }
  const navigation = el('nav','project-navigation'); navigation.setAttribute('aria-label','프로젝트 탐색');
  const all = el('a','project-navigation-all','← 전체 프로젝트'); all.href='work.html';
  navigation.append(all);
  if (nextProject) {
    const next = el('a','project-navigation-next'); next.href='project.html?id='+nextId;
    const title=el('span','project-next-title');
    const arrow=el('span','project-next-arrow','→');arrow.setAttribute('aria-hidden','true');
    title.append(el('span','',nextProject[2]),arrow);
    next.append(el('span','project-next-label','NEXT PROJECT'),title);navigation.append(next);
  }
  content.append(navigation);
}
