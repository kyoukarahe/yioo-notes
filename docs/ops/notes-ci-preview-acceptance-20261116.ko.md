# Notes CI·병합·배포 인수 기록

작성: 2026-11-16 KST
상태: CI·병합·배포와 최종 운영 파일/브라우저 대조 완료 (02:54 KST)

## 반영 결과

- [PR #1](https://github.com/kyoukarahe/yioo-notes/pull/1): Linux Astro/manual 독립 Docker 검증과 Windows 배포 보호 검사, 같은 산출물을 서빙하는 Compose preview. 병합·업로드 기준 `fca22ac302f7d87cb900080912a6cbeb3fc8523e`.
- [PR #2](https://github.com/kyoukarahe/yioo-notes/pull/2): 로컬에서도 미추적 코드와 미커밋 소스를 거부하도록 입력 경계 보완. 최종 main `cfbca2891715e202cae21fce158d6f0226a2cd35`.
- 후속 PR은 CI 입력 검사만 변경했다. 공개 글·이미지·제품 소스·렌더러·게시 스크립트는 실제 업로드 기준과 동일하다. 이를 이유로 운영 파일을 다시 업로드하지 않았다.
- 원래 작업 폴더의 main도 최종 SHA로 갱신했다. 기존 두 운영 문서는 새 CI 항목을 제외한 이전 전체 내용을 대조했고, 교정 기준·집필 스킬·AGENTS 등 다른 네 수정 파일은 해시가 유지됐다. 초고·미추적 자료는 스테이징하지 않았다.

## CI 검증

| 단계 | 실행 | 결과 |
| --- | --- | --- |
| 최초 정상 | [43740569428](https://github.com/kyoukarahe/yioo-notes/actions/runs/43740569428) | 세 작업 PASS |
| 실제 오류 주입 | [43740794102](https://github.com/kyoukarahe/yioo-notes/actions/runs/43740794102) | 공개 영역의 `status: draft`를 거부, 의도한 FAIL |
| 복구·Compose 경로 | [43741132874](https://github.com/kyoukarahe/yioo-notes/actions/runs/43741132874) | 세 작업 PASS, 공개 상태 복구 후 병합 |
| 최초 main | [43741373506](https://github.com/kyoukarahe/yioo-notes/actions/runs/43741373506) | 세 작업 PASS |
| 입력 경계 보완 | [43742441981](https://github.com/kyoukarahe/yioo-notes/actions/runs/43742441981) | 실제 Git 상태로 미추적 helper·변경 파일 거부, 세 작업 PASS |
| 최종 main | [43742701304](https://github.com/kyoukarahe/yioo-notes/actions/runs/43742701304) | 세 작업 PASS |

각 renderer의 실제 Compose 시작 → HTTP 파일 대조 → Chromium 탐색·비교 컨트롤 → 종료를 확인했다. 20개 글/263개 파일, 1440px·390px의 인덱스와 한영 가이드, 카테고리·태그·관련 글·목차, 이미지·2/3상태 비교를 검사했다. loopback에서는 fallback footer만 검사한다.

이미지 크기는 약 340.6MB, 보고서 업로드는 약 2.23MB/renderer였다. 컨테이너는 읽기 전용, uid 1000:1000, 1 CPU/256MiB 제한이다. 최초 검사 뒤 메모리 스냅샷은 34.2/33.58MiB였으며 최고 사용량을 측정한 값은 아니다. 보고서는 7일 보존·20MiB/job 상한이며 비공개 소스나 전체 산출물을 업로드하지 않는다.

## 운영 배포

- 배포 전에 계정·리전·버킷 버전 관리·CloudFront 대상을 확인했다.
- 병합된 깨끗한 작업 폴더에서 기존 `publish:posts`의 dry-run 뒤 `--upload --confirm-full-release --no-wait`를 실행했다. 공개 글 20개, 파일 263개, 삭제 0개.
- CloudFront 무효화는 2026-11-16 02:32 KST에 완료됐다.
- S3 index/RSS의 새 VersionId, MIME과 no-cache를 확인했다. 루트·Tools·API health·Notes sitemap·RSS는 HTTP 200이다.
- 공개 HTTPS 263개 파일이 실제 업로드 직전 기록된 SHA-256과 모두 일치했다. 실패 0개.
- 운영 Chromium 검사 PASS: 1440px·390px에서 인덱스 → 한영 가이드, 언어 전환, 카테고리·태그·관련 글·목차, 이미지 로드와 2/3상태 비교를 실제 조작했다. 가로 넘침·본문 범위·페이지 오류 검사도 통과했고 대표 화면을 확인했다.
- 운영 공통 푸터는 실제 shared loader로 중앙 fragment와 CSS를 로드하고 fallback을 교체했으며, 링크 6개가 보였다. loopback fallback 검사와 구분한 결과다.

배포 전에 263개 기존 S3 VersionId를 보존했다. 롤백이 필요하면 기존 버전을 확인하고 승인된 전체 릴리스를 dry-run 후 재배포한다. 작업 폴더를 강제로 초기화하거나 기존 자료를 삭제하지 않는다.

## 검증 중 발견한 조건

- 이 PC에서 Node의 외부 연결이 간헐적으로 실패하거나 5분 예산을 넘겼다. 운영 HTTP 대조는 실제 공개 URL에 Windows HTTP 클라이언트를 사용했고, UI는 Chromium의 실제 탐색으로 별도 확인했다. 네트워크 응답이나 렌더링을 모사하지 않았다. 현장용 검사는 네트워크 예산만 10분으로 늘렸고 동일한 UI 판정 조건을 유지했다.
- `posts.manifest.json`은 게시 시 `generatedAt`이 갱신된다. 운영 대조 기준은 이전 로컬 검사 manifest가 아니라, 실제 업로드 직전 publisher가 출력한 263개 파일 해시 목록이다. 배포 기록·로컬 업로드 파일·운영 응답의 일치를 확인한다.
- 로컬 Docker 엔진은 설치하지 않았다. 현재 PC의 Docker preview 실행은 미검증이며, hosted Linux에서 같은 Compose 경로를 검증했다. 자동 CD·branch protection·다른 담당 인증·Mail VM은 변경하지 않았다.
- 기존 의존성 감사 경고 18개(critical 1개)는 별도 검토 항목이다. 이번 변경은 기존 패키지 버전을 올리지 않았다. 운영 Notes는 정적 파일이며 Astro 이미지 처리 서버를 제공하지 않는다. 이것을 전체 의존성 안전 판정으로 확대하지 않는다.

## 기록 보관

- 배포 로그, 이전 S3 버전, HTTP 대조 결과와 화면 검증 기록은 로컬에 따로 보관했다.
- 인증값·기존 비공개 원고는 이번 커밋이나 CI artifact에 추가하지 않았다.
