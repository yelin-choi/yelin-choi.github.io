// Older cached KR documents may not yet include the language runtime.
if(typeof portfolioEnglish==='undefined')window.portfolioEnglish=false;
if(typeof portfolioText==='undefined')window.portfolioText=text=>text;
if(typeof portfolioRoute==='undefined')window.portfolioRoute=href=>href;
const grid = document.querySelector('#project-grid');
const categories = [portfolioText('전체'), ...new Set(projects.map(project => project[0]))];
// Listing-only copy shared by Home and Work; detail source records stay unchanged.
const projectCardCopy = [
  ['의무기록 검토 시간 60~90분 → 5~10분','초진 전 의무기록 검토를 지원하는 의료진용 AI 서비스'],
  ['서비스 등록 전환율 +5%p','암 환자 약 500명에게 맞춤형 의무기록 요약본 제공'],
  ['서비스 등록률 +20%p · 상담 처리량 2.2배','신규 사용자 등록 과정 및 상담 운영 프로세스 개선'],
  ['의료진 미팅 120회+ · 콘텐츠 10종+ · 영업 인력 50명 교육','의료진 세분화부터 제품 메시지 기획, 세일즈 실행 및 영업 지원'],
  ['상담 피드백 작성 시간 30분 → 5분','상담 품질관리의 수작업과 피드백 편차를 줄이는 자동화 프로세스 설계'],
  ['유방암 임상연구 8건 운영','글로벌 제약사 및 연구자 주도 임상연구의 환자 관리와 임상 데이터 관리']
];
function workCard(project, index) {
  const [category, period, title, description, result] = project;
  const card = document.createElement('a');
  card.className = 'project-card work-project-card';
  card.dataset.category = category;
  card.href = `project.html?id=${index + 1}`;
  const add = (tag, cls, text, parent = card) => {
    const node = document.createElement(tag); node.className = cls; node.textContent = text; parent.append(node); return node;
  };
  card.append(createProjectThumbnail(index));
  add('p', 'work-card-meta', index === 5 ? portfolioText('임상연구') : `${period.split(' · ')[0]} · ${category}`);
  const heading=add('h2', 'work-card-title', '');
  add('span','work-card-title-text',title,heading);
  const arrow=add('span','work-card-arrow','',heading);arrow.setAttribute('aria-hidden','true');
  arrow.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const [outcome, summary] = (window.portfolioCardCopy || projectCardCopy)[index] || [result, description];
  add('p', 'work-card-outcome', outcome);
  add('p', 'work-card-summary', summary);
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
    grid.querySelectorAll('.project-card').forEach(el => { el.hidden = category !== portfolioText('전체') && el.dataset.category !== category; if (!el.hidden) count++; });
    document.querySelector('#filter-status').textContent = portfolioEnglish ? `${category}: ${count} ${count===1?'project':'projects'}` : `${category} 프로젝트 ${count}개`;
  }
  categories.forEach(category => {
    const button = document.createElement('button'); button.className = 'button'; button.type = 'button'; button.textContent = category;
    button.addEventListener('click', () => { selectCategory(category); const url = new URL(location.href); category === portfolioText('전체') ? url.searchParams.delete('category') : url.searchParams.set('category', category); history.replaceState(null, '', url); });
    filters.append(button);
  });
  const category = new URLSearchParams(location.search).get('category'); selectCategory(categories.includes(category) ? category : portfolioText('전체'));
}
const detail = document.querySelector('#project-detail');
if (detail) {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const page = Number.isInteger(id) ? projectPages[id] : null;
  if (page) renderPortfolioProject(detail,page);
  else {
    const heading = document.createElement('h1'); heading.textContent = portfolioText('프로젝트를 찾을 수 없습니다.');
    const link = document.createElement('a'); link.className='button';link.href='work.html';link.textContent=portfolioText('전체 프로젝트로 돌아가기');
    detail.append(heading,link);
  }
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
      status.textContent = portfolioText('이메일 주소를 복사했습니다.');
    } catch {
      status.textContent = portfolioText('복사하지 못했습니다. 이메일 주소를 직접 선택해 주세요.');
    }
    clearTimeout(toastTimer);
    status.classList.add('is-visible');
    toastTimer = setTimeout(() => status.classList.remove('is-visible'), 2400);
  };
  [copy, primaryCopy].filter(Boolean).forEach(button => button.addEventListener('click', copyAddress));
}
const normalizedPage=pathname=>pathname.replace(/\/en\/(?:index\.html)?$/,'/index-en.html').split('/').pop()||'index.html';
const currentPage = normalizedPage(location.pathname);
document.querySelectorAll('.site-header nav a').forEach(a => { const target=new URL(portfolioRoute(a.href),document.baseURI);if (!target.hash&&normalizedPage(target.pathname) === currentPage) a.setAttribute('aria-current','page'); });

// Keep navigation on the current release when older HTML remains in browser cache.
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#')) return;
  const target = new URL(href, document.baseURI);
  if (target.origin === location.origin && target.pathname.endsWith('.html')) {
    target.searchParams.set('v', '20261209-short-en');
    link.setAttribute('href', portfolioRoute(target.href));
  }
});

// Language links preserve the current page, project ID, and in-page position.
const languageNav=document.createElement('div');languageNav.className='language-switcher';languageNav.setAttribute('role','navigation');languageNav.setAttribute('aria-label',portfolioEnglish?'Language':'언어 선택');
[['KR',false],['EN',true]].forEach(([label,en])=>{const link=document.createElement('a');link.textContent=label;link.lang=en?'en':'ko';link.hreflang=link.lang;link.href=portfolioRoute(location.href,en);link.setAttribute('aria-label',en?'View in English':'한국어로 보기');if(en===portfolioEnglish)link.setAttribute('aria-current','page');languageNav.append(link);});
document.querySelector('.site-header').append(languageNav);
if(detail&&document.querySelector('h1')&&document.querySelector('meta[property="og:title"]')){
  document.querySelector('meta[name="description"]').content=document.querySelector('.project-lead')?.textContent||document.title;
  document.querySelector('meta[property="og:title"]').content=document.title;
  document.querySelector('meta[property="og:description"]').content=document.querySelector('meta[name="description"]').content;
  const id=new URLSearchParams(location.search).get('id');
  if(id&&/^[1-6]$/.test(id)){
    document.querySelectorAll('link[rel="canonical"],link[rel="alternate"]').forEach(link=>{const url=new URL(link.href);url.searchParams.set('id',id);link.href=url.href;});
    document.querySelector('meta[property="og:url"]').content='https://yelin-choi.github.io/'+(portfolioEnglish?'project-en.html':'project.html')+'?id='+id;
  }
}
