// Reusable editorial blocks, activated only for the transfer-summary case.
function renderTransferCaseSection(host, key, page, lightbox) {
  const el = projectNode;
  const headline = text => host.append(el('h3','case-headline',text));
  const paragraph = text => host.append(el('p','',text));
  const columns = (items, className='case-text-grid') => {
    const grid=el('div',className);
    items.forEach(([title,text])=>{const item=el('div');item.append(el('h4','',title),el('p','',text));grid.append(item);});host.append(grid);
  };
  const figures = projectFigures[1];
  if(key==='overview') {
    paragraph('암종·교수별 요약 기준을 정의하고, 의료진이 초진 전 핵심 정보를 빠르게 파악할 수 있도록 의무기록 요약 AI Agent를 기획했습니다.');
    host.append(el('p','case-label','담당 범위'),projectList(['암종·교수별 골든노트 설계','AI Agent 구성','기술 및 운영 파일럿','임상운영팀 QA 프로세스 설계'],'case-scope'));
  } else if(key==='highlights') {
    columns([['60~90분 → 5~10분','의무기록 검토 시간'],['5개','주요 암종 템플릿'],['120회+','의료진 미팅 · NEED 재직 기간 누적 활동']], 'case-metrics');
  } else if(key==='problem') {
    headline('기록은 많았지만, 진료에 필요한 정보를 찾기 어려웠습니다.');
    paragraph('초진 전 의료진은 여러 문서에 흩어진 의무기록을 수작업으로 검토해야 했습니다. 암종과 교수별로 필요한 정보도 달라 하나의 표준 양식만으로는 대응하기 어려웠습니다.');
    columns([['분산된 정보','여러 문서에 흩어진 검사 및 치료 기록'],['긴 검토 시간','60~90분의 수작업 검토'],['서로 다른 정보 요구','암종·교수별로 상이한 요약 기준']]);
    renderProjectFigure(host,figures[0],lightbox);
  } else if(key==='decisions') {
    headline('기록을 요약하기 전에, 진료에 필요한 정보를 정의했습니다.');
    const decisions=[
      ['암종·교수별 요약 기준 설계','암종과 교수별로 필요한 정보가 다르다는 점을 반영해 필수 항목과 작성 규칙을 골든노트로 문서화하고, 5개 주요 암종 템플릿으로 구체화했습니다.'],
      ['비정형 의무기록을 구조화하는 AI Agent 설계','Instruction·Model·Tool을 구성해 비정형 의무기록을 구조화했습니다. 검사 결과 분리와 약물 복용력 구조화 등 실제 진료에 필요한 정보의 특성을 요약 기준에 반영했습니다.'],
      ['AI 요약과 사람의 최종 검수를 결합','의료정보의 정확성을 고려해 AI가 생성한 요약 결과를 임상운영팀이 검수하는 Human-in-the-Loop 프로세스를 설계했습니다.']
    ];
    decisions.forEach(([title,text],i)=>{const group=el('div','case-decision');group.append(el('p','case-label','Decision 0'+(i+1)),el('h4','',title),el('p','',text));if(i===0)renderProjectFigure(group,figures[1],lightbox);host.append(group);});
  } else if(key==='implementation') {
    headline('기술 검증에서 실제 진료 환경까지.');
    const steps=el('ol','case-timeline');
    [['기술 파일럿','AI 요약 품질 및 작성 기준 검증'],['의료진 검토','협업 교수의 요약 결과 검토 및 승인'],['운영 파일럿','운영 프로세스 설계 및 병원 유관부서 업무 조율'],['현장 검증','실제 진료 흐름에서 사용성 확인']].forEach(([title,text],i)=>{const step=el('li');step.append(el('span','case-step-number','0'+(i+1)),el('span','case-node'),el('h4','',title),el('p','',text));steps.append(step);});
    host.append(steps);renderProjectFigure(host,figures[2],lightbox);
  } else if(key==='outcomes') {
    headline('의료진의 의무기록 검토 부담을 줄였습니다.');
    const result=el('div','case-result');result.append(el('p','case-label','초진 전 의무기록 검토 시간'));
    const comparison=el('div','case-comparison');comparison.append(el('span','','60~90분'),el('span','case-arrow','→'),el('strong','','5~10분'));result.append(comparison);host.append(result);
    columns([['User Value','핵심 정보가 한눈에 정리된다는 의료진 피드백 확보'],['Business Value','현장 파일럿을 통해 병원 단위 도입 논의를 위한 레퍼런스 확보']]);
  } else if(key==='takeaways') {
    headline('의료 AI는 필요한 정보를 정의하는 것에서 시작합니다.');
    paragraph('의료진용 요약은 단순히 기록을 줄이는 것이 아니라, 실제 진료에 필요한 정보를 정의하는 과정이 중요했습니다. 의료진의 요구를 제품 설계 기준으로 구체화하고, AI와 사람의 역할을 나누며, 실제 진료 흐름에서 검증하는 방식의 중요성을 배웠습니다.');
  }
  host.querySelectorAll('.figure-enlarge,.figure-hint').forEach(node=>node.remove());
  host.querySelectorAll('.project-image-button').forEach(button=>{const icon=el('span','case-expand','⤢');icon.setAttribute('aria-hidden','true');button.append(icon);});
}
function enhanceTransferCase(root, header, lightbox) {
  const el=projectNode;root.classList.add('transfer-case');
  // Remap blue accents to forest green while keeping neutral pixels unchanged.
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');
  svg.style.position='absolute';
  svg.innerHTML='<defs><filter id="transfer-brand-colors" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".87 0 .13 0 0 .09 1 -.09 0 0 .77 0 .23 0 0 0 0 0 1 0"/></filter></defs>';
  root.append(svg);
  header.querySelector('.project-lead').textContent='60~90분 걸리던 의무기록 검토를 5~10분으로 줄였습니다.';
  const group=el('div');group.append(el('dt','','역할'),el('dd','','Product Operations Manager'));header.querySelector('dl').append(group);
  header.insertBefore(header.querySelector('.project-lead'),header.querySelector('dl'));
  const hero=el('button','case-hero-art');hero.type='button';hero.setAttribute('aria-label','대표 프로토타입 이미지 확대');
  hero.append(createProjectThumbnail(0));hero.addEventListener('click',()=>lightbox.show(projectFigures[1][2]));
  header.append(hero,el('p','case-caption','가상 데이터로 구성한 의료진용 웹 프로토타입입니다.'));
  const nav=root.querySelector('.project-section-nav');
  if(nav) {
    const links=[...nav.querySelectorAll('a')];
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;links.forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('is-current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});});},{rootMargin:'-10% 0px -65% 0px'});
    root.querySelectorAll('.detail-section').forEach(section=>observer.observe(section));
  }
}
