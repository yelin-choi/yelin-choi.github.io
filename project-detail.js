// Shared static-site project detail components. No framework or generated assets.
function projectNode(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = portfolioText(text);
  return node;
}
function projectList(items, className = '') {
  const list = projectNode('ul', className);
  items.forEach(text => list.append(projectNode('li', '', text)));
  return list;
}
function projectSubheading(title,index,tag='h3') {
  const heading=projectNode(tag,'project-subheading');
  heading.append(projectNode('span','project-subheading-number',(['❶','❷','❸','❹','❺','❻','❼','❽','❾','❿'][index]||String(index+1))),projectNode('span','',title));
  return heading;
}
function renderProjectHighlights(parent,items) {
  const metrics=projectNode('ul','project-highlights project-highlights-'+Math.min(items.length,4));
  if(items.some(item=>item.value.length>8))metrics.classList.add('project-highlights-has-long-value');
  items.forEach(item=>{
    const li=projectNode('li');li.append(projectNode('strong','project-highlight-value',item.value),projectNode('span','project-highlight-label',item.label));
    if(item.note)li.append(projectNode('span','project-highlight-note',item.note));metrics.append(li);
  });parent.append(metrics);
}
function safeProjectLink(url) {
  try { return new URL(url).protocol === 'https:'; } catch { return false; }
}

function renderProjectClinicalTrials(parent) {
  const content = clinicalResearch, el = projectNode, list = projectList, safeLink = safeProjectLink;
  const table = el('table', 'clinical-studies');table.setAttribute('aria-label',content.labels.portfolio);
  const showReferences = content.studies.some(study => study.referenceUrl && safeLink(study.referenceUrl));
  const headers = content.labels.columns.slice(0,showReferences ? 7 : 6); headers[1]='단계 / 유형';headers[3]='연구 대상 치료제'; const thead = el('thead'); const hr = el('tr'); headers.forEach(label => { const th = el('th','',label); th.scope = 'col'; hr.append(th); }); thead.append(hr); table.append(thead);
  const tbody = el('tbody');
  content.studies.forEach((study,index) => {
    const row = el('tr', 'clinical-study-row'); const name = el('th');name.scope='row';
    const toggle = el('button', 'clinical-study-toggle', study.studyName); toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','study-detail-'+index);
    name.append(toggle);row.append(name);
    const abbreviation=study.studyType.match(/\(([^)]+)\)/)?.[1]||study.studyType;
    const typeCell=el('td','clinical-type-cell');typeCell.dataset.label=headers[1];
    typeCell.append(el('span','clinical-phase',[study.phase,study.studyName==='KISQALI PMS'?'국내 PMS':abbreviation].filter(Boolean).join(' · ')));row.append(typeCell);
    const populationLines=content.populationLines?.[index] || [
      ['ER+/HER2− 진행성 유방암','진행성 질환에 대한 전신치료 경험 없음'],
      ['HR+/HER2− 전이성 유방암 · ESR1 변이','1차 내분비치료·CDK4/6 억제제 병용 중 질병 진행 없이 변이 검출'],
      ['Stage I–III 삼중음성 유방암','선행 전신치료 후 수술 시 유방 또는 액와 림프절에 잔존 침윤암 확인'],
      ['HER2 양성 유방암 뇌전이','HER2 표적치료 이후 진행'],
      ['조기 유방암 · HER2-enriched','PAM50으로 분자 아형 확인'],
      ['유방암','국소 재발 고위험'],
      ['HR+ 전이성 유방암 · 고 TMB','Whole Exome Sequencing으로 확인'],
      []
    ][index];
    const population=el('td','clinical-population');population.dataset.label=headers[2];
    populationLines.forEach(text=>population.append(el('div','',text)));if(!populationLines.length)population.classList.add('clinical-empty-cell');row.append(population);
    const markerText=[...study.biomarkers,study.diagnosticTechnology,study.molecularSubtype].filter(Boolean).join(' · ');
    [study.investigationalTreatment,markerText,study.sponsor].forEach((value,i)=>{const td=el('td',i===1?'clinical-markers':'',value);td.dataset.label=headers[i+3];if(!value)td.classList.add('clinical-empty-cell');row.append(td);});
    const chevron=el('span','clinical-chevron','⌄');chevron.setAttribute('aria-hidden','true');row.lastElementChild.append(chevron);
    if(showReferences) { const td=el('td');td.dataset.label=headers[6]; if(study.referenceUrl && safeLink(study.referenceUrl)){const a=el('a','',content.labels.reference);a.href=study.referenceUrl;a.target='_blank';a.rel='noopener noreferrer';td.append(a);}else td.classList.add('clinical-empty-cell');row.append(td); }
    const expanded=el('tr','clinical-study-expanded');expanded.id='study-detail-'+index;expanded.hidden=true;
    const cell=el('td');cell.colSpan=headers.length; const panel=el('div','clinical-study-panel');const dl=el('dl','clinical-study-facts');
    const values=[['fullTitle',study.fullStudyTitle],['typePhase',[study.phase,study.studyType].filter(Boolean).join(' · ')],['population',study.patientPopulation],['sponsor',study.sponsor],['objective',study.studyObjective],['treatment',study.investigationalTreatment],['comparator',study.comparator],['modality',study.therapeuticModality.join(' · ')],['biomarkers',study.biomarkers.join(' · ')],['targets',study.therapeuticTargets.join(' · ')],['technology',study.diagnosticTechnology],['subtype',study.molecularSubtype],['scope',study.studyScope],['group',study.researchGroup]];
    values.forEach(([key,value])=> {if(!value)return;const group=el('div');group.append(el('dt','',content.labels[key]||({typePhase:headers[1],population:headers[2],sponsor:headers[5]})[key]),el('dd','',value));dl.append(group);});panel.append(dl);
    if(content.notes[study.studyName])panel.append(el('p','clinical-study-note',content.notes[study.studyName]));
    const publications=study.publications.filter(item=>item.title && safeLink(item.url));
    if(publications.length){panel.append(el('h3','',content.labels.publications));const ul=el('ul');publications.forEach(item=>{const li=el('li');const a=el('a','',item.title);a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li);});panel.append(ul);}
    cell.append(panel);expanded.append(cell);
    const toggleStudy=()=>{expanded.hidden=!expanded.hidden;toggle.setAttribute('aria-expanded',String(!expanded.hidden));row.classList.toggle('is-expanded',!expanded.hidden);};
    toggle.addEventListener('click',toggleStudy);
    row.addEventListener('click',event=>{if(!event.target.closest('button,a'))toggleStudy();});
    tbody.append(row,expanded);
  });
  table.append(tbody);parent.append(table);
  parent.append(el('p','clinical-trial-glossary','SIT: Sponsor-Initiated Trial · IIT: Investigator-Initiated Trial · PMS: Post-Marketing Surveillance · RCT: Randomized Controlled Trial'));
}

