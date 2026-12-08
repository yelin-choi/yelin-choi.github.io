// KR project-page schemas. Source records retain the original facts and assets.
// Add a schema here to reuse the shared detail components without copying HTML.
const projectPages = (() => {
  const section = (key, title, paragraphs = [], figures = []) => ({ key, title, paragraphs, figures });
  const figureTitles = {
    '서비스 흐름': 'Service Flow', '골든노트 · 요약 기준': 'Golden Notes',
    '교수님용 Web 프로토타입': 'Web Prototype', '서비스 산출물': 'Deliverables',
    '상담 서비스 운영 흐름': 'Service Operations Flow', '상담 QA 리포트': 'Consultation QA Report'
  };
  const figures = id => (projectFigures[id] || []).map(item => ({ ...item, title: figureTitles[item.title] || item.title }));
  const page = (id, type, lead, overview, scope, highlights, sections, takeaways) => {
    const source = projects[id - 1];
    const [organization, ...period] = source[1].split(' · ');
    return {
      id, type,
      header: { category: source[0], title: source[2], organization, period: period.join(' · '), lead },
      overview,
      facts: [ ['역할', id === 6 ? 'Clinical Research Coordinator (CRC)' : 'Product Operations Manager'], ['담당 범위', scope] ],
      highlights, sections, takeaways
    };
  };
  const s1 = projectDetails[1].sections, s2 = projectDetails[2].sections;
  const s3 = projectDetails[3].sections, s5 = projectDetails[5].sections;
  const p1figures = figures(1);
  const pages = {
    1: page(1, 'ai-planning', '초진 전 의무기록 검토를 돕는 의료진용 AI 요약 서비스.',
      ['암종·교수별 요약 기준을 정의하고, 초진 전 의무기록 검토를 돕는 AI Agent를 기획했습니다.'],
      projects[0][5],
      [
        { value:'120회+', label:'의료진 미팅' },
        { value:'5개', label:'주요 암종 템플릿' },
        { value:'60~90분 → 5~10분', label:'의무기록 검토 시간' }
      ],
      [
        section('problem','The Problem',[s1[0][1]],[p1figures[0]]),
        { ...section('decisions','Key Decisions',[],[p1figures[1]]), blocks:[
          { title:'Hypothesis & Summary Criteria', text:s1[1][1] },
          { title:'AI Agent Design', text:s1[2][1] }
        ] },
        section('implementation','Implementation & Validation',[s1[3][1]],[p1figures[2]]),
        section('outcomes','Outcomes',[s1[4][1]])
      ],
      ['의료진용 요약은 정보를 줄이는 것뿐 아니라, 암종과 교수별로 필요한 정보를 정의하는 과정이 중요했습니다. 골든노트와 사람의 최종 검수를 함께 설계하고 실제 진료 흐름에서 확인하는 방식이 서비스 기획의 기준이 되었습니다.']),
    2: page(2, 'ai-planning', '복잡한 의무기록을 환자가 이해할 수 있는 치료 정보로 정리하는 서비스.',
      ['환자가 병원 자료를 등록한 뒤 치료 정보를 쉽게 이해할 수 있도록, 환자 친화적인 AI 의무기록 요약 서비스를 기획했습니다.'],
      projects[1][5],
      [
        { value:'+5%p', label:'서비스 등록 전환율', note:'이전 3개월 대비' },
        { value:'약 500명', label:'맞춤형 PDF 요약본 배포' }
      ],
      [
        section('problem','The Problem',[s2[0][1]]),
        section('decisions','Key Decisions',[s2[1][1]]),
        { ...section('implementation','Implementation & Validation',[s2[2][1]]), kind:'patient-implementation', blocks:[
          {title:'Screen Design',text:'PDF MVP의 사용자 피드백을 바탕으로 홈 → 치료 타임라인 → 치료 경과 상세로 이어지는 인앱 화면을 설계했습니다. 연도별·유형별 기록 탐색, 날짜별 쉬운 말 요약, 의학 용어 풀이를 연결하고 Vercel에서 프로토타입을 제작한 뒤 Figma에서 디자이너와 UI를 확정해 개발팀에 전달했습니다.',figures:[
            {src:'assets/patient-summary/screen-spec.png',title:'Screen Design',alt:'홈, 치료 타임라인, 치료 경과 상세와 용어 풀이 화면 및 기능 정의',caption:'S-01 홈·S-02 치료 타임라인은 NEED에서 제작한 실제 프로토타입이며, S-03은 PDF 요약본 내용을 같은 디자인으로 재구성한 화면입니다.',wide:true}
          ]},
          {title:'Screen Specifications',text:'홈·치료 타임라인·치료 기록 상세·의학용어 사전의 요구사항 ID와 동작, 예외 상태를 화면 단위로 정의했습니다. 요약 생성 전 준비 상태, 기록이 없을 때의 자료 등록 안내, 일정이 없을 때 카드 숨김을 명시하고, 진단·처방 판단 표현 없이 기록된 사실만 요약하도록 정책을 정리했습니다.',figures:[
            {src:'assets/patient-summary/screen-spec-detail.png',title:'Screen Specifications',alt:'네 개 화면의 스크롤 전체 구성과 요구사항, 동작, 예외 상태를 정리한 화면설계서',caption:'PRD 요구사항을 바탕으로 포트폴리오용으로 재구성한 화면설계서 예시입니다. 가상 데이터를 사용했습니다.',reconstructed:true,wide:true}
          ]},
          {title:'Output & Prototype',text:'맞춤형 PDF 요약본에서 인앱 프로토타입으로 확장했습니다.',figures:[
            {src:'assets/patient-summary/outputs-prototype.png',title:'Output & Prototype',alt:'PDF 요약본 1.0과 홈·치료 타임라인 인앱 프로토타입',caption:'기존 포트폴리오에 수록된 PDF 요약본과 Vercel AI 인앱 프로토타입 화면입니다.'}
          ]}
        ] },
        { ...section('outcomes','Outcomes',[s2[3][1]]), feedback:[
          {value:'의료정보 이해',insight:'요약본을 통해 검사 결과의 의미를 이해하는 데 도움을 받았습니다.',attribution:'사용자 인사이트 요약'},
          {value:'서비스 필요성',insight:'암 환자에게 필요한 서비스라는 의견을 전했습니다.',attribution:'사용자 인사이트 요약'},
          {value:'가족과의 소통',insight:'요약된 치료 기록을 가족과 함께 보며 치료 상황을 이야기할 수 있었습니다.',attribution:'사용자 인사이트 요약'}
        ] }
      ],
      ['환자에게 필요한 요약은 의료정보를 정확히 정리하는 것에 더해, 이해하고 가족에게 설명할 수 있는 언어와 형식을 갖춰야 했습니다. PDF 요약본을 제공하고 사용자 피드백을 인앱 프로토타입에 반영한 과정은 작은 형태로 효용을 확인하며 제품을 발전시키는 경험이 되었습니다.']),
    3: page(3, 'operations', projects[2][3],
      ['사용자가 등록 단계에서 서비스의 가치를 느끼도록 간호사 상담 서비스를 기획하고, 채널·품질·인력 운영 체계를 구축했습니다.'],
      projects[2][5],
      [
        { value:'40% → 60%', label:'서비스 등록률', note:'+20%p' },
        { value:'90 → 200건/일', label:'상담 처리량', note:'약 2.2배' }
      ],
      [
        section('problem','The Problem',[s3[0][1]]),
        { ...section('strategy','Strategy & Execution',[],figures(3)), blocks:[
          { title:'Strategy', text:s3[1][1] }, { title:'Execution', text:s3[2][1] }
        ] },
        section('outcomes','Outcomes',[s3[3][1]])
      ],
      ['상담 서비스를 확장하려면 접점만 늘리는 것이 아니라, 상담 품질과 인력 운영도 함께 설계해야 했습니다. 채널 확대와 템플릿, 온보딩, SOP를 연결한 경험을 통해 서비스의 가치를 전달하는 방식과 이를 지속할 운영 체계를 함께 고민하게 되었습니다.']),
    4: page(4, 'commercial', projects[3][3],
      [commercialProject.overview, commercialProject.context],
      '의료진 세분화, 제품 메시지·콘텐츠 기획, 의료진 커뮤니케이션 및 세일즈, 영업 지원·교육',
      commercialProject.metrics.map(([value,label]) => ({value,label})),
      [
        { key:'strategy', title:'Strategy & Execution', kind:'commercial-strategy', items:commercialProject.strategy },
        { key:'deliverables', title:'Deliverables', kind:'commercial-deliverables', items:commercialProject.deliverables }
      ], commercialProject.takeaways),
    5: page(5, 'operations', projects[4][3],
      ['상담 품질 점검의 수작업과 피드백 편차를 줄이기 위해, 상담 기록 수집부터 요약·평가·저장까지의 자동화 흐름을 설계했습니다.'],
      projects[4][5],
      [
        { value:'30분 → 5분', label:'상담 피드백 작성 시간' },
        { value:'약 83%', label:'피드백 작성 시간 단축' }
      ],
      [
        section('problem','The Problem',[s5[0][1]]),
        { ...section('strategy','Strategy & Execution',[],figures(5)), blocks:[
          { title:'Strategy', text:s5[1][1] }, { title:'Execution', text:s5[2][1] }
        ] },
        section('outcomes','Outcomes',[s5[3][1]])
      ],
      ['상담 QA의 자동화는 처리 시간을 줄이는 것과 함께 평가 기준과 피드백 구조를 일관되게 만드는 과정이었습니다. 요약·개선점·이슈 분류를 표준화한 경험을 통해 운영 데이터를 교육과 반복 이슈 점검에 다시 활용할 수 있도록 설계하는 관점을 얻었습니다.']),
    6: page(6, 'clinical', projects[5][3],
      [clinicalResearch.overview.replace('강남세브란스병원 종양내과에서 연구간호사로 근무하며 ', '')],
      clinicalResearch.facts.find(([label]) => label === 'Scope')[1],
      clinicalResearch.metrics.map(([value,label]) => ({value,label})),
      [
        { key:'trials', title:'Clinical Trials', kind:'clinical-trials' },
        { key:'responsibilities', title:'Responsibilities', kind:'clinical-responsibilities' },
        { key:'knowledge', title:'Clinical Domain Knowledge', kind:'clinical-knowledge' }
      ], clinicalResearch.takeaways)
  };
  pages[1].facts[1][1] = '암종·교수별 골든노트 · AI Agent 구성 · 기술·운영 파일럿 · 임상운영팀 QA';
  pages[2].facts[1][1] = '환자·의료진 리서치 · PRD · 텍스트 MVP · PDF 요약본 · 인앱 프로토타입';
  pages[3].facts[1][1] = '상담 서비스 기획 · 채널 확장 · 치료 여정·템플릿 · 간호사 채용·온보딩 · 운영 SOP';
  pages[5].facts[1][1] = '상담 기록 수집 · STT 연계 · LLM 요약·평가 · 피드백 템플릿 · 자동 저장';
  pages[5].sections[1].blocks.push({title:'Workflow',text:projects[4][5]});
  // Hanmi submission, Project 02 (pages 9–12): source-backed enrichment.
  const consultationFigure = (file,title,caption,reconstructed = false) => ({
    src:'assets/consultation-operations/'+file+'.png',title,alt:caption,caption,reconstructed,wide:true
  });
  pages[3].overview = [
    "보험사 기반 B2B2C 암환자 서비스에서 등록 후 체감 가치가 모호하다는 문제를 출발점으로, 간호사 상담을 핵심 가치 제안으로 정의했습니다.",
    "치료 단계에 맞는 상담 경험과 수요가 늘어도 품질을 유지할 수 있는 운영 모델을 함께 설계했습니다."
  ];
  pages[3].highlights.push(
    {value:'+3개',label:'추가 상담 채널',note:'앱 · 문자 · 카카오톡'},
    {value:'40명',label:'프리랜서 간호사 채용·온보딩'}
  );
  pages[3].sections[0].paragraphs.push('암환자 카페 리서치, 타사 서비스 분석, 아웃바운드 콜 VOC를 바탕으로 등록 가치와 상담 접근성, 품질, 운영 확장성의 병목을 구분했습니다.');
  pages[3].sections[0].figures = [consultationFigure('improvement-framework','Improvement Framework','등록률·채널·맞춤 경험·운영 모델의 네 가지 병목을 문제 → 가설 → 실행 → 결과로 정리했습니다.')];
  pages[3].sections[1].blocks = [
    {title:'Value Proposition',text:'간호사 상담을 제공하면 체감 가치가 높아져 등록률이 오를 것이라는 가설을 세우고, 상담 서비스 기획·운영과 등록 단계의 상담 피칭을 병행했습니다.'},
    {title:'Channel Expansion',text:'전화 중심 상담에 앱·문자·카카오톡을 추가했습니다. 앱에서 증상을 입력하면 간호사 상담으로 연결되는 접점을 마련해 상담 접근성을 높였습니다.'},
    {title:'Journey & Touchpoint Design',text:'실제 상담 건을 치료 전·중·후로 분해하고, 첫 메시지부터 참여·부재·후속 안내까지 User Flow로 구조화했습니다. 치료 상태에 따라 Treatment·Recovery 모드를 나누고 환자 동의 시점에 단계를 전환하도록 설계했습니다.',figures:[
      consultationFigure('patient-user-flow','Patient User Flow','치료 단계별 환자 여정과 Treatment·Recovery 분기, 첫 메시지부터 후속 안내까지의 흐름입니다.',true),
      consultationFigure('touchpoint-map','Touchpoint Map','치료 유형과 단계별 연락 시점·채널을 정의했습니다. 설계 예시는 항암 1·2·3차 후 7일, 수술 후 7일 및 첫 외래 다음 날 연락입니다.',true),
      consultationFigure('consultation-storyboard','Consultation Storyboard','소개 → 치료 경과 → 건강 상태 → 정서 지지의 네 단계로 상담 대화 순서를 정리했습니다.',true)
    ]},
    {title:'Scalable Operating Model',text:'프리랜서 간호사 40명을 채용하고 온보딩 매뉴얼·세션, 운영 SOP를 마련했습니다. 암종과 치료 단계별 상담 시나리오·메시지 템플릿을 통해 상담 품질을 표준화하고 확장 가능한 운영 구조를 구축했습니다.'}
  ];
  // The same patient journey is already shown with detailed callouts above.
  pages[3].sections[1].figures = [];
  pages[3].sections[2].paragraphs.push('전화 외 3개 채널로 상담 접근성을 확대하고, 암종·치료 여정에 맞춘 상담 콘텐츠와 인력 운영 체계를 함께 정리했습니다.');
  pages[3].sections[2].figures = [consultationFigure('outcomes-comparison','Before & After','간호사 상담 도입 전후 서비스 등록률 40% → 60%, 일일 상담 처리량 90건 → 200건을 비교한 원본 포트폴리오 자료입니다.')];
  [2,3,5].forEach(id => { pages[id].highlightNote = '수치는 실제 프로젝트 또는 팀 성과이며, 개인 단독 성과가 아닙니다. 공개 가능한 프로젝트 개요만 소개합니다.'; });
  pages[1].related = [{ id:2, label:'환자 맞춤형 AI 의무기록 요약 서비스' }];
  pages[4].highlightNote = commercialProject.metricNote;
  pages[6].highlightNote = '임상적 효과나 연구 결과가 아닌 담당 임상연구의 구성과 운영 경험 범위입니다.';
  return pages;
})();
