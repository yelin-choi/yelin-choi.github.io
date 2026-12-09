// Shared routing and interface copy. Content lives in english-content.js.
const portfolioEnglish = document.documentElement.lang === 'en';
const portfolioText = text => portfolioEnglish ? (portfolioEnglishUI[text] || text) : text;
const portfolioEnglishUI = {
  '전체':'All','AI 제품 기획':'AI Product Planning','운영 전략':'Operations','영업·마케팅':'Product Marketing','임상연구':'Clinical Research',
  '역할':'Role','담당 범위':'Scope','소속':'Organization','수행 기간':'Period','← 전체 프로젝트':'← All projects',
  '사용자 피드백':'Patient feedback','닫기':'Close','산출물 이미지 확대':'Enlarged project artifact','관련 프로젝트':'Related projects','프로젝트 탐색':'Project navigation',
  '단계 / 유형':'Phase / Type','연구 대상 치료제':'Study treatment','국내 PMS':'Korea PMS',
  '의료진 타깃 선정 및 단계별 접근 전략':'HCP segmentation and engagement strategy (Reconstructed Sample)',
  '의료진 대상 제품 브로슈어':'Product brochure for healthcare professionals','의료진 대상 웹 서비스 소개 영상':'Product demo for healthcare professionals',
  'Best of WCLC 2023 학술 세션 운영':'Best of WCLC 2023 — Scientific session','학회 전시 자료':'Scientific exhibition materials','학회 현장 활동':'On-site congress activities','제품·세일즈 교육 자료':'Product and sales training materials',
  '프로젝트를 찾을 수 없습니다.':'Project not found.','전체 프로젝트로 돌아가기':'View all projects',
  '이메일 주소를 복사했습니다.':'Email address copied.','복사하지 못했습니다. 이메일 주소를 직접 선택해 주세요.':'Unable to copy. Please select the email address manually.'
};
Object.assign(portfolioEnglishUI,{
  '약 500명에게 맞춤형 PDF 요약본 제공':'Personalized PDF summaries delivered to approximately 500 patients',
  '검사 결과와 치료 이력을 설명하는 환자용 PDF 요약본입니다.':'Patient-facing PDF summary explaining test results and treatment history.',
  '치료 기록 탐색을 위한 인앱 프로토타입':'In-app prototype for exploring treatment records',
  'NEED에서 제작한 실제 홈 프로토타입입니다.':'Home screen from the NEED prototype.',
  '홈':'Home','치료 타임라인':'Treatment timeline','치료 경과 상세':'Treatment details',
  '치료 타임라인과 치료 경과 상세·용어 풀이 및 기존 기능 정의. 홈 화면은 상단 Product Evolution에 표시됩니다.':'Treatment timeline, treatment details, terminology, and feature definitions. The home screen appears in Product Evolution.'
});
function portfolioRoute(href, english=portfolioEnglish) {
  const url=new URL(href,document.baseURI);
  if(url.origin!==location.origin)return href;
  if(/\/en\/(?:index\.html)?$/.test(url.pathname))url.pathname=url.pathname.replace(/en\/(?:index\.html)?$/,'index.html');
  // Directory URLs serve index.html on GitHub Pages, including the site root.
  if(url.pathname.endsWith('/'))url.pathname+='index.html';
  if(!url.pathname.endsWith('.html'))return href;
  const category=url.searchParams.get('category');
  if(category&&english!==portfolioEnglish){
    const translated=english?portfolioEnglishUI[category]:Object.keys(portfolioEnglishUI).find(key=>portfolioEnglishUI[key]===category);
    if(translated)url.searchParams.set('category',translated);
  }
  const file=url.pathname.split('/').pop().replace('-en.html','.html');
  url.pathname=url.pathname.slice(0,url.pathname.lastIndexOf('/')+1)+(english?(file==='index.html'?'en/':file.replace('.html','-en.html')):file);
  return url.pathname+url.search+url.hash;
}