function renderProjectClinicalDuties(parent) {
  const el = projectNode;
  const duties=el('div','clinical-responsibility-grid');
  clinicalResearch.responsibilities.forEach(([english,korean,summary])=>{
    const article=el('article');article.append(el('h3','',english),el('p','',summary));duties.append(article);
  });parent.append(duties);
}

function renderProjectClinicalKnowledge(parent) {
  const content = clinicalResearch, el = projectNode, list = projectList, safeLink = safeProjectLink;
  const domains=el('div','clinical-domains');content.knowledge.forEach(([title,tags,description])=>{const article=el('article');article.append(el('h3','',title),el('p','clinical-domain-description',description),el('p','clinical-domain-keywords',tags.join(' · ')));domains.append(article);});parent.append(domains);
}

function createProjectLightbox(root) {
  const dialog = projectNode('dialog', 'project-lightbox');
  dialog.setAttribute('aria-label', portfolioText('산출물 이미지 확대'));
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
      image.src = item.src; image.alt = portfolioText(item.alt || item.title);
      caption.textContent = portfolioText(item.caption || item.description || item.title);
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
    viewport.setAttribute('aria-label', portfolioEnglish ? item.title+' image; scroll horizontally' : item.title + ' 이미지, 좌우로 스크롤할 수 있습니다');
  }
  const button = projectNode(item.expandable===false?'div':'button', 'project-image-button'+(item.expandable===false?' is-static':''));
  if(item.expandable!==false){button.type='button';button.setAttribute('aria-label',portfolioEnglish?'Enlarge '+portfolioText(item.title):item.title+' 이미지 확대');}
  const image = projectNode('img'); image.src = item.src; image.alt = portfolioText(item.alt || item.title); image.loading = 'lazy';
  if (item.rotateForDisplay) button.classList.add('is-rotated');
  const expand=projectNode('span','project-expand','⤢');expand.setAttribute('aria-hidden','true');
  button.append(image);
  if(item.expandable!==false){button.append(expand);button.addEventListener('click',()=>lightbox.show(item));}
  viewport.append(button); figure.append(viewport);
  const caption = projectNode('figcaption');
  if (gallery) {
    caption.append(projectNode('p','project-caption-type',item.type),projectNode('h3','',item.title));
  }
  if (item.caption || item.description) caption.append(projectNode('p','',item.caption || item.description));
  figure.append(caption);
  parent.append(figure);
}

