# Notes CI와 Docker preview 실행 계획

작성: 2026-11-16 KST
상태: 아래 본문은 사전 검토 당시 계획. 후속 사용자 승인으로 구현·PR 검증·main 병합·이번 수동 배포까지 완료했다. 최종 결과는 `notes-ci-preview-acceptance-20261116.ko.md`와 PR #1/#2를 따른다. Docker 호스트 설치·자동 CD는 추가하지 않았다.

## 결론

자동 검증은 공개 저장소용 GitHub-hosted 러너를 사용한다. Linux에서 Astro와 manual publisher를 각각 검증하고, 현재 Windows 배포 스크립트의 보호 검사는 별도 hosted Windows 작업으로 유지한다. Docker preview는 검증한 정적 파일을 그대로 서빙한다.

이번 인계의 `먼저 계획 확인 → 구현/CI PR → 별도 main 병합 확인` 순서를 따른다. 운영 배포, AWS 조회·업로드, Notes self-hosted 러너 등록, Mail VM 사용, 다른 담당 인증 변경은 범위에 넣지 않는다.

## 확인한 현재 상태

| 항목 | 확인 결과 |
| --- | --- |
| 저장소 | `kyoukarahe/yioo-notes`, public, 기본 main |
| 로컬/원격 main | 모두 `3e189290cc92cdbadbd383fe7398ed0c304d10aa` |
| 원격 CI | workflow 0개, 실행 이력 0개. 등록 러너 목록이나 조직 정책은 조회하지 않음 |
| 기존 작업 | 집필 스킬·문서 등 미커밋 변경 있음. 이번 CI 후보에 섞지 않음 |
| 빌드 | Astro build와 `publish:posts` 모두 `dist/notes` 사용 |
| 패키지 | lockfile v3, Astro 5.18.2. 잠금 파일의 Node 요구 범위는 `18.20.8 || ^20.3.0 || >=22.0.0` |
| 브라우저 자동 검사 | 직접 사용하는 Playwright 패키지가 현재 잠금 파일에 없음 |
| 게시 콘텐츠 | Git 추적 Markdown 20개 모두 `status: published` 명시. 현재 공개 글/자산 영역의 미추적 파일은 0개 |
| 비공개 영역 | 과거 테스트 글·자산 일부가 Git에 추적되어 있음. 기존 파일은 삭제하지 않고 build context와 artifact에서 제외 |
| 공통 footer | localhost에서는 Notes fallback이 보임. 실제 공통 footer loader는 `yioo.link` 조건에서 실행 |

현재 Docker 실행 경로는 확인되지 않았다. 로컬 설치나 VM 추가는 별도 실행 환경 선택이 필요하다. Docker 정의와 hosted 검증 준비는 이와 독립적으로 진행할 수 있다.

이번에는 소스와 설정, Git 상태, 공개 API만 확인했다. 새 빌드·Docker·브라우저·CI 실행 결과는 아직 없다.

## 인계안에서 보완할 핵심

### Windows 보안 회귀를 Linux에서 조용히 건너뛰지 않는다

`scripts/test-security.mjs`는 Windows PowerShell 절대 경로와 `aws.cmd`·`npm.cmd` 테스트 실행 파일을 사용한다. Linux에 현재 명령을 그대로 넣으면 전체 검사를 수행하기 어렵다.

권장 방식:

- Markdown·JSON-LD·RSS 보호와 Node publisher의 로컬 생성/거부 조건 검사를 공통 부분으로 분리한다.
- Linux용 `test:security:portable` 진입점을 추가한다. 현재 `test:security`는 기존 Windows 검사 범위를 유지하도록 공통 검사와 Windows 배포 보호 검사를 모두 호출한다.
- hosted Windows 작업에서 승인 없는 배포 거부, 빌드 실패 시 중단, `SkipBuild`여도 검증 실패 시 중단되는 동작을 확인한다.
- 실패를 만들어 보는 보안 테스트의 명령 대역은 AWS 호출을 기록하고 즉시 실패하도록 구성한다. 실제 AWS 자격 증명을 전달하지 않고 AWS 진입이 없음을 검사한다.

운영용 `--dry-run`과 업로드를 CI 작업으로 실행하지 않는다. 기존 테스트의 잘못된 대상/미승인 인자 검사는 AWS 이전에 거부되는 부정 사례이며, 실제 배포 미리보기와 구분해 기록한다. 테스트용 대역은 안전장치의 실패 분기 확인에만 쓰고, 정식 빌드와 브라우저 검증을 대체하지 않는다.

### 두 생성 결과를 별도로 남긴다

manual publisher는 기존 `dist/notes`를 지운 뒤 다시 만든다. `test:security`에도 local publish가 포함된다. 따라서 한 작업폴더에서 차례로 실행한 마지막 결과만 보고 두 경로가 통과했다고 판단하면 안 된다.

