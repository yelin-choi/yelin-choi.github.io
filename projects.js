const projects = [
  [
    "AI 제품 기획",
    "NEED · 2025.08–2026.01",
    "의료진을 위한 전원 요약 AI Agent",
    "120회 이상의 의료진 미팅을 바탕으로 암종·교수별 요약 기준을 정의하고, 초진 전 의무기록 검토를 돕는 AI Agent를 기획했습니다.",
    "의무기록 검토 시간 60~90분 → 5~10분. 현장 파일럿을 통해 병원 단위 도입 논의로 연결.",
    "5개 주요 암종과 교수별 골든노트를 정의하고, LLM Agent의 Instruction·Model·Tool 구성부터 기술·운영 파일럿, 임상운영팀 QA까지 연결했습니다."
  ],
  [
    "AI 제품 기획",
    "NEED · 2024.11–2025.03",
    "환자 맞춤형 AI 의무기록 요약 서비스",
    "환자와 주치의의 공통 어려움인 의무기록 해석에 주목해, 환자가 이해하기 쉬운 언어로 치료 정보를 정리하는 서비스를 기획했습니다.",
    "이전 3개월 대비 서비스 등록 전환율 +5%p. 맞춤형 PDF 요약본 약 500명 배포, 인앱 프로토타입으로 확장.",
    "환자·의료진 리서치와 PRD 작성을 바탕으로 텍스트 MVP를 설계하고, PDF 요약본 제작·배포 후 피드백을 반영해 Vercel AI 인앱 프로토타입으로 고도화했습니다."
  ],
  [
    "운영 전략",
    "NEED · 2024.06–2025.05",
    "신규 사용자 활성화 및 상담 운영 체계 구축",
    "사용자 등록 경험 개선과 간호사 상담 서비스·채널·인력 운영 체계 설계.",
    "서비스 등록률 40% → 60% · 상담 처리량 90건/일 → 200건/일(2.2배).",
    "전화 중심 상담을 앱·문자·카카오톡으로 확대하고, 치료 단계·암종별 상담 템플릿과 스토리보드를 설계했습니다. 프리랜서 간호사 채용·온보딩 및 운영 SOP를 수립했습니다."
  ],
  [
    "영업·마케팅",
    "NEED · 2023.06 – 2026.01",
    "의료진 대상 제품 마케팅 및 세일즈",
    "의료진 세분화부터 제품 메시지 기획, 고객 접점에서의 세일즈 실행까지.",
    "의료진 미팅 120회+ · 마케팅 콘텐츠 10종+ · 영업 인력 50명 교육",
    "Product Operations Manager로 근무하며 의료진 세분화, 제품 메시지와 콘텐츠 기획, 의료진 커뮤니케이션, 세일즈 실행 및 영업 지원을 수행했습니다."
  ],
  [
    "AI 제품 기획",
    "NEED · 2025.04–2025.06",
    "AI Agent를 활용한 상담 QA(품질관리) 시스템 구축",
    "상담 품질관리의 수작업과 피드백 편차를 줄이기 위한 자동화 프로세스 설계.",
    "상담 피드백 작성 시간 30분 → 5분(약 83% 단축).",
    "Channel.io API, Clova STT, Transcript Merge, AWS Bedrock LLM, Excel 자동 기록을 연결한 워크플로를 설계하고 상담 요약·개선점·카테고리 분류 피드백 템플릿을 만들었습니다."
  ],
  [
    "임상연구",
    "강남세브란스병원 종양내과 · 2022.04 – 2023.05",
    "유방암 임상연구 운영",
    "글로벌 제약사 및 연구자 주도 임상연구의 환자 관리, 연구 운영 및 임상 데이터 관리.",
    "유방암 임상연구 8건 운영 · 다양한 항암 치료 기전 및 바이오마커 기반 연구 경험",
    "Clinical Research Coordinator (CRC)"
  ]
];

