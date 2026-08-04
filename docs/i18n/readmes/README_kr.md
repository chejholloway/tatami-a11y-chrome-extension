<p align="center">
  <img src="../../extension/public/logo.png" alt="tatami-a11y 로고" width="120" />
</p>

## 이 README를 당신의 언어로 읽어보세요

| Language                                      | README                               |
| :-------------------------------------------- | :----------------------------------- |
| 🇺🇸 English                                    | [README.md](../../../README.md)      |
| 🌐 العربية (Arabic)                           | [README_ar.md](./README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./README_kr.md)       |

### 🙏🏽 번역 감사

[Mark Mind](https://www.markmind.dev/) 님께 번역을 가능하게 해주신 점에 감사드립니다.

# tatami-a11y Chrome 확장

`tatami-a11y` 구성 요소의 접근성 문제를 감사하는 Chrome 확장 프로그램입니다. 활성 탭에서 `tatami-a11y` 구성 요소를 스캔하고 자동화된 Axe 검사를 실행하여 DevTools 패널 또는 팝업(선호에 따라)을 통해 실행 가능한 수정 스니펫과 함께 결과를 표시합니다.

## ⚠️ 설치 전에: 이 확장 프로그램은 아직 출시되지 않은 `tatami-a11y` 버전이 필요합니다

스캐너는 페이지에서 `data-tatami-component`
속성을 찾아 구성 요소를 감지합니다. **이 속성은 현재 게시된 `tatami-a11y`(1.2.0)에는
존재하지 않습니다.** 핵심 라이브러리 릴리스가 이 속성을 추가할 때까지, 이 확장
프로그램은 게시된 패키지를 실행하는 실제 페이지에서 어떤 구성 요소도 찾지 못합니다.
그 외의 모든 것(패널, 팝업, 감사 UI, 스니펫 생성기)은 작동하지만, 실제 감지 단계는
아직 감지할 것이 없습니다.

이것이 "빌드되고 테스트됨"과 "실제 사이트에서 유용함" 사이를 가르는
유일한 진짜 장애물입니다. 이는 핵심 라이브러리에 대한 별도의 명시적으로 검토된
변경으로 진행 중입니다 — `DATA_ATTR_PROPOSAL.md`(생성되면) 또는 프로젝트의
추적 이슈를 참조하세요.

## 어떤 기능을 제공하나요

`tatami-a11y` 구성 요소를 사용하는 페이지에서 DevTools 패널을 열거나
확장 프로그램 아이콘을 클릭하면, 확장 프로그램은 다음을 수행합니다:

- `data-tatami-component`를 통해 `tatami-a11y` 구성 요소를 발견(위 핵심 릴리스 대기 중)
- WCAG 2.1 AA/AAA 및 모범 사례 규칙을 사용하여 각 구성 요소에 대해 Axe 검사 실행
- 영향 수준과 WCAG 지침과 함께 위반 사항 표시
- 일반적인 위반에 대한 복사 가능한 수정 스니펫 생성
- 전용 패널에서 `tatami-a11y` 특정 콘솔 경고 캡처
- 문서, Storybook, 데모 사이트에 대한 빠른 링크 제공

전체 워크스루는 [USAGE_kr.md](../usage/USAGE_kr.md)를 참조하세요.

## 현재 상태

**인터페이스:** DevTools 패널(주)과 팝업(보조, 빠른 1회성 스캔용). 둘 다 동일한 스캔/감사 로직을 공유합니다.

**구현 및 테스트 완료:**

- Axe-core 통합 페이지 스캐너
- 삭제 처리된 렌더링, 포커스 관리, 감소된 동작 지원을 갖춘 감사 패널
- 10개 이상의 일반적인 위반 유형을 다루는 스니펫 생성기
- 콘솔 경고 인터셉터(100개 항목 버퍼링)
- 빠른 링크 대시보드
- 확장 프로그램 자체 UI를 WCAG 2.2 AA로 감사 — `WCAG-2.2-AA-AUDIT-REPORT.md` 참조
- 단위/통합 테스트 145개, E2E 테스트 14개 모두 통과; `main`에서 CI 초록색

**권한 모델:** `activeTab` + `scripting`만 사용. 팝업 또는 패널 트리거를 통한 주문형 주입 — 항상 실행되는 콘텐츠 스크립트 없음, 호스트 권한 없음.

**알려진 제한 사항(솔직하게):**

- 구성 요소를 실제로 감지하려면 출시되지 않은 `tatami-a11y` 코어 업데이트(`data-tatami-component`)가 필요 — 위 경고 참조
- Chrome에 한정하여 테스트됨. 다른 Chromium 브라우저(Edge, Brave)는 시도되지 않음
- 경고 버퍼 제한(팝업에서 50, 인터셉터에서 100)이 하드코딩되어 있으며 설정할 수 없음
- CI에서 적용 범위 임계값이 강제되지 않음

## 개인정보 보호

모든 처리는 브라우저에서 로컬로 이루어집니다. 어떤 것도 어디로도 전송되지 않습니다. [PRIVACY.md](../../../PRIVACY.md)를 참조하세요.

## 설치

```bash
pnpm install
```

pnpm이 없다면: `npm install -g pnpm`

## 빌드

```bash
pnpm build
```

`dist/`로 출력됩니다.

## 미리보기

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. 개발자 모드 활성화
4. Load unpacked → `dist/` 선택

## 테스트

```bash
pnpm test        # 단위/통합
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## 주요 프로젝트 파일

- `extension/manifest.json` — MV3 매니페스트
- `extension/background.ts` — 서비스 워커, 메시지 처리, 주입
- `extension/popup.ts` / `extension/panel.ts` — 두 인터페이스
- `extension/scanner.ts` — 스캐너 + Axe 통합
- `extension/audit-panel.ts` — 감사 UI 로직
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — 버전 기록(Keep a Changelog, 시맨틱 버전 관리)

## 기여

[CONTRIBUTING.md](../../../CONTRIBUTING.md)를 참조하세요.

## 보안

- 사용자 페이지에서 파생된 모든 콘텐츠는 렌더링 전에 `escapeHtml`을 통해 삭제 처리됩니다
- Axe-core 실패는 던지지 않고 포착됩니다
- 최소 권한 모델. 외부 데이터 전송 없음
- 확장 프로그램 페이지용 CSP가 `manifest.json`에 정의되어 있습니다

---

이 확장 프로그램은 적극적으로 유지 관리됩니다. 기여를 환영합니다.