Linux matrix의 `astro`와 `manual`을 별도 깨끗한 checkout/job으로 실행한다. 테스트용 임시 결과와 정식 인수 산출물을 구분한다. 각 최종 결과에 source commit, renderer, 파일별 SHA-256과 검사 결과를 남긴다. raw HTML 전체의 바이트 일치를 요구하기보다 URL·본문·메타데이터·탐색·footer·자산이라는 공통 요구를 비교한다.

## 구현할 범위

아래 파일명은 제안이며 기존 구조를 확인하면서 필요한 최소 집합으로 조정한다.

| 파일/영역 | 작업 |
| --- | --- |
| `.github/workflows/notes-ci.yml` | Linux 두 renderer와 Windows 보안 회귀 작업, 최소 토큰 권한, 보고서 수집 |
| `Dockerfile`, `.dockerignore` | Linux 빌드·검증 단계와 정적 preview 단계, 공개 소스 allowlist |
| `compose.preview.yml` | loopback 전용 preview, read-only 파일, 비특권 실행, 자원 한도 |
| `package.json`, `package-lock.json` | Playwright 정확한 버전과 CI/공통 보안 검사 진입점 |
| `scripts/test-security.mjs` 및 공통 검사 모듈 | 기존 Windows 검사 보존, Linux 공통 검사 분리 |
| `scripts/ci/` | 두 renderer 실행, 공개 산출물 검사, 실제 브라우저 smoke, 결과 manifest |
| `README.md`, CI 운영 문서 | 같은 커밋/산출물로 검사·preview하는 명령, 범위와 복구 방법 |

제품 UI·콘텐츠·운영 renderer 의미·배포 승인 규칙은 유지한다. 기존 publisher 변경이 필요해지면 단순 CI 연결인지 운영 동작 변경인지 먼저 구분한다.

## 실행 방식

### Linux hosted CI

러너 후보는 표준 `ubuntu-24.04`, 초기 브라우저 worker는 1이다. Node 24 LTS를 우선 후보로 하되 `npm ci`와 전체 검사를 통과한 정확한 패치 버전을 기록한다. Docker base image와 Action은 확인한 digest/full commit SHA로 고정한다. 아직 이미지 digest나 Playwright 버전을 확정한 상태는 아니다.