const projectDetails = {
  "1": {
    "summary": [
      "120회+ 의료진 미팅",
      "5개 암종 템플릿",
      "60~90분 → 5~10분"
    ],
    "sections": [
      [
        "문제 발견",
        "초진 전에 수백 장의 비정형 기록을 수작업으로 확인해야 했고, 핵심 정보가 여러 문서에 흩어져 있었습니다. 진료과·교수마다 필요한 정보가 달라 하나의 표준 양식만으로는 대응하기 어려웠습니다."
      ],
      [
        "가설과 요약 기준",
        "진료 흐름에 맞춰 기록을 재구성하면 검토 시간을 줄일 수 있다고 보았습니다. 120회 이상의 의료진 미팅을 통해 필수 항목과 작성 규칙을 골든노트로 문서화하고, 5개 주요 암종·교수별 템플릿으로 구체화했습니다."
      ],
      [
        "AI Agent 설계",
        "Instruction·Model·Tool을 직접 구성해 비정형 기록을 구조화했습니다. 골든노트는 검사 결과 분리와 약물 복용력 구조화 등을 반영해 고도화하고, 요약 결과는 임상운영팀이 검수하는 Human-in-the-Loop 흐름으로 설계했습니다."
      ],
      [
        "2단계 파일럿",
        "기술 파일럿에서 요약 품질을 테스트한 뒤 협업 교수의 승인을 거쳐 운영 파일럿으로 확장했습니다. 운영 프로세스와 병원 유관부서의 업무를 조율하며 실제 진료 흐름에서 사용성을 확인했습니다."
      ],
      [
        "성과",
        "의무기록 검토 시간이 60~90분에서 5~10분으로 줄었습니다. 의료진으로부터 핵심 정보가 한눈에 정리된다는 피드백을 받았고, 현장 파일럿은 병원 단위 도입 논의를 위한 레퍼런스로 이어졌습니다."
      ]
    ],
    "flow": [
      "전원 예약",
      "동의·사전 문진",
      "의무기록 수신",
      "AI 요약·임상운영팀 QA",
      "외래 전 전달"
    ]
  },
  "2": {
    "summary": [
      "등록 전환율 +5%p",
      "약 500명 요약본 배포",
      "PDF → 인앱 확장"
    ],
    "sections": [
      [
        "문제 발견",
        "환자는 의학 용어와 복잡한 검사 결과를 해석하기 어려웠고, 주치의도 환자를 위한 의무기록 해석에 어려움을 느꼈습니다. 기존 간호사 상담에 더해 자료 등록 직후 효용을 느낄 수 있는 서비스가 필요했습니다."
      ],
      [
        "가설과 MVP 기획",
        "병원 자료를 등록한 뒤 환자 친화적인 요약 콘텐츠를 제공하면 치료 상황의 이해를 돕고 등록 전환율도 개선할 수 있다고 보았습니다. PRD 작성과 의료법 리스크 검토를 거쳐 텍스트 기반 MVP를 설계했습니다."
      ],
      [
        "PDF에서 인앱 서비스로",
        "핵심 정보를 쉬운 언어로 정리하는 PDF 템플릿을 제작해 약 500명에게 맞춤형 요약본을 제공했습니다. 사용자 피드백을 반영해 Vercel AI 기반 인앱 프로토타입으로 확장했습니다."
      ],
      [
        "성과와 사용자 반응",
        "서비스 등록 전환율은 이전 3개월 대비 5%p 개선됐습니다. 사용자들은 검사 결과 이해와 가족에게 치료 상황을 설명하는 데 도움이 됐다는 피드백을 전했습니다."
      ]
    ],
    "flow": [
      "병원 자료 등록",
      "핵심 치료 정보 정리",
      "환자 친화적 PDF 제공",
      "사용자 피드백",
      "인앱 프로토타입"
    ]
  }
};

