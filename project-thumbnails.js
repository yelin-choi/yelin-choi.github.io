const projectThumbnailData = [
  {theme:'interface',status:'프로토타입 · 가상 데이터',message:'검토 시간 5~10분',html:'<div class="thumb-window"><img src="assets/transfer-prototype.png" alt="가상 데이터로 구성한 기존 의료진용 웹 프로토타입"></div><div class="thumb-floating-metric"><span>검토 시간</span><strong>5~10<span>분</span></strong></div>'},
  {theme:'documents',status:'포트폴리오 발췌 · 프로토타입',message:'문서에서 모바일로',html:'<div class="thumb-pdf"><img src="assets/patient-summary-pdf.png" alt="기존 환자 맞춤형 PDF 요약본"></div><div class="thumb-mobile-product"><img src="assets/patient-mvp.png" alt="기존 인앱 의무기록 요약과 치료 타임라인 프로토타입"></div>'},
  {theme:'outcomes',status:'기존 성과 시각화',message:'등록률 +20%p',html:'<div class="thumb-growth"><strong>+20<span>%p</span></strong><div class="thumb-bars" role="img" aria-label="서비스 등록률 40퍼센트에서 60퍼센트로 증가"><div class="thumb-bar before"><span>40%</span></div><div class="thumb-bar after"><span>60%</span></div></div></div>'},
  {theme:'fieldwork',status:'사용자 제공 실제 사진',message:'의료진과 제품을 연결',html:'<div class="thumb-congress"><img src="assets/need-marketing/congress-team.jpg" alt="제품 브로슈어와 함께 촬영한 학회 현장 활동 사진"></div><div class="thumb-brochure"><img src="assets/need-marketing/product-brochure.png" alt="사용자 제공 NEED 브로슈어 표지 사진의 일부"></div>'},
  {theme:'automation',status:'개념도 · 실제 UI 아님',message:'피드백 작성 30분 → 5분',html:'<div class="thumb-workflow" role="img" aria-label="상담 기록을 AI로 요약하고 평가 결과를 저장하는 개념도"><div class="thumb-audio"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="thumb-flow-line"></span><div class="thumb-ai">AI</div><span class="thumb-flow-line"></span><div class="thumb-report"><i></i><i></i><i></i></div></div><strong class="thumb-automation-number">30분 <span>→</span> 5분</strong>'},
  {theme:'research',status:'경험 요약 · 개념 그래픽',message:'유방암 임상연구 8건',html:'<div class="thumb-research-count"><strong>8</strong><span>Studies</span></div><div class="thumb-biomarkers"><span>HER2</span><span>ESR1</span><span>TMB</span></div><div class="thumb-thumb-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'}
];

function createProjectThumbnail(index) {
 const visual=projectThumbnailData[index];
 const art=document.createElement('div');
 art.className='project-visual work-thumbnail project-thumbnail thumb-art theme-'+visual.theme;
 art.setAttribute('aria-label',visual.message+' · '+visual.status);
 art.innerHTML=visual.html;
 const status=document.createElement('span');status.className='thumb-art-status';status.textContent=visual.status;art.append(status);
 art.querySelectorAll('img').forEach(image=>{image.loading='eager';image.decoding='async';});
 return art;
}
