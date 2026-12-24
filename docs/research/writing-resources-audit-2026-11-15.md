# Yioo Notes 작문 참고자료·스킬·도구 조사

조사일: 2026-11-15 · 상태: 조사 완료, 적용 전

대상은 한국어 개인 에세이, 경험을 정리한 글, 제품 사용 가이드와 그 영어본이다. 현재 편집 기준과 설치된 스킬을 먼저 읽고, 제작자 원문·공식 도움말·대학 글쓰기 자료·출판사 소개·현재 플러그인 카탈로그를 대조했다. 적합성 평가는 Notes의 운영 방식에 따른 제안이며, 도구 간 실제 교정 품질 비교는 아직 하지 않았다.

## 1. 결론과 추천 순서

현재 작업 방식에는 출처 검토, 저자 주장 보존, 한국어 교정, 저자 검토와 별도 게시 승인까지 갖춰져 있다. 다음 보완은 **구성 점검 → 승인된 문장 사례 축적 → 기존 윤문 스킬의 선택적 업데이트** 순서가 좋다. 자료 수집 도구는 실제 불편이 생기는 지점에 하나씩 붙인다.

| 순서 | 추천 | 기대하는 변화 | 도입 부담 |
| --- | --- | --- | --- |
| 1 | 초고의 문단별 역할을 적는 구성 점검 | 문장만 매끄럽고 요지가 흐린 글, 반복과 논리적 비약을 먼저 찾기 | 별도 서비스 없이 가능. 검토 시간은 추가됨 |
| 2 | 승인된 문단과 수정 이유를 묶은 사례집 | 금지 표현 목록에 더해, 원하는 문장의 실제 모습을 전달 | 사례를 고르는 저자의 짧은 설명 필요 |
| 3 | `humanize-korean` 최신 Codex 경로의 선택적 반영 검토 | 가벼운 교정과 정밀 검토를 구분하고 불필요한 수정을 줄이기 | 우리 규칙 보존, Windows 실행 및 원고 보존 시험 필요 |
| 4 | Obsidian Web Clipper | 출처와 읽으며 떠오른 생각을 함께 남기기 | 현재 Obsidian 작업 방식에 맞추기 쉬움 |
| 5 | Zotero 또는 Readwise 중 필요에 맞는 하나 | 반복해서 쓰는 논문·문헌 관리 / 읽은 자료와 하이라이트 재발견 | 정리 방식과 서비스 이용 부담이 추가됨 |
| 6 | 영어 가이드용 교정 도구 소규모 비교 | 영어 표현의 제2 검토 의견 확보 | 외부 전송 범위와 의미 변경 확인 필요 |

이번 작업에서는 원고·교정 기준·설치된 스킬을 변경하거나 플러그인을 설치·연결하지 않았다.

## 2. 현재 구성에서 발견한 사항

### 이미 잘 갖춰진 부분

- `docs/korean-editorial-guide.md`: 저자 주장 보존, 번역투, 방어적인 부정 설명, 연결어를 간헐적으로 생략하는 방식, 안내문에서 필수·선택 조건과 UI 명칭을 지키는 기준.
- `.agents/skills/research-essay-publisher/SKILL.md`: 자료 조사와 원고 수정의 역할 구분, 주 작성자 한 명, 저자 피드백과 별도 게시 승인.
- 설치된 `humanize-korean`: 본문 위주 교정, 변경률 확인, Notes용 `editorial-preferences.md` 연결.
- 기존 교정본에도 전후 예시가 있다. 여기에 문단 단위의 승인 사례와 수정하지 않아도 좋은 사례를 보강하는 것이 유용하다.

### 중요한 발견: 설치본과 원본의 Codex 지원 방식이 달라졌다

현재 설치본은 5,000자 이하 Fast Path 중심이며 정밀 경로를 Claude Code 전용으로 설명한다. Notes 집필 스킬도 이 제한을 전제로 긴 글을 나누도록 되어 있다.

