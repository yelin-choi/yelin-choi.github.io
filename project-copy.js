// Detail-page editorial copy only. Listing data and source records are preserved.
(() => {
  const p=projectPages;
  p[2].header.lead='암 환자가 검사 결과와 치료 이력을 이해할 수 있도록 의무기록을 쉬운 말로 정리하는 서비스입니다.';
  p[2].overview=['암 환자용 의무기록 요약 서비스를 기획했습니다. 환자·의료진 리서치, 제품 요구사항 문서(PRD) 작성, PDF 요약본 제작·배포, 인앱 프로토타입 설계를 담당했습니다.'];
  p[2].sections[0].paragraphs=['암 환자는 병원에서 받은 검사 결과와 진료기록을 읽고 자신의 치료 상황을 파악해야 했습니다. 의학 용어와 검사 수치의 의미를 이해하기 어려웠고, 주치의도 환자에게 기록을 설명하는 데 어려움을 겪었습니다. 기존 간호사 상담 외에, 자료를 등록한 직후 확인할 수 있는 설명 자료가 필요했습니다.'];
  p[2].sections[1].paragraphs=['병원 자료를 등록한 환자에게 쉬운 말로 쓴 요약본을 제공하는 방식으로 설계했습니다. 의료법 관련 위험을 검토하고 PRD를 작성한 뒤, 인앱 개발에 앞서 텍스트·PDF 형태의 MVP(최소 기능 제품)로 사용자 반응을 확인했습니다.'];
  p[2].sections[2].paragraphs=['핵심 검사 결과와 치료 이력을 쉬운 말로 정리한 PDF 템플릿을 제작해 약 500명에게 제공했습니다. 이후 사용자 피드백을 반영해 Vercel AI 기반 인앱 프로토타입을 제작했습니다.'];
  p[2].sections[2].blocks[0].text='홈에서 치료 여정을 확인하고, 타임라인에서 연도·기록 유형별로 탐색한 뒤 날짜별 치료 경과를 읽도록 설계했습니다. 의학 용어를 누르면 풀이를 확인할 수 있도록 구성했습니다. Vercel에서 프로토타입을 제작하고 Figma에서 디자이너와 UI를 확정해 개발팀에 전달했습니다.';
  p[2].sections[2].blocks[1].text='홈·치료 타임라인·치료 기록 상세·의학용어 사전의 요구사항 ID, 동작, 예외 상태를 정의했습니다. 요약 생성 전 안내, 기록이 없을 때의 자료 등록 안내, 일정이 없을 때의 카드 숨김을 명시했습니다. 요약에는 기록된 사실만 포함하고 진단·처방 판단은 넣지 않도록 작성 정책을 정리했습니다.';
  p[2].sections[3].paragraphs=['서비스 등록 전환율이 이전 3개월 대비 5%p 개선됐습니다. 아래는 요약본 이용 후 수집한 피드백을 개인정보 없이 정리한 내용입니다.'];
  p[3].header.lead='암 환자 서비스의 등록 과정과 간호사 상담 채널·품질·인력 운영을 개선한 프로젝트입니다.';
  p[3].overview=['보험사를 통해 제공되는 암 환자 서비스에서 간호사 상담을 기획·운영했습니다. 등록 단계의 상담 안내, 앱·문자·카카오톡 채널 추가, 치료 단계별 상담 설계, 간호사 채용·온보딩 및 표준 운영 절차(SOP)를 담당했습니다.'];
  p[3].sections[0].paragraphs=['사용자는 보험사를 통해 서비스를 안내받았지만, 등록 후 어떤 도움을 받을 수 있는지 알기 어려워 등록률이 약 40%에 머물렀습니다. 상담은 전화에 의존했고, 치료 시기·암종별 안내 양식이 없어 상담 경험이 일정하지 않았습니다. 내부 풀타임 인력만으로는 증가하는 상담 수요를 감당하기 어려웠습니다.','암 환자 커뮤니티 조사, 타사 서비스 분석, 아웃바운드 콜에서 수집한 고객 의견(VOC)을 바탕으로 등록 안내·상담 채널·상담 품질·인력 운영을 개선 대상으로 정했습니다.'];
  const blocks=p[3].sections[1].blocks;
  blocks[0].text='등록 단계에서 간호사 상담으로 받을 수 있는 도움을 설명하면 등록률이 높아질 것이라는 가설을 세웠습니다. 상담 서비스를 기획·운영하고 가입 안내 과정에 상담 소개를 포함했습니다.';
  blocks[1].text='전화 외에 앱·문자·카카오톡 상담을 추가했습니다. 앱에서 증상을 입력한 뒤 간호사 상담을 받을 수 있도록 접점을 설계했습니다.';
  blocks[2].text='실제 상담 건을 치료 전·중·후로 나누고, 첫 메시지·상담 참여·부재·후속 안내를 User Flow로 정리했습니다. 치료 중인 Treatment 모드와 회복기의 Recovery 모드를 구분하고, 환자가 동의한 시점에 전환하도록 설계했습니다.';
  blocks[3].text='프리랜서 간호사 40명을 채용하고 온보딩 매뉴얼·교육 세션·SOP를 마련했습니다. 간호사가 같은 기준으로 상담할 수 있도록 암종·치료 단계별 상담 시나리오와 메시지 템플릿을 작성했습니다.';
  p[3].sections[2].paragraphs=['서비스 등록률은 40%에서 60%로 20%p 개선됐습니다. 일일 상담 처리량은 90건에서 200건으로 약 2.2배 늘었습니다.'];
  const captions={
    'improvement-framework.png':'등록 안내·상담 채널·상담 품질·인력 운영의 개선 과정을 정리한 자료입니다.',
    'patient-user-flow.png':'상담 참여와 치료 단계 전환 조건을 정리한 환자 여정 설계 자료입니다.',
    'touchpoint-map.png':'치료 유형과 단계에 따른 연락 시점·채널을 정의한 자료입니다.',
    'consultation-storyboard.png':'간호사 상담의 대화 순서와 확인 항목을 정리한 자료입니다.',
    'outcomes-comparison.png':'간호사 상담 도입 전후의 서비스 등록률과 일일 상담 처리량을 비교한 자료입니다.'
  };
  const visit=section=>{(section.figures||[]).forEach(f=>{const key=f.src.split('/').pop();if(captions[key])f.caption=captions[key];});(section.blocks||[]).forEach(visit);};p[3].sections.forEach(visit);
  p[4].header.lead='의료진에게 암 환자 서비스를 소개하고, 제품 자료 제작·시연·학회 활동·영업 교육을 수행했습니다.';
  p[4].overview=['NEED는 보험사 등 기업을 통해 암 환자에게 서비스를 제공하는 B2B2C 사업 모델을 운영했습니다. 환자의 서비스 이용과 병원 내 서비스 도입을 위해서는 의료진의 제품 이해와 협력이 중요했습니다. 이러한 사업 구조에서 의료진 대상 제품 마케팅과 세일즈 전략을 수립하고 실행했습니다.'];
  p[4].sections[0].items=p[4].sections[0].items.map(item=>({...item}));
  const summaries=[
    '암종·진료과별 서비스 수요를 분석하고, 의료진과의 관계 단계에 따라 접근 방식을 정했습니다.',
    '제품 메시지를 정의하고 소개서·브로슈어·이메일 콘텐츠를 제작했습니다. NCCN·ESMO 임상진료지침을 기준으로 의료 콘텐츠를 검수했습니다.',
    '의료진에게 제품을 소개·시연하고 직접 세일즈를 수행했습니다. 병원 단위의 서비스 도입과 협력 가능성을 논의했습니다.',
    '학회 전시 콘텐츠를 제작하고 부스 운영과 학술 세션 운영을 지원했습니다.',
    '영업 지원 자료 5종을 제작하고 제품·세일즈 교육을 진행했습니다. 신규 인력의 업무 안내를 위한 SOP를 작성했습니다.'
  ];p[4].sections[0].items.forEach((item,i)=>item.summary=summaries[i]);
  p[4].sections[1].items=p[4].sections[1].items.map(item=>({...item}));
  const deliverables={
    'hcp-brochure':'의료진에게 서비스 기능과 이용 방식을 설명하기 위한 제품 브로슈어입니다.',
    'medical-congress':'Best of WCLC 2023 학술 세션 운영 현장입니다.',
    'congress-exhibition':'학회에서 연구 내용을 소개한 전시 자료입니다.',
    'sales-enablement':'영업 인력의 제품 설명과 고객 응대를 위한 교육 자료입니다.'
  };p[4].sections[1].items.forEach(item=>{if(deliverables[item.key])item.description=deliverables[item.key];});
  p[5].header.lead='간호사 상담 기록의 수집·요약·품질 평가·저장을 자동화한 프로젝트입니다.';
  p[5].overview=['상담 운영자가 간호사의 상담 내용을 점검하고 피드백을 작성하는 업무를 자동화했습니다. 상담 기록 수집, 음성의 텍스트 변환(STT), LLM 기반 요약·평가, 피드백 양식과 저장 흐름을 설계하고 개발팀과 구현 방식을 협의했습니다.'];
  p[5].sections[0].paragraphs=['운영자가 상담 기록을 읽고 피드백을 작성하는 데 건당 약 30분이 걸렸습니다. 작성 기준이 통일되지 않아 운영자마다 피드백에 차이가 있었고, 상담량이 늘면 점검 업무도 함께 증가했습니다. 신규 상담사 교육에 다시 사용할 수 있는 정리된 상담 자료도 부족했습니다.'];
  p[5].sections[1].blocks=[
    {title:'Evaluation Criteria',text:'음성을 텍스트로 변환한 뒤 같은 평가 양식을 적용하도록 설계했습니다. 피드백에는 상담 요약·개선점·이슈 카테고리를 포함해 운영자가 확인할 항목을 통일했습니다.'},
    {title:'Workflow & Development',text:'채널톡(Channel.io API)의 상담 기록 수집과 네이버 클로바 STT의 음성·텍스트 변환을 연계하도록 설계했습니다. 이후 대화록 통합, AWS Bedrock의 LLM을 통한 요약·평가, Excel 자동 기록 순서로 워크플로를 구성했습니다. 개발팀과 자동 실행 구조를 협의했습니다.'}
  ];
  p[5].sections[2].paragraphs=['상담 피드백 작성 시간이 30분에서 5분으로 약 83% 줄었습니다. 상담 요약·개선점·이슈 분류를 같은 양식으로 저장해 반복 이슈 점검과 신규 상담사 교육에 활용할 수 있도록 정리했습니다.'];
  p[5].sections[1].figures.forEach(f=>f.caption='상담 요약·개선점·이슈 카테고리를 정리한 QA(품질 점검) 리포트입니다.');
  p[6].header.lead='유방암 임상연구 8건의 환자 일정·연구 절차·임상 데이터를 관리했습니다.';
  p[6].sections=p[6].sections.filter(section=>section.key!=='knowledge');
  p[6].overview=['유방암 임상연구 8건에 연구간호사로 참여했습니다. 연구대상자 스크리닝·등록 지원, 방문·검사·시험약 투여 일정, 원자료·임상 데이터 관리, 모니터링 대응을 담당했습니다. 제약사가 주도하는 임상시험, 연구자가 주도하는 연구, 시판 후 조사를 운영했습니다.'];
  // Remove generic conclusions that repeated the preceding work and outcomes.
  Object.values(p).forEach(page=>page.takeaways=[]);
  // Highlight metrics once; retain outcomes only when they add new evidence.
  const patientOutcomes=p[2].sections.find(section=>section.key==='outcomes');
  patientOutcomes.paragraphs=[];
  patientOutcomes.feedback=[
    {insight:'CT 결과지를 받아도 무슨 뜻인지 몰라 답답했는데, 요약본을 보고 나서 제 검사 결과를 이해할 수 있었어요.',attribution:'45세 여성, 유방암 환자'},
    {insight:'저도 암 환자이고 병원 이사장으로 일하고 있지만, 이런 서비스는 처음이에요. 암 환자들에게 정말 필요한 서비스라고 생각합니다.',attribution:'62세 남성, 전립선암 환자'},
    {insight:'진료받고 나면 가족들에게 설명하기 어려웠는데, 이제는 요약된 치료 기록을 함께 보면서 이야기할 수 있어서 좋았어요.',attribution:'63세 남성, 대장암 환자'}
  ];
  [3,5].forEach(id=>{
    const outcomes=p[id].sections.find(section=>section.key==='outcomes');
    outcomes.paragraphs=[];outcomes.figures=[];
  });
  p[1].outcomeHighlights=p[1].highlights.filter(item=>item.value.includes('60~90'));
  p[2].outcomeHighlights=p[2].highlights;
  p[3].outcomeHighlights=p[3].highlights.slice(0,2);
  p[5].outcomeHighlights=p[5].highlights;
  const marketing=p[4].sections.find(section=>section.key==='strategy');
  p[4].highlightNote='';
  [2,3,5,6].forEach(id=>{p[id].highlightNote='';});
  marketing.kind='commercial-integrated';
  marketing.deliverables=p[4].sections.find(section=>section.key==='deliverables').items;
  Object.assign(marketing.deliverables.find(item=>item.key==='hcp-segmentation'),{
    src:'assets/need-marketing/hcp-segmentation.png',
    alt:'암종·진료과별 의료진 우선 타깃과 협업 단계별 접근 전략. 내부 수치를 제외하고 구조만 재구성한 자료입니다.',
    reconstructed:true
  });
  marketing.items[0].title='Customer Segmentation & Engagement Strategy';
  marketing.items[0].summary='암종·진료과별 서비스 수요를 분석해 우선 접근할 의료진을 선정하고, 서비스 이용 및 협업 단계에 따라 접근 방식을 설계했습니다.';
  marketing.items[1].summary='제품 메시지를 정의하고 의료진 대상 제품 소개서, 브로슈어, 이메일 콘텐츠 및 서비스 이용 안내 영상을 제작했습니다. NCCN·ESMO 임상진료지침을 기준으로 의료 콘텐츠를 검수했습니다.';
  marketing.deliverables.push({key:'hcp-demo',src:'assets/need-marketing/hcp-product-demo-redacted.png',title:'의료진 대상 웹 서비스 소개 영상',alt:'의료진용 웹 서비스의 의료영상·요약 화면과 발표자가 표시된 영상 캡처. 개인 식별정보와 날짜는 가려져 있습니다.'});
  p[4].sections=p[4].sections.filter(section=>section.key!=='deliverables');
})();
