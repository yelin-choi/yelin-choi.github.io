# 유방암 임상연구 프로젝트 유지·확장

- 프로젝트: `project.html?id=6`. Work·홈 목록 및 Experience의 강남세브란스병원 경력에서 연결됩니다.
- KR 콘텐츠·연구 데이터: `clinical-research.js`의 `clinicalResearch`.
- 카드·상세 렌더러: `app.js`의 임상연구 분기 및 `renderClinicalResearch`.
- 스타일: `style.css`의 clinical 접두사 규칙. 데이터 번역본을 별도 locale로 추가하면 같은 렌더러를 재사용할 수 있습니다. 현재 EN 페이지는 없습니다.

## 데이터 정확성

담당 연구·역할·수행 규모는 사용자가 제공한 경력 자료를 기준으로 합니다. 공개 연구의 제목 확인은 개인의 참여 기간이나 역할을 검증하는 절차와 다릅니다. 후속 연구 결과를 개인의 성과로 추가하지 않습니다.

전체 연구명 대조에 사용한 공개 자료(2026-12-08 확인):

| 연구 | 대조 자료 | 상태 |
|---|---|---|
| SERENA-4 | [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT04711252) | 공개 API officialTitle 반영 |
| SERENA-6 | [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT04964934) | 공개 API officialTitle 반영 |
| TROPION-Breast03 | [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT05629585) | 공개 API officialTitle 반영 |
| KM-16 | [KCSG 연구 페이지](https://www.kcsg.org/web/clinical/clinicalView.do?clinIdx=195) | 제공 제목과 공개 영문 연구명 대조 |
| HER2E-PAM | [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT04817540) | 공개 API officialTitle 반영 |
| TARGIT-B | [ISRCTN](https://www.isrctn.com/ISRCTN43138042), [NCBI 공개 자료](https://www.ncbi.nlm.nih.gov/books/NBK311410/) | 공개 제목 대조. Phase 및 국내 운영 분류 미확정 |
| KCSG BR20-16 | [ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT03492918) | 공개 API officialTitle 반영 |
| KISQALI PMS | 제공한 담당 연구 개요 | 전체 공식 제목·등록번호 미검증. fullStudyTitle은 null로 보류 |

- TARGIT-B는 RCT로 표시합니다. Phase와 studyScope는 null입니다. 국제 연구와 국내 기관의 운영 형태를 임의로 동일시하지 않습니다.
- IIT의 의뢰자가 제공되지 않은 경우 sponsor는 null입니다. 기관명·연구책임자를 추측하지 않습니다.
- HER2-enriched 분자 아형과 IHC·ISH 기반 HER2 양성 분류를 구분하고, TROP2는 치료 표적으로 별도 표시합니다.
- PAM50·WES를 직접 수행·분석했다는 표현은 사용하지 않습니다.
- 연구별 전체 이름은 공개 자료와 대조했지만, 자세한 약물 조합·당시 프로토콜 판본·지역 분류는 추가 확인할 수 있습니다. 확인된 범위만 수정합니다.

## 향후 공개 자료 추가

연구 객체는 studyName, fullStudyTitle, phase, studyType, studyScope, sponsor, researchGroup, patientPopulation, investigationalTreatment, comparator, therapeuticModality, biomarkers, therapeuticTargets, diagnosticTechnology, molecularSubtype, studyObjective, registrationId, referenceUrl, publications, lastUpdated 필드를 갖습니다.

요청에 따라 registrationId·referenceUrl·lastUpdated는 아직 null, publications는 빈 배열로 유지했습니다. 검증된 공개 정보만 채웁니다. null 항목·빈 링크·빈 Research Updates 영역은 표시하지 않습니다.

- 등록번호: `registrationId`에 확인한 번호, `referenceUrl`에 해당 연구의 HTTPS 공개 등록 URL을 추가합니다. 한 건이라도 링크가 있으면 Reference 열이 표시됩니다.
- 논문: `publications`에 `{ "title": "공개 논문 제목", "url": "https://..." }` 객체를 추가하면 해당 연구의 펼친 영역에만 표시됩니다.
- 갱신일: 확인 후 `lastUpdated`에 `YYYY-MM-DD`를 기록합니다.
- 원자료, 비공개 프로토콜, 환자정보, eCRF 화면을 추가하지 않습니다.
