# NEED 영업·마케팅 산출물 이미지 교체

대상: `project.html?id=4` 및 홈·프로젝트 목록의 해당 카드.

콘텐츠와 이미지 설정은 `projects.js`의 `commercialProject`에 있습니다. 공개 가능한 실제 파일만 `assets/need-marketing/`에 넣고, 해당 항목의 `src`를 아래 경로로 지정하면 표시됩니다. 파일만 넣고 `src`를 비워 두면 자리표시자를 유지합니다. 현재 이미지 파일은 없으며, 첨부 자료 원본을 저장소에 복사하지 않았습니다.

| 위치 | 권장 파일명 |
|---|---|
| 프로젝트 카드 썸네일 | `assets/need-marketing/thumbnail.webp` |
| 의료진 세분화 및 Engagement 전략 | `assets/need-marketing/hcp-segmentation.webp` |
| 의료진 대상 제품 브로슈어 | `assets/need-marketing/hcp-brochure.webp` |
| 학술대회 현장 사진 | `assets/need-marketing/medical-congress.webp` |
| 학회 전시 자료 | `assets/need-marketing/congress-exhibition.webp` |
| 영업 교육 자료 | `assets/need-marketing/sales-enablement.webp` |
| 환자용 인포그래픽·카드뉴스 | `assets/need-marketing/patient-communications.webp` |

- 제목·설명·자료 유형은 각 항목의 `title`, `description`, `type`에서 수정합니다.
- `src`가 연결된 산출물 이미지는 클릭하면 확대 창이 열립니다. 닫기 버튼과 Escape로 닫습니다.
- 내부 자료를 재구성한 경우 `reconstructed: true`로 설정하면 `Reconstructed Sample`이 표시됩니다.
- 공개 권한, 인물 사진 사용 동의, 환자정보·내부정보 노출 여부를 확인한 자료만 연결합니다. 자료 속 브라우저 탭·계정·알림 등 불필요한 주변 정보도 제거합니다.
- JPG·PNG도 사용할 수 있습니다. 확장자를 바꾸면 `file`, `src`도 실제 경로로 맞춥니다.
- 문구는 KR 데이터로 분리되어 있고 상세 렌더러는 레이블과 콘텐츠를 전달받으므로 EN 콘텐츠를 별도로 추가할 수 있습니다.

## Connected source photos (2026-12-08)

Five supplied source files are now used in the detail gallery: `product-brochure.png`, `research-poster.png`, `congress-session.jpg`, `congress-team.jpg`, `team-activities.jpg` in `assets/need-marketing/`. The original uploaded files were not modified. The patient-video browser capture remains excluded. Items without images use a compact text index in the shared detail system.