Node 24는 현재 공식 LTS 목록에 포함된다. Playwright는 브라우저와 OS 의존성 설치를 요구하고 CI에서 worker 1부터 시작하도록 권한다. [Node 릴리스](https://nodejs.org/en/about/previous-releases), [Playwright CI](https://playwright.dev/docs/ci).

각 renderer 작업의 실행 계약:

```text
지정 SHA의 깨끗한 소스와 허용 파일 목록 확인
npm ci
npm run check
npm run test:security:portable      # 새로 추가할 명령
npm run test:guide-steps
npm run test:image-compare
npm run test:languages

astro 작업: npm run build → npm run verify:build
manual 작업: npm run publish:posts  # 옵션 없음, 자체 verify-build 포함

공개 산출물 범위 검사
같은 정적 산출물을 서빙 → desktop/mobile 브라우저 검사
renderer별 결과 manifest와 제한된 보고서 수집
```

Windows hosted 작업은 별도 checkout에서 `npm ci`와 기존 범위를 유지한 `npm run test:security`를 실행한다. 전체 판정에는 Linux 두 작업과 Windows 회귀를 모두 포함한다. 한쪽 실패를 다른 쪽 성공으로 덮지 않는다.

### 실제 UI 확인

양쪽 renderer에서 다음을 수행한다.

- `/notes/`에서 대표 한국어 글과 영어 가이드로 이동한다.
- 카테고리·태그·관련 글·한국어/영어 전환·목차 링크를 실제 클릭해 목적지와 본문을 확인한다.
- 이미지가 실제 로드되는지, 확대 비교/양음각 비교가 대표 가이드에서 동작하는지 확인한다.
- 인덱스와 대표 글을 desktop 1440px, mobile 390px에서 확인한다. 가로 넘침, 잘린 탐색·본문, 누락 이미지가 없어야 한다.
- sitemap/RSS를 읽어 생성된 공개 글과 일치하는지 확인한다. canonical은 운영 URL을 유지하며 로컬 주소로 바꾸지 않는다.
- 공통 footer fallback은 실제 렌더링을 확인한다. loopback에서 shared-footer loader는 실행되지 않으므로 공통 자산 통합 PASS로 보고하지 않는다.

공통 footer까지 통합 검증할 때는 승인된 공개 자산의 버전/해시를 사용하고 실제 loader가 동작하는 환경을 별도로 구성한다. 개인 PAT로 private 공통 레포를 checkout하지 않는다. 테스트가 전역 함수를 주입하거나 loader를 흉내 내어 통합 성공으로 표시하지 않는다.

### Docker preview

- 검증한 renderer 결과의 같은 파일을 정적 서버 이미지에 넣고 파일별 해시를 대조한다. preview에서 원고를 다시 렌더링하지 않는다.
- source SHA, renderer, output manifest 해시, image digest를 화면 밖의 운영 기록에 남긴다.
- host bind는 `127.0.0.1`만 사용한다. 예시 포트는 8798이며 실행 전에 점유와 공통 환경 배정을 확인한다.
- 컨테이너는 비특권 사용자, read-only 파일, 필요한 임시 폴더만 허용한다. Docker socket·개인 작업폴더·자격 증명 폴더를 mount하지 않는다.
- 초기 한도 후보는 preview 1 CPU/256 MiB, 빌드·브라우저 검증 2 CPU/4 GiB다. 측정 전 운영 보장은 하지 않으며 부하와 완료 시간을 보고 조정한다.
- 로컬 실행 자료는 Notes 전용 폴더에 둔다. Docker 설치와 다른 서비스의 운영 환경 변경은 별도 검토 대상이다.

## 공개 자료와 artifact의 경계

Docker context는 필요한 package/lock/config, `src`, 빌드·검사 스크립트, `content/posts`, 승인된 `public/notes`만 허용한다. `.git`, `.env`, 초고·비공개 폴더, `_workspace`, 개인 운영 문서, 기존 `node_modules`·`dist`·보고서는 제외한다. `COPY . .`에 의존하지 않는다. `.dockerignore`는 context 전달 전에 제외 파일을 걸러낼 수 있다. [Docker build context](https://docs.docker.com/build/concepts/context/).

Git 추적 여부와 `status: published`를 모두 검사한다. 현재 20개 글은 명시 상태를 갖추고 있다. `public`에 파일이 있다는 이유만으로 미승인 자료를 자동 승인하지 않는다. 이번 CI PR에는 기존 문서·초고·이미지 변경을 포함하지 않는다.

CI artifact는 생성된 공개 정적 파일, 검사 결과, 해당 공개 화면의 스크린샷과 manifest만 포함한다. 소스 트리 전체·환경 변수·전체 홈 디렉터리·토큰·개인 폴더 목록은 수집하지 않는다. 실패 로그도 같은 경계를 지킨다. 초기 제안은 보고서 7일 보존, 실행당 업로드 100 MiB 상한이며 실제 산출물 크기를 측정해 확정한다. 캐시는 최초 연결에서는 생략하고 필요할 때 lockfile/OS/버전으로 구분한다.

기존 `content/private`의 테스트 자료는 이 연결 작업에서 삭제하거나 다시 공개하지 않는다. source의 별도 정리 필요 여부는 CI 연결과 분리해서 보고한다.

## workflow 보안과 인증 권한

- push/PR 검사는 표준 GitHub-hosted 러너만 사용한다. `pull_request_target`에서 PR 코드를 실행하지 않는다.
- `GITHUB_TOKEN`은 `contents: read`, checkout의 `persist-credentials`는 false로 둔다.
- Actions 참조는 공식 저장소에서 확인한 full commit SHA로 고정한다. 사용자 PR의 제목·본문을 shell 코드로 직접 삽입하지 않는다.
- production secrets, 개인 PAT, AWS 키를 workflow에 전달하지 않는다.
- matrix는 `fail-fast: false`로 독립 결과를 남기고, PR 단위 concurrency와 timeout으로 불필요한 중복 실행을 줄인다. 이 concurrency를 PC 전체 실행 잠금으로 설명하지 않는다.

위 최소 권한과 SHA 고정은 [GitHub 보안 지침](https://docs.github.com/en/actions/reference/security/secure-use)에 따른다.

공개 저장소나 실행 기록을 읽을 수 있다는 사실만으로 workflow 쓰기 권한을 판단하지 않는다.

| 작업 | 권한/처리 |
| --- | --- |
| 로컬 파일 구현·검사 | PAT 권한 추가 불필요 |
| `.github/workflows` 게시 | Notes PAT의 Workflows write 확인·필요 시 사용자 직접 추가 |
| 공개 run 조회 | 공개 자료와 추가 권한이 필요한 작업을 구분 |
| 수동 시작·재실행·취소 | 실제 수행을 승인한 경우에만 Actions write 필요 여부 확인 |
| hosted runner 사용 | self-hosted 등록용 Administration 권한 불필요 |
| main 병합·branch protection | 별도 승인. CI PR 승인에 자동 포함하지 않음 |

근거: [workflow 파일 게시 권한](https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents), [Actions 읽기·재실행 권한](https://docs.github.com/en/rest/actions/workflow-runs).

토큰은 채팅이나 파일로 받지 않는다. 새 토큰이 필요한 경우에만 Notes 전용 로컬 입력 도구를 사용한다.

## 구현과 인수 순서

1. **범위 승인:** 아래 승인 묶음을 확정한다.
2. **깨끗한 기준 준비:** 최신 원격 SHA를 재확인하고 `codex/notes-ci-preview` 작업 브랜치를 별도 깨끗한 작업 위치에 준비한다. 현재 dirty 원고/문서 변경을 옮기거나 포함하지 않는다.
3. **로컬 구현:** Docker/검증/workflow 후보를 만들고 정적 검사, Windows 기존 안전장치, 가능한 로컬 생성 경로를 확인한다. Linux/Docker 결과가 없으면 그 부분을 미검증으로 남긴다.
4. **CI PR 게시:** Workflows 권한을 확인한 뒤 CI 변경만 commit/push하고 PR을 만든다. Linux 두 renderer와 Windows 회귀의 실제 run SHA·결과를 기록한다.
5. **FAIL 후 복구 확인:** CI 검증 브랜치에서 공개 테스트용 메타데이터 오류 등 실제 검사가 잡아야 할 실패를 일시적으로 넣어 FAILED를 확인하고 원래 정상 내용으로 복구한다. 단순 `exit 1` 연출로 대체하지 않는다. 실패/복구 commit과 run을 PR ledger에 함께 남긴다.
6. **preview 인수:** 승인된 커밋의 동일 산출물을 Docker로 서빙해 화면·파일 해시·실행/종료를 확인한다. 로컬 엔진 준비가 안 되면 hosted Docker 검증과 로컬 preview 미검증을 구분한다.
7. **main 반영 승인:** PR 결과, 남은 한계, 자원·시간·이미지 크기를 보고한 뒤 별도 병합 승인을 받는다. 병합했다면 main의 실제 run도 확인한다. required check 지정은 별도 결정이다.

외부 변경이 없는 지금은 PR ledger를 작성하지 않는다. PR이 생기면 성공뿐 아니라 실제 실패, 수정 이유, 복구 결과를 동일한 기록에 남긴다.

## 실패와 복구

| 발생 조건 | 영향 | 대응 |
| --- | --- | --- |
| Linux에서 Windows 전용 검사 실행 | 해당 job 실패. 현재 소스로 예상되는 호환성 문제 | 공통 검사/Windows 회귀를 분리하고 두 결과를 모두 요구 |
| 두 publisher가 같은 출력 경로 사용 | 한 경로 결과가 덮여 검증을 잘못 판단할 수 있음 | 독립 checkout과 renderer별 manifest로 재검증 |
| 비공개 파일을 Docker/보고서에 포함 | 공개 저장소 CI에서 노출 가능. 현재 빌드 정의는 아직 없으며 발생 가능성은 구현에 따라 달라짐 | 입력·artifact allowlist와 누출 검사 통과 전 업로드 금지 |
| Docker 또는 브라우저 실행 환경 미준비 | 로컬 preview 인수 지연 | hosted CI 준비는 진행하고 환경 설치/대상 선택만 별도 요청 |
| 새 workflow 자체 오류 | Notes CI 지연, 운영 정적 사이트에는 직접 영향 없음 | 해당 CI PR 수정 또는 새 workflow만 비활성화/되돌림 |

기존 수동 발행 경로를 계속 유지한다. rollback 과정에서 원고, 기존 dist, node_modules, VM 디스크, 공유 캐시를 일괄 삭제하지 않는다. 새 preview 컨테이너만 정상 종료하고 자료 보존 정책에 따라 새 생성물을 관리한다.

## 비용과 승인 요청

공개 저장소의 표준 GitHub-hosted runner 실행은 무료 범위이며 큰 러너는 별도 과금 대상이다. artifact/cache 저장은 별도 할당량과 보존 정책을 확인한다. [GitHub Actions 과금](https://docs.github.com/en/billing/concepts/product-billing/github-actions). AWS 리소스나 운영 배포를 추가하지 않는다. 로컬 preview의 실제 메모리·디스크·시간은 실행 후 보고한다.

권장 승인 묶음은 **Notes 로컬 구현 + Linux/Windows hosted CI 구성 + 검증 브랜치/PR 게시 + 실패/복구 확인**이다. Workflows 권한 추가는 해당 시점에 사용자 로그인/인증 단계로 안내한다.

main 병합, 운영 배포, 새 Docker 설치·VM 구성, branch protection, 다른 저장소 변경은 이 묶음에서 제외한다. 실제 로컬 preview까지 완료하려면 사용할 Docker 실행 환경을 별도로 확인해야 한다.