// Patient-summary implementation: reuse source artifacts without repeating the home screen.
function renderPatientImplementation(parent, data, lightbox) {
  const el = projectNode;
  parent.classList.add('patient-implementation');
  const figure = (host, item, className = '') => {
    const wrap = el('figure', 'patient-artifact ' + className);
    const button = el('button', 'patient-artifact-button'); button.type = 'button';
    button.setAttribute('aria-label', portfolioEnglish?'Enlarge '+portfolioText(item.title):item.title + ' 원본 이미지 확대');
    const img = el('img'); img.src = item.src; img.alt = portfolioText(item.alt || item.title); img.loading = 'lazy';
    const icon = el('span', 'project-expand', '⤢'); icon.setAttribute('aria-hidden', 'true');
    button.append(img, icon); button.addEventListener('click', () => lightbox.show(item));
    wrap.append(button);
    if (item.caption) wrap.append(el('figcaption', '', item.caption));
    host.append(wrap);
  };
  (data.paragraphs || []).forEach(text => parent.append(el('p', 'patient-implementation-summary', text)));
  const evolution = el('div', 'project-work-area patient-phase'); evolution.append(el('h3', '', 'Product Evolution'));
  const cards = el('div', 'patient-evolution-grid');
  [
    {step:'STEP 01', title:'PDF MVP', text:'약 500명에게 맞춤형 PDF 요약본 제공', src:'assets/patient-summary-pdf.png', caption:'검사 결과와 치료 이력을 설명하는 환자용 PDF 요약본입니다.'},
    {step:'STEP 02', title:'In-app Prototype', text:'치료 기록 탐색을 위한 인앱 프로토타입', src:'assets/patient-summary/prototype-home.png', caption:'NEED에서 제작한 실제 홈 프로토타입입니다.'}
  ].forEach(item => {
    const card = el('article', 'patient-evolution-card');
    card.append(el('p', 'patient-step', item.step), el('h4', '', item.title), el('p', 'patient-step-value', item.text));
    figure(card, item, 'patient-evolution-artifact'); cards.append(card);
  });
  evolution.append(cards); parent.append(evolution);
  const design = data.blocks.find(block => block.title === 'Screen Design');
  const screen = el('div', 'project-work-area patient-phase'); screen.append(el('h3', '', design.title), el('p', '', design.text));
  const flow = el('ol', 'patient-user-flow');
  ['홈', '치료 타임라인', '치료 경과 상세'].forEach((label, i) => {
    const item = el('li'); item.append(el('span', '', '0' + (i + 1)), el('strong', '', label)); flow.append(item);
  });
  screen.append(flow);
  figure(screen, {...design.figures[0], src:'assets/patient-summary/prototype-flow.png', alt:'치료 타임라인과 치료 경과 상세·용어 풀이 및 기존 기능 정의. 홈 화면은 상단 Product Evolution에 표시됩니다.'});
  parent.append(screen);
  const specs = data.blocks.find(block => block.title === 'Screen Specifications');
  const specification = el('div', 'project-work-area patient-phase'); specification.append(el('h3', '', specs.title), el('p', '', specs.text));
  figure(specification,{...specs.figures[0],caption:''});parent.append(specification);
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

function renderIntegratedMarketing(parent, data, lightbox) {
  const el=projectNode;
  parent.classList.add('marketing-integrated');
  const rgb=getComputedStyle(document.documentElement).getPropertyValue('--brand').trim().match(/[a-f\d]{2}/gi).map(value=>parseInt(value,16)/255);
  const source=[1,36/255,75/255],delta=source[0]-source[1];
  const shifts=rgb.map((value,index)=>(value-source[index])/delta);
  const filter=document.createElementNS('http://www.w3.org/2000/svg','svg');
  filter.setAttribute('width','0');filter.setAttribute('height','0');filter.setAttribute('aria-hidden','true');filter.classList.add('project-palette');
  filter.innerHTML='<defs><filter id="marketing-strategy-teal" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+[1+shifts[0],-shifts[0],0,0,0,shifts[1],1-shifts[1],0,0,0,shifts[2],-shifts[2],1,0,0,0,0,0,1,0].join(' ')+'"/></filter></defs>';
  parent.append(filter);
  const assets=new Map(data.deliverables.map(item=>[item.key,item]));
  const groups=[['hcp-segmentation'],['hcp-brochure','hcp-demo'],[],['medical-congress','congress-exhibition','congress-team'],['sales-enablement']];
  const captions={'hcp-segmentation':'의료진 타깃 선정 및 단계별 접근 전략','hcp-brochure':'의료진 대상 제품 브로슈어','hcp-demo':'의료진 대상 웹 서비스 소개 영상','medical-congress':'Best of WCLC 2023 학술 세션 운영','congress-exhibition':'학회 전시 자료','congress-team':'학회 현장 활동','sales-enablement':'제품·세일즈 교육 자료'};
  const titles={'hcp-segmentation':'HCP Segmentation & Engagement Strategy','hcp-brochure':'HCP Product Brochure','medical-congress':'Congress Activities','congress-exhibition':'Exhibition Materials','congress-team':'Congress Fieldwork','sales-enablement':'Sales Training Materials'};
  [0,1,3,2,4].forEach((index,position)=>{
    const item=data.items[index];
    const group=el('article','project-work-area marketing-work-area'+(index===1?' marketing-product-row':''));
    const copy=el('div','marketing-work-copy');
    const title=projectSubheading(item.title,position);title.classList.add('marketing-work-heading');
    copy.append(title,el('p','',item.summary));
    if(item.events)copy.append(el('p','commercial-event-line',item.events.join(' · ')));
    group.append(copy);
    const connected=groups[index].map(key=>assets.get(key)).filter(asset=>asset?.src && (asset.publicationStatus!=='needs-confirmation'||new URLSearchParams(location.search).has('preview')));
    if(connected.length){
      const media=el('div',index===3?'project-media-grid marketing-event-gallery':index===1?'project-media-grid project-media-grid-2 marketing-product-gallery':'marketing-work-media');
      connected.forEach(asset=>{
        renderProjectFigure(media,{...asset,title:titles[asset.key]||asset.title,caption:captions[asset.key],description:captions[asset.key],reconstructed:false,wide:false,expandable:false},lightbox,true);
        const caption=media.lastElementChild.querySelector('figcaption');caption.replaceChildren(el('p','',captions[asset.key]));
      });
      group.append(media);
    }
    parent.append(group);
  });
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
    const rgb=getComputedStyle(document.documentElement).getPropertyValue('--brand').trim().match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16)/255);
    const [r,g,b]=rgb;
    const palette=document.createElementNS('http://www.w3.org/2000/svg','svg');palette.classList.add('project-palette');palette.setAttribute('aria-hidden','true');
    palette.innerHTML='<defs><filter id="operations-framework-brand" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="'+[1-r,0,0,0,r,0,1-g,0,0,g,0,0,1-b,0,b,0,0,0,1,0].join(' ')+'" result="branded"/><feFlood x="50%" y="0%" width="50%" height="100%" flood-color="white" result="accentArea"/><feComposite in="branded" in2="accentArea" operator="in" result="accent"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="accent"/></feMerge></filter></defs>';
    root.append(palette);
  }
  if (page.type === 'clinical') root.classList.add('clinical-detail');
  if (page.type === 'commercial') root.classList.add('commercial-detail');
  document.title = page.header.title + (portfolioEnglish?' | Yelin Choi':' | 최예린 · Yelin Choi');
  const back = el('a','back-link','← 전체 프로젝트'); back.href = 'work.html'; root.append(back);
  const header = el('header','project-header');
  header.append(el('p','eyebrow',page.header.category),el('h1','',page.header.title));
  const meta = el('dl','project-header-meta');
  const role=page.facts.find(([label])=>label==='역할');
  [['소속',page.header.organization],['수행 기간',page.header.period],...(role?[role]:[])].forEach(([label,value]) => {
    const group = el('div'); group.append(el('dt','',label),el('dd','',value)); meta.append(group);
  });
  header.append(el('p','project-lead',page.header.lead),meta); root.append(header);
  const sections = [
    {key:'overview',title:'Overview',kind:'overview'},
    {key:'highlights',title:'Key Highlights',kind:'highlights'},
    ...page.sections,
    ...(page.takeaways?.length ? [{key:'takeaways',title:'Key Takeaways',paragraphs:page.takeaways}] : [])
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
    const section = el('section','detail-section'+(['overview','highlights'].includes(data.key)?'':' is-divided')); section.id = sectionId(data.key);section.dataset.section=data.key;
    const heading = el('h2','detail-editorial-heading'); heading.id = section.id + '-heading';
    heading.append(el('span','detail-section-number',String(index+1).padStart(2,'0')),el('span','detail-section-title',data.title));
    section.append(heading);
    if(data.key==='outcomes'&&page.outcomeHighlights?.length){
      renderProjectHighlights(section,page.outcomeHighlights);
      section.lastElementChild.classList.add('project-result-highlights');
    }
    if (page.id === 1) {
      renderTransferCaseSection(section,data.key,page,lightbox);
    } else if (data.kind === 'overview') {
      page.overview.forEach(text => section.append(el('p','',text)));
      const facts = el('dl','project-overview-facts');
      page.facts.filter(([label])=>label!=='역할').forEach(([label,value]) => { const group = el('div'); group.append(el('dt','',label),el('dd','',value)); facts.append(group); }); section.append(facts);
    } else if (data.kind === 'highlights') {
      renderProjectHighlights(section,page.highlights);
      if (page.highlightNote) section.append(el('p','project-highlight-context',page.highlightNote));
    } else if (data.kind === 'clinical-trials') renderProjectClinicalTrials(section);
    else if (data.kind === 'clinical-responsibilities') renderProjectClinicalDuties(section);
    else if (data.kind === 'clinical-knowledge') renderProjectClinicalKnowledge(section);
    else if (data.kind === 'patient-implementation') renderPatientImplementation(section,data,lightbox);
    else if (data.kind === 'commercial-integrated') renderIntegratedMarketing(section,data,lightbox);
    else if (data.kind === 'commercial-strategy') renderProjectCommercialStrategy(section,data.items);
    else if (data.kind === 'commercial-deliverables') renderProjectDeliverables(section,data.items,lightbox);
    else {
      (data.paragraphs || []).forEach(text => section.append(el('p','',text)));
      (data.blocks || []).forEach((block,blockIndex) => {
        const area=el('article','project-work-area');
        const heading=['strategy','decisions'].includes(data.key)?projectSubheading(block.title,blockIndex):el('h3','',block.title);
        area.append(heading,el('p','',block.text));(block.figures||[]).forEach(item=>renderProjectFigure(area,item,lightbox));section.append(area);
      });
      (data.figures || []).filter(Boolean).forEach(item => renderProjectFigure(section,item,lightbox));
      if (data.feedback?.length) {
        const feedback = el('div','project-user-feedback');
        feedback.append(el('p','feedback-eyebrow','User Feedback'),el('h3','feedback-heading','사용자 피드백'));
        const cards=el('div','feedback-grid');
        data.feedback.forEach((item,index) => {
          const card = el('figure','feedback-card');
          const avatar=el('img','feedback-portrait feedback-portrait-'+(index+1));avatar.src='assets/feedback-avatars/forest-teal-portraits.png';avatar.alt='';avatar.setAttribute('aria-hidden','true');card.append(avatar);
          card.append(el('blockquote','feedback-quote','“'+item.insight+'”'),el('figcaption','feedback-attribution','— '+item.attribution));cards.append(card);
        });
        feedback.append(cards);
        section.append(feedback);
      }
    }
    if(data.key==='outcomes'){
      const surface=el('div','outcomes-surface');
      [...section.children].filter(child=>child!==heading).forEach(child=>surface.append(child));
      section.append(surface);
    }
    content.append(section);

  });
  if (page.id === 1) enhanceTransferCase(root,header,lightbox);
  const nextId = page.id % projects.length + 1;
  const nextProject = projects[nextId - 1];
  if (page.related?.some(item => item.id !== nextId)) {
    const related = el('aside','project-related'); related.setAttribute('aria-label',portfolioText('관련 프로젝트'));
    page.related.filter(item => item.id !== nextId).forEach(item => {const a=el('a','', portfolioText('관련 프로젝트')+' · '+item.label+' →');a.href='project.html?id='+item.id;related.append(a);});content.append(related);
  }
  const navigation = el('nav','project-navigation'); navigation.setAttribute('aria-label',portfolioText('프로젝트 탐색'));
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