이번에 확인한 [원본 Codex 스킬](https://github.com/epoko77-ai/im-not-ai/blob/5edb0ac19153acce3c7b0a65782bb314e7ed6537/codex/skills/humanize-korean/SKILL.md)은 light·standard·heavy를 구분한다. 진단, 윤문, 보존 검사, 최종 대조를 나누며, 수정이 거의 필요 없는 글을 그대로 인정하는 경로도 있다. 확인한 파일의 변경 커밋은 `5edb0ac19153acce3c7b0a65782bb314e7ed6537`이다.

**통째로 재설치하기보다 차이를 검토한 뒤 필요한 부분을 반영하는 편이 좋다.** 우리 전용 교정 기준을 보존해야 하고, 원본의 역할별 원고 수정 방식은 Notes의 단일 작성자 원칙에 맞게 조정해야 한다. 진단·검증은 독립적으로 맡겨도 최종 원고 수정은 주 작성자가 담당하도록 유지한다. 셸 명령과 보조 스크립트의 Windows 실행 여부도 별도 확인 대상이다.

또한 설치본의 A등급에는 변경률 10~25%가 포함된다. 좋은 글을 이 비율에 맞추어 더 고치지 않도록, 변경률은 과도한 수정 여부를 살피는 보조 기록으로 쓰는 편을 권한다. 새 경로의 실제 품질과 비용은 아직 측정하지 않았다.

## 3. 읽고 참고할 자료

도서는 아래 링크의 소개·목차·출판사 서평을 기준으로 선정했다. 책 전체를 읽고 평가한 목록은 아니다. 영문 자료의 구성·독자 관점은 참고하되 영어 문법이나 단어 수 기준을 한국어에 그대로 옮기지 않는다.

| 자료 | Notes에서 가져올 내용 | 추천 용도 |
| --- | --- | --- |
| [국립국어원 — 한눈에 알아보는 공공언어 바로 쓰기, 개정판](https://www.korean.go.kr/front/etcData/etcDataView.do?etc_seq=699&mn_id=46&pageIndex=3) | 안내문과 용어를 독자가 이해하기 쉽게 쓰는 기준 | 한국어 사용 가이드 우선. 개인 에세이까지 공문체로 만들지 않기 |
| [김정선 — 내 문장이 그렇게 이상한가요?](https://www.yes24.com/product/goods/24099626) | 어색한 문장을 구체적으로 고쳐 보는 자가 퇴고 관점 | 번역투·불필요한 문장 성분을 설명하는 사례 학습. 특정 조사나 명사를 일괄 삭제하는 규칙으로 축소하지 않기 |
| [Purdue OWL — Reverse Outlining](https://owl.purdue.edu/owl/general_writing/the_writing_process/reverse_outlining.html) | 완성된 초고에서 각 문단의 주제와 글 전체에 하는 역할을 따로 적기 | **가장 먼저 시험할 구성 점검법**. 요지·순서·중복 확인 |
| [Harvard Library — Drafting, Revising, & Editing](https://guides.library.harvard.edu/gsd/write/draft-revise-edit) | 초고 작성, 내용 수정, 문장 편집을 구분하고 글의 질문을 붙잡기 | 초고를 쓰면서 모든 문장을 동시에 다듬는 부담 줄이기 |
| [Google — Technical Writing courses](https://developers.google.com/tech-writing/overview) | 기술 문서를 읽는 사람과 설명 순서를 생각하는 훈련 | SSR Card Maker 같은 사용 가이드. 혼자 읽을 수 있는 사전 학습 자료부터 |
| [Google — Developer documentation style guide](https://developers.google.com/style) | 기술 문서의 표현과 표기 기준을 일관되게 운영하는 참고 틀 | 영어 사용 가이드의 기준 후보 |
| [Roy Peter Clark — Writing Tools, 10th Anniversary Edition](https://www.hachettebookgroup.com/titles/roy-peter-clark/writing-tools-10th-anniversary-edition/9780316014991/) | 문장·이야기 구성·집필 습관을 작은 기법과 사례로 학습 | 개인 에세이의 리듬과 구체성. 모든 기법을 한 글에 넣지 않기 |
| [Steven Pinker — The Sense of Style](https://www.penguin.co.uk/books/183573/the-sense-of-style-by-pinker-steven/9780241957714) | 독자의 이해를 고려하는 문체와 명료함 | 작성자는 알지만 독자는 모르는 전제를 찾는 관점 |
| [Australian Government Style Manual — Narrative structure](https://www.stylemanual.gov.au/structuring-content/types-structure/narrative-structure) | 사람·행동·시간·장소를 따라 경험을 정리하고 서사로 인한 왜곡 경계 | 니케 사건처럼 행동의 이유와 시계열이 중요한 글 |
| [Google Search Central — Helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | 독자에게 주는 고유한 정보, 작성자와 작성 과정의 신뢰성 | 검색 유입을 위한 최종 점검. 직접 겪거나 확인하지 않은 경험을 보태지 않기 |

국립국어원 자료의 해당 게시물에는 공공누리 제4유형 조건이 표시되어 있다. 공개 저장소의 스킬에 PDF나 문장집 전체를 복제하지 말고 링크와 필요한 범위의 자체 요약으로 참고한다.

### 자료를 읽는 방식도 바꾸면 좋다

좋은 글을 모을 때는 출처와 함께 다음 중 한 가지 이유를 적는다.

- 도입부가 독자의 질문을 어떻게 잡는가.
- 주장을 어느 지점에서 분명히 말하는가.
- 사례 뒤에 어느 정도까지 설명하는가.
- 장면이나 문단을 어떻게 전환하는가.
- 결말이 앞의 내용을 반복하지 않고 무엇을 남기는가.

다른 작가의 문체를 그대로 복제하기보다, 마음에 든 작동 방식을 우리 글에서 시험하는 자료로 쓴다. 원문과 내 감상, AI의 요약을 서로 구분해 저장한다.

## 4. 스킬 후보와 중복·충돌

외부 스킬은 자료로 읽었으며 실행하지 않았다. 공개 저장소에 있다는 사실만으로 이 환경에서의 호환성이나 품질이 확인되지는 않는다. [OpenAI의 스킬 작성 안내](https://learn.chatgpt.com/docs/build-skills)도 좁고 분명한 작업 범위를 강조한다. Notes에서는 역할이 겹치는 자동 교정기를 여러 개 활성화하기보다 필요한 검토를 선택해서 호출하는 편을 권한다.

| 스킬·묶음 | 유용한 부분 | 적용 판단 |
| --- | --- | --- |
| [im-not-ai / humanize-korean](https://github.com/epoko77-ai/im-not-ai/blob/main/codex/skills/humanize-korean/SKILL.md) | 한국어 교정 강도와 진단·검증 경로 구분 | **기존 설치본의 선택적 업데이트 우선 검토**. 상세 차이는 2절 |
| [coreyhaines31 / copy-editing](https://github.com/coreyhaines31/marketingskills/blob/main/skills/copy-editing/SKILL.md) | 명료함, 목소리, 구체성 등을 나누어 보는 검토 | 필요한 검토 항목만 차용. 전환·판매 중심의 감정 유도나 행동 촉구는 개인 에세이에 일괄 적용하지 않기 |
| [coreyhaines31 / content-strategy](https://github.com/coreyhaines31/marketingskills/blob/main/skills/content-strategy/SKILL.md) | 검색으로 찾는 글과 공유하고 싶은 글 구분, 새로 보탤 가치 확인 | 후보 선정에 유용. 검색 수요가 낮아도 저자가 쓰고 싶은 에세이는 유지 |
| [Composio / content-research-writer](https://github.com/ComposioHQ/awesome-claude-skills/blob/master/content-research-writer/SKILL.md) | 개요 협의, 출처와 연구, 구간별 피드백 | 현재 research-essay-publisher와 중복이 큼. 개요·구간별 검토 방식만 참고 |
| [Anthropic / marketing content-creation](https://github.com/anthropics/knowledge-work-plugins/blob/main/marketing/skills/content-creation/SKILL.md) | 매체에 맞는 콘텐츠 형태와 홍보문 작성 틀 | 글 소개문·홍보용 요약에 한정해 검토. 고정 영문 분량과 CTA 틀은 에세이 기본값에서 제외 |
| [Tribe AI / brand-voice](https://github.com/anthropics/knowledge-work-plugins/tree/main/partner-built/brand-voice) | 기존 자료에서 표현 기준을 만들고 결과를 대조 | Anthropic 저장소의 파트너 제작 묶음. 여러 회사 자료를 연결하는 전체 구성은 과함. 승인 사례를 기준으로 검토하는 발상만 참고 |
| [blader / humanizer](https://github.com/blader/humanizer) | 상투적인 대비, 반복 구조, 과장 등을 살피는 영어 중심 검토 | 영어 가이드에 선택적 시험 후보. 한국어에는 기존 스킬과 중복. 탐지 점수에 맞춘 말투 변경은 목표에서 제외 |
| 기존 `voice-style`, `line-editing` | 문체 기준표, 편집 이유, 문장 리듬 점검 | 소설 프로젝트와 CLI를 전제로 하는 부분이 있어 Notes에 그대로 실행하지 않음. 일반적인 편집 관점만 참고 |
| 기존 `write-like-me` | 목적·독자·매체에 맞는 사용자 글을 골라 참고 | 저자가 고른 예시가 생겼을 때만 사용 검토. 편한 트위터 말투를 블로그의 목표 문체로 삼지 않음 |
| OpenAI curated `notion-research-documentation` | Notion 자료를 활용하는 연구 문서 작업 | 공식 목록에서 확인. Notion이 실제 자료 저장소가 될 때 검토; 현재는 우선순위 낮음 |

### Notes에 맞춰 추가한다면

새 스킬 하나를 더 두는 방안과 기존 집필 스킬에 선택형 검토를 넣는 방안을 비교할 수 있다. 지금은 후자가 중복을 줄이기 쉽다.

1. **구성 점검:** 문단별 주제·역할·필요한 근거를 기록하고, 중복·설명 순서·논리적 비약을 표시한다. 글의 결론을 바꾸는 제안은 원고 밖에 둔다.
2. **독자 관점 점검:** 처음 읽는 사람이 모르는 배경, 전문 용어, 생략된 행동 이유를 찾는다. 맥락상 필요한 설명만 제안한다.
3. **장르별 문장 편집:** 개인 에세이와 안내문, 영어 가이드를 구분한다. 에세이의 목소리와 안내문의 정확한 행동 조건을 각각 지킨다.
4. **보존 확인:** 주장·수치·출처·경험·시계열·필수 조건이 유지됐는지 원문과 대조한다.

이는 이번 조사의 제안이며 아직 현재 절차나 스킬에 반영하지 않았다.

## 5. 플러그인·자료 관리·편집 도구

아래는 서로 다른 종류의 도구다. Codex 카탈로그 플러그인, 외부 MCP 연결, 브라우저 확장, Obsidian 플러그인, 별도 프로그램을 구분했다. 비용은 이용 방식만 비교했으며 구체적인 구독 금액은 확정하지 않았다.

| 도구·형태 | 활용과 우선순위 | 비용·전송·권한 확인 사항 |
| --- | --- | --- |
| [Obsidian Web Clipper](https://help.obsidian.md/web-clipper) · 공식 브라우저 확장 | **높음.** 웹 자료와 하이라이트를 현재 Obsidian에 출처와 함께 보관 | 일반 클리핑은 로컬 보관 중심. [Interpreter](https://help.obsidian.md/web-clipper/interpreter)에서 외부 모델을 선택하면 자료 전달 범위와 모델 이용료를 별도로 확인 |
| [Zotero + Connector](https://www.zotero.org/support/quick_start_guide) · 문헌 관리자·브라우저 확장 | 중상. 논문·보고서·서지와 인용 자료를 여러 글에서 재사용할 때 | 기본 앱은 무료. 선택적 첨부파일 클라우드 저장은 별도 이용 조건 확인. 기존 Obsidian을 폐기할 필요 없음 |
| [zotero-mcp](https://github.com/54yyyu/zotero-mcp) · 제3자 MCP | Zotero를 실제로 쓰게 된 뒤 읽기 전용 연결 시험 | [설정 문서](https://github.com/54yyyu/zotero-mcp/blob/main/docs/configuration.md)의 local read-only와 쓰기 모드를 구분. 로컬 자료 접근과 모델에 전달되는 본문 범위도 따로 확인 |
| [Readwise Reader / 공식 MCP](https://docs.readwise.io/tools/mcp) · 구독형 독서·연결 서비스 | 중간. 읽은 문서와 하이라이트를 다시 찾는 일이 많을 때 | 클라우드 저장·구독 부담. 공식 도구에는 읽기 외 수정 기능도 있으므로 연결 권한 확인. Zotero와 용도가 일부 겹치지만 서지 관리보다 읽고 재발견하는 흐름에 초점 |
| [Vale](https://docs.vale.sh/) · 로컬 검사 CLI | 중간. UI 명칭·용어·정해진 표기 위반을 반복해서 찾을 때 | [사용자 정의 규칙](https://docs.vale.sh/topics/styles) 관리 필요. 한국어 문맥 판단은 사람/모델 검토로 남기고 우선 경고만 출력. 현재 검사기로 충분하면 추가 도입 보류 |
| [Obsidian Linter](https://github.com/platers/obsidian-linter) · 커뮤니티 플러그인 | 낮음. 제목·공백·목록·YAML 정리가 반복적으로 번거로울 때 | 저장 문서를 수정하므로 사본과 좁은 규칙으로 시험. 날짜·frontmatter·코드·인용의 변경을 주의 |
| [DeepL Write](https://support.deepl.com/hc/en-us/articles/6318834492700-About-DeepL-Write) · 외부 편집 서비스 | 공개 가능한 짧은 문단과 영어 가이드의 대안 표현 비교 후보 | 현재 공식 목록에 한국어 포함. 무료 이용 범위와 별도 유료 상품이 있음. 한국어 문체 적합성과 주장 보존은 직접 비교 필요 |
| [Grammarly](https://support.grammarly.com/hc/en-us/articles/115000090971-Does-Grammarly-support-languages-other-than-English) · 외부 편집 앱·확장 | 영어 가이드 우선, 한국어 문장 제안은 보조 비교 | 현재 한국어 제안 지원. 같은 문서의 문단 재작성 지원 언어에는 한국어가 없음. 무료/유료 기능과 입력 전송 범위를 구분 |
| Ahrefs · 현재 Codex 카탈로그 플러그인 | 후순위. 검색 수요·경쟁 문서·발견 가능한 주제를 확인할 때 | 계정·연결·유료 이용 조건은 도입 전에 확인. 문체 교정 효과로 평가하지 않음 |
| Notion · 현재 Codex 카탈로그 플러그인 | 후순위. 여러 사람이 같은 자료함과 편집 현황을 관리할 때 | 기존 Obsidian/Markdown을 옮기는 비용까지 고려. 지금은 새 저장소를 늘릴 이유가 약함 |

### 권한과 자료 전달의 기준

새 서비스의 교정 품질은 이미 공개된 문단으로 먼저 비교한다. 비공개 기록과 원고는 시험용으로 전달하지 않는다. MCP는 필요한 읽기 범위부터 검토하고, 자료 수정·삭제 기능과 외부 저장은 따로 확인한다. 설치 전에는 소스·의존성·라이선스와 요청 권한을 점검한다.

## 6. 저자가 제공하면 가장 도움이 되는 것

블로그나 트위터 전체를 전달하는 것보다 **좋다고 생각하는 문단과 그 이유**가 목표 문체를 정하는 데 직접적이다. 오래된 글이나 편한 말투는 생각의 배경 자료로 두고, 현재 목표와 맞는 문단을 따로 고른다.

권장 최소 묶음:

- 마음에 드는 문단 5~10개. 본인 글과 다른 사람 글 모두 가능하며 출처를 함께 남긴다.
- 어색했던 문단 3~5개와 수정본. 가능하면 “왜 이쪽이 나은가”를 한 줄 적는다.
- 수정하지 않고 유지하고 싶은 문단 2~3개. 교정기가 괜히 건드리지 않아야 하는 예시로 쓴다.
- 글 종류마다 목표 독자와 설명 수준. 예: “제품을 처음 켠 사람”, “AI를 사용하지만 개발자는 아닌 사람”.

예시 메모는 “이쪽이 더 자연스러움”만 적어도 시작할 수 있다. 이후에는 “필수 작업임이 드러남”, “내가 하지 않은 주장을 덧붙이지 않음”, “앞 문단을 되풀이하지 않음”처럼 이유를 구체화하면 된다.

## 7. 적용을 결정하기 위한 작은 비교 시험

추천 시험은 **개인 에세이·사건 회고·사용 가이드에서 한 부분씩**, 총 세 표본이다. 원본은 보존하고 결과물을 공개 경로에 두지 않는다. 영어 가이드 도구는 별도 영문 표본으로 비교한다.

| 항목 | 비교 방법 |
| --- | --- |
| 기준본 | 현재 편집 절차를 적용한 결과 |
| 개선 후보 | 구성 점검과 선택한 새 교정 경로를 적용한 결과. 여러 변경을 한꺼번에 넣지 않고 차이를 추적 |
| 필수 통과 조건 | 주장·이름·수치·날짜·링크·경험·순서·필수/선택 조건 보존 |
| 편집 품질 | 읽기 쉬움, 설명 순서, 불필요한 수정, 저자의 목소리, 번역투의 감소 |
| 운영 비용 | 같은 입력에서 실제 소요 시간, 호출 수와 확인 가능한 토큰 사용량 기록 |
| 최종 판단 | 저자가 두 결과를 읽고 선호와 이유를 선택. 가능하면 도구 이름을 가리고 비교 |

변경률이나 AI 문체 탐지 점수는 보조 기록으로만 쓴다. 수정할 필요가 없는 원문을 그대로 통과시키는 것도 좋은 결과로 평가한다. 첫 시험에서 얻은 승인·거절 사례를 사례집에 넣고 이후 같은 문제를 다시 확인한다.

## 8. 다음 작업 제안과 이번 완료 범위

다음 적용 작업은 **기존 humanize-korean과 원본의 차이 검토 → 승인 사례집과 구성 점검 양식 준비 → 세 표본 비교 → 채택할 변경만 반영** 순서를 권한다. Web Clipper와 Zotero/Readwise의 설치·연결은 별도 선택으로 남긴다.

이번에는 로컬 스킬·교정본, 외부 원문, 공식 문서, 카탈로그를 조사하고 이 문서와 조사 기록을 작성했다. 원고·교정 기준·설치 상태·계정 권한은 변경하지 않았으며 커밋·푸시·게시도 하지 않았다. 위 추천은 실제 교정 실험 전의 적합성 판단이다.