const projectFigures = {
  1: [
    { title: '서비스 흐름', src: 'assets/transfer-service-flow.png', alt: '기존 병원 프로세스와 Need 서비스 비교. 전원 예약, 외래 전 링크 발송과 동의·사전 문진, 환자 데이터 수신, AI 요약 및 임상운영팀 QA, 외래 전 요약 확인으로 이어집니다.', caption: '전원 예약부터 외래까지, 기존 프로세스와 AI 요약 서비스의 흐름을 비교했습니다.', wide: true },
    { title: '골든노트 · 요약 기준', src: 'assets/transfer-golden-note.png', alt: '동의 우선, 교수별 기준, 사람의 최종 확인이라는 설계 원칙과 혈액종양내과·산부인과의 요약 항목 및 공통 작성 규칙.', caption: '교수별 필수 항목과 공통 작성 규칙을 정의한 골든노트입니다.', wide: true },
    { title: '교수님용 Web 프로토타입', src: 'assets/transfer-prototype.png', alt: '전원 환자의 요약 정보, 검사 결과, 치료 이력과 검수 상태를 확인하는 교수님용 웹 프로토타입. 가상 데이터 화면.', caption: '외래 전 전원 요약 확인 화면 · 가상 데이터로 구성한 프로토타입입니다.' }
  ],
  2: [
    { title: '서비스 산출물', src: 'assets/patient-summary-outputs.png', alt: '환자용 PDF 요약본 1.0과 Vercel AI 기반 인앱 프로토타입. 치료 여정 요약과 치료 타임라인 화면.', caption: 'PDF 요약본 1.0에서 인앱 프로토타입으로 확장한 실제 포트폴리오 이미지입니다.' }
  ]
};

Object.assign(projectDetails, {
  "3": {
    "summary": [
      "40% → 60% 서비스 등록률",
      "90 → 200건/일 상담 처리량"
    ],
    "sections": [
      [
        "문제 정의",
        "가입 단계에서 체감할 수 있는 가치가 부족해 서비스 등록률이 약 40%에 머물렀습니다. 전화 중심 상담과 일관되지 않은 운영 방식으로 접근성과 확장성이 제한됐습니다."
      ],
      [
        "가설",
        "간호사 상담 서비스를 도입하고 상담 채널·품질·인력 운영을 표준화하면 등록률과 처리 역량을 개선할 수 있습니다."
      ],
      [
        "실행",
        "간호사 상담 서비스를 기획하고 앱·문자·카카오톡으로 채널을 확대했습니다. 치료 단계·암종별 상담 템플릿과 스토리보드를 설계했습니다. 프리랜서 간호사 채용·온보딩과 운영 SOP를 구축했습니다."
      ],
      [
        "성과",
        "서비스 등록률 40% → 60%(+20%p). 상담 처리량 90건/일 → 200건/일(약 2.2배)."
      ]
    ]
  },
  "5": {
    "summary": [
      "30분 → 5분 상담 피드백 작성 시간",
      "약 83% 작성 시간 단축"
    ],
    "sections": [
      [
        "문제 정의",
        "상담 품질 점검을 운영자가 수작업으로 진행해 건당 평균 30분 이상 소요됐고 확장에 한계가 있었습니다. 피드백 방식이 표준화되지 않아 운영자별 편차가 발생했으며 교육·재사용할 상담 데이터도 부족했습니다."
      ],
      [
        "가설",
        "상담 음성을 구조화된 텍스트로 변환하고 LLM 평가 템플릿을 적용하면 품질 점검 시간을 줄이면서 평가 일관성을 높일 수 있습니다. 정형화된 피드백 리포트는 신규 상담사 교육 자료로도 활용할 수 있습니다."
      ],
      [
        "실행",
        "상담 수집(채널톡) → 네이버 클로바 STT → 대화록 통합 → LLM 기반 요약·평가 → 자동 저장의 전체 자동화 흐름을 설계했습니다. 상담 요약·개선점·이슈 카테고리를 포함한 표준 피드백 템플릿을 만들었습니다. 운영팀이 별도 개입 없이 활용할 수 있도록 개발팀과 실행 구조를 설계했습니다."
      ],
      [
        "성과",
        "상담 피드백 작성 시간 30분 → 5분(약 83% 단축). 평가 기준을 표준화하고 반복 이슈·리스크 유형을 모니터링할 수 있는 기반을 마련했습니다. 상담 품질 데이터를 신규 상담사 교육에 활용할 수 있도록 구조화했습니다."
      ]
    ]
  }
});

projectFigures[3] = [{title:'상담 서비스 운영 흐름',src:'assets/consultation-user-flow.png',alt:'신규 사용자 활성화 및 간호사 상담 서비스 운영 흐름',caption:'상담 서비스의 사용자 흐름과 운영 체계입니다.',wide:true}];
projectFigures[5] = [{title:'상담 QA 리포트',src:'assets/consultation-qa-report.png',alt:'AI Agent를 활용한 상담 품질관리 리포트',caption:'상담 요약·개선점·카테고리 분류 피드백을 구조화한 리포트입니다. 프로젝트 목록의 AI 워크플로우 썸네일은 실제 제품 화면이 아닌 재구성한 개념도입니다.'}];

// Locale-specific content; the renderer does not contain project copy.
const commercialProject = {
  "locale": "ko",
  "englishTitle": "HCP Engagement & Product Marketing",
  "overview": "암 환자를 위한 디지털 헬스케어 서비스의 의료진 접점을 확대하기 위해 암종·진료과별 타깃을 정의하고, 제품 메시지 기획부터 마케팅 콘텐츠 제작, 서비스 소개 및 시연, 영업 인력 교육까지 수행했습니다.",
  "context": "NEED는 B2B2C 서비스이며, 의료진은 서비스 연계 및 도입 과정의 주요 이해관계자였습니다. Product Operations Manager로 근무하며 수행한 Commercial & Marketing 업무입니다.",
  "facts": [
    [
      "Company",
      "NEED"
    ],
    [
      "Role",
      "Product Operations Manager"
    ],
    [
      "Domain",
      "Digital Healthcare / Oncology"
    ],
    [
      "Scope",
      "HCP Engagement, Product Marketing, Sales Enablement"
    ]
  ],
  "metrics": [
    [
      "120회+",
      "의료진 미팅"
    ],
    [
      "10종+",
      "마케팅 콘텐츠 기획·제작"
    ],
    [
      "50명",
      "영업 인력 교육"
    ],
    [
      "4회+",
      "국내 학술대회 참여"
    ]
  ],
  "metricNote": "매출이나 계약 성과가 아닌 실제 업무 수행 규모입니다. 의료진 미팅에는 제품 기획·자문·협업 논의가 포함됩니다.",
  "strategy": [
    {
      "title": "Customer Segmentation",
      "summary": "암종·진료과별 서비스 수요 분석, 의료진 관계 단계별 접근 전략 수립"
    },
    {
      "title": "Product Marketing",
      "summary": "제품 핵심 메시지 정의, 소개서·브로슈어·이메일 콘텐츠 제작 및 NCCN·ESMO 임상진료지침 기반 의료 콘텐츠 검수"
    },
    {
      "title": "HCP Engagement & Sales",
      "summary": "제품 소개 및 시연, 직접 세일즈, 병원 단위 서비스 도입 및 협력 논의"
    },
    {
      "title": "Event Marketing",
      "summary": "학회 전시 콘텐츠 제작, 부스 운영 및 학술 세션 운영 지원",
      "events": [
        "GBCC 2024",
        "한국유방암학회 2023 추계학술대회",
        "Best of WCLC 2023",
        "기타 학술대회"
      ]
    },
    {
      "title": "Sales Enablement",
      "summary": "영업 지원 자료 5종 제작, 제품·세일즈 교육, 온보딩 SOP 구축"
    }
  ],
  "deliverables": [
    {
      "key": "hcp-segmentation",
      "title": "의료진 세분화 및 Engagement 전략 도식",
      "description": "암종·진료과별 타깃과 관계 단계별 접근 전략을 정리한 자료.",
      "type": "전략 도식",
      "src": null,
      "file": "assets/need-marketing/hcp-segmentation.webp",
      "reconstructed": false
    },
    {
      "key": "hcp-brochure",
      "title": "의료진 대상 제품 브로슈어",
      "description": "제품 소개 브로슈어 사진입니다.",
      "type": "제품 마케팅",
      "src": "assets/need-marketing/product-brochure.png",
      "file": "assets/need-marketing/hcp-brochure.webp",
      "reconstructed": false,
      "alt": "NEED 제품 소개 브로슈어 사진"
    },
    {
      "key": "medical-congress",
      "title": "학술대회 현장 사진",
      "description": "Best of WCLC 2023 학술 세션 현장 기록입니다.",
      "type": "현장 사진",
      "src": "assets/need-marketing/congress-session.jpg",
      "file": "assets/need-marketing/medical-congress.webp",
      "reconstructed": false,
      "alt": "Best of WCLC 2023 학술 세션 현장"
    },
    {
      "key": "congress-exhibition",
      "title": "학회 전시 자료",
      "description": "학회 연구 소개 자료 사진입니다.",
      "type": "학술·전시",
      "src": "assets/need-marketing/research-poster.png",
      "rotateForDisplay": true,
      "file": "assets/need-marketing/congress-exhibition.webp",
      "reconstructed": false,
      "alt": "NEED와 SNUH 명칭이 표기된 의무기록 요약 연구 소개 자료 사진"
    },
    {
      "key": "sales-enablement",
      "title": "영업 교육 자료",
      "description": "제품·세일즈 교육과 제품 설명 방식 표준화를 위한 자료.",
      "type": "영업 지원·교육",
      "src": null,
      "file": "assets/need-marketing/sales-enablement.webp",
      "reconstructed": false
    },
    {
      "key": "patient-communications",
      "title": "환자 대상 서비스 소개 인포그래픽 및 카드뉴스",
      "description": "환자의 눈높이에서 서비스의 필요성과 혜택을 전달한 콘텐츠.",
      "type": "환자 커뮤니케이션",
      "src": null,
      "file": "assets/need-marketing/patient-communications.webp",
      "reconstructed": false,
      "serviceReferral": false
    },
    {
      "key": "congress-team",
      "title": "학회 현장 활동 기록",
      "englishTitle": "Congress Fieldwork",
      "type": "현장 사진",
      "src": "assets/need-marketing/congress-team.jpg",
      "alt": "Best of WCLC 2023 행사장에서 NEED 브로슈어와 함께 촬영한 단체 사진",
      "description": "행사장에서 제품 브로슈어와 함께 남긴 활동 기록입니다.",
      "reconstructed": false
    },
    {
      "key": "team-activities",
      "title": "팀 활동 기록",
      "englishTitle": "Team Activities",
      "type": "팀 활동",
      "src": "assets/need-marketing/team-activities.jpg",
      "alt": "팀 구성원이 함께 촬영한 현장 단체 사진",
      "description": "팀 구성원과 함께 남긴 활동 기록입니다.",
      "reconstructed": false
    }
  ],
  "labels": {
    "overview": "Overview",
    "contributions": "Key Contributions",
    "strategy": "Strategy & Execution",
    "deliverables": "Deliverables",
    "takeaways": "Key Takeaways",
    "outputs": "관련 산출물",
    "events": "주요 참여 학술대회",
    "placeholder": "이미지 준비 중",
    "enlarge": "이미지 확대 보기",
    "close": "닫기",
    "reconstructed": "Reconstructed Sample"
  },
  "takeaways": [
    "의료진을 직접 만나 제품을 소개하고 현장의 이야기를 들으며, 좋은 제품을 만드는 것과 그 제품이 고객에게 선택받는 것은 서로 다른 문제라는 것을 배웠습니다.",
    "고객마다 제품을 필요로 하는 이유와 도입을 결정하는 기준이 다르다는 점을 경험했고, 이는 이후 제품을 기획할 때 사용자의 요구뿐 아니라 제품의 도입 가능성과 시장 경쟁력을 함께 고려하는 계기가 되었습니다."
  ],
  "thumbnail": {
    "src": null,
    "file": "assets/need-marketing/thumbnail.webp",
    "alt": "의료진 대상 제품 마케팅 및 세일즈 프로젝트 산출물"
  }
};
