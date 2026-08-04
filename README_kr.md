<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y 로고" width="120" />
</p>

## 이 README를 당신의 언어로 읽어보세요

| 언어                                          | README                             |
| :-------------------------------------------- | :--------------------------------- |
| 🇺🇸 English                                    | [README.md](README.md)             |
| 🌐 العربية (Arabic)                           | [README_ar.md](README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](README_kr.md)       |

### 🙏🏽 번역 감사

[Mark Mind](https://www.markmind.dev/) 님께 번역을 가능하게 해주신 점에 감사드립니다.

# tatami-a11y Chrome 확장

`tatami-a11y` 구성 요소에 대한 접근성 감사를 제공하는 Chrome 확장 프로그램입니다. 활성 탭에서 tatami-a11y 구성 요소를 스캔하고 자동화된 Axe 접근성 검사를 실행하며 실행 가능한 수정 스니펫과 함께 결과를 표시합니다.

이 확장 프로그램은 **DevTools 패널**(주 인터페이스, 활발한 개발 워크플로용)과 **팝업**(보조 인터페이스, 빠른 일회성 스캔용)의 두 가지 인터페이스를 제공합니다. 전체 워크스루는 [USAGE_kr.md](USAGE_kr.md)를 참조하세요.

## 어떤 기능을 제공하나요

tatami-a11y 구성 요소를 사용하는 페이지에서 DevTools 패널을 열거나 확장 프로그램 아이콘을 클릭하면, 확장 프로그램은 다음 작업을 수행합니다:

- `data-tatami-component` 속성으로 tatami-a11y 구성 요소를 발견
- WCAG 2.1 AA/AAA 및 모범 사례 규칙을 사용하여 각 구성 요소에 대해 Axe 접근성 검사 실행
- 확장 프로그램 자체 UI를 WCAG 2.2 AA로 감사(자세한 내용은 [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md) 참조)
- 영향 수준(치명적, 심각, 중간, 사소) 및 WCAG 지침을 포함한 위반 사항 표시
- 일반적인 접근성 문제를 수정하기 위한 복사 가능한 코드 스니펫 생성
- 전용 패널에서 tatami 특정 콘솔 경고 캡처
- 문서, Storybook, 데모 사이트에 대한 빠른 링크 제공

## 현재 상태

**[USAGE_kr.md](USAGE_kr.md)** — 확장 프로그램 사용 가이드

**완전히 구현된 기능:**

- JetBrains Mono Nerd Font UI 디자인이 적용된 DevTools 감사 패널
- 빠른 단일 페이지 스캔을 위한 팝업 빠른 접근 인터페이스
- Axe-core 통합이 포함된 페이지 스캐너(WCAG 2.1 AA/AAA + 모범 사례)
- escapeHtml 위생, 포커스 관리, 감소된 동작 지원이 포함된 감사 패널 UI
- 10개 이상의 일반적인 위반 유형에 대한 수정 템플릿이 포함된 스니펫 생성기
- tatami 특정 경고용 콘솔 경고 인터셉터(100개 항목까지 버퍼링)
- 문서, Storybook, 데모, GitHub, npm에 대한 링크가 포함된 빠른 링크 대시보드
- 확장 프로그램 자체 UI(팝업 + 감사 패널)에 대한 WCAG 2.2 AA 감사 — 클린 상태로 확인됨

**테스트 범위:**

- 145개의 단위/통합 테스트(모두 통과)
- Playwright를 사용하는 14개의 E2E 테스트(모두 통과)
- TypeScript 컴파일: 깨끗함(오류 없음)
- 빌드 시스템: Vite + TypeScript, `dist/`에 출력
- CI: `main` 브랜치에서 모든 작업이 녹색(lint, typecheck, 단위 테스트, E2E, 종속성 검사, 매니페스트 검증)

**권한 모델:**

- `activeTab` + `scripting` 권한만 사용
- 팝업/패널 트리거를 통한 주문형 주입(항상 실행되는 콘텐츠 스크립트 없음)
- 호스트 권한 없음(스캔하려면 사용자가 명시적으로 팝업 또는 패널을 열어야 함)

**알려진 제한 사항:**

- 비Chrome Chromium 브라우저(Edge, Brave 등)에서 테스트되지 않음
- 팝업에서 경고 제한이 50, 인터셉터에서 100으로 하드코딩됨
- CI에서 적용 범위 임계값이 강제되지 않음

## 개인정보 보호정책

이 확장 프로그램은 모든 데이터를 브라우저에서 로컬로 처리합니다. 데이터가 외부 서버로 전송되지 않습니다. 자세한 내용은 [PRIVACY.md](PRIVACY.md)를 참조하세요.

## 설치

이 저장소는 `pnpm`을 사용합니다.

```bash
pnpm install
```

아직 pnpm을 설치하지 않은 경우 먼저 전역으로 설치하세요:

```bash
npm install -g pnpm
```

## 빌드

빌드 프로세스는 TypeScript를 컴파일하고 확장 프로그램 진입점을 번들합니다.

```bash
pnpm build
```

이렇게 하면 확장 프로그램 파일이 `dist/`에 출력됩니다. 빌드된 `popup.html`은 매니페스트 구성과 일치하도록 `dist/extension/popup.html`에 출력됩니다.

## 미리보기

이것은 Chrome 확장 프로그램이므로 브라우저에서 미리보기는 `dist/`에서 압축 해제된 확장 프로그램을 로드하여 처리됩니다.

1. 빌드 실행:
   ```bash
   pnpm build
   ```
2. Chrome을 열고 `chrome://extensions`로 이동합니다.
3. 개발자 모드를 활성화합니다.
4. `Load unpacked`를 클릭하고 `dist/` 폴더를 선택합니다.

## 테스트

단위 및 통합 테스트 스위트 실행:

```bash
pnpm test
```

Playwright로 E2E 테스트 실행:

```bash
pnpm e2e
```

빌드 없는 유형 검사:

```bash
pnpm typecheck
```

코드베이스 린트:

```bash
pnpm lint
```

## 주요 프로젝트 파일

- `package.json` — npm 스크립트 및 종속성 선언
- `tsconfig.json` — TypeScript 컴파일 설정
- `vite.config.ts` — 번들링 및 출력 구성
- `extension/manifest.json` — Chrome 확장 프로그램 매니페스트(Manifest V3)
- `extension/background.ts` — 서비스 워커 메시지 처리기 및 주입 로직
- `extension/popup.ts` — 팝업 UI 및 런타임 동작
- `extension/panel.ts` — DevTools 감사 패널 UI 및 런타임 동작
- `extension/devtools.html` — DevTools 패널 등록 페이지
- `extension/scanner.ts` — 페이지 스캐너 및 Axe 통합
- `extension/audit-panel.ts` — 주입 가능한 감사 패널 UI 로직
- `extension/snippet-generator.ts` — 수정 스니펫 생성
- `extension/warning-interceptor.ts` — 콘솔 경고 캡처
- `extension/quick-links.ts` — 빠른 링크 기능 및 스타일

## 디렉토리 구조

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── devtools.html
│   ├── devtools.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── panel.html
│   ├── panel.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── public/
│   │   ├── logo.png
│   │   ├── favicon.ico
│   │   ├── fonts/ (JetBrains Mono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (단위/통합 테스트)
│   │   └── e2e/ (Playwright 테스트)
│   └── dist/ (빌드 출력, git에서 무시)
├── README.md (및 8개 번역)
├── USAGE.md (및 8개 번역)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## 기여

개발 환경 설정, 코딩 지침 및 테스트 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요.

## 보안 고려 사항

- 모든 사용자 페이지 파생 문자열(선택기, 속성 값, 텍스트 콘텐츠)는 popup.ts, audit-panel.ts, quick-links.ts에서 렌더링되기 전에 `escapeHtml`을 통해 위생 처리됩니다
- Axe-core 실패는 예외를 던지는 대신 포착되어 빈 배열을 반환합니다
- 권한 모델은 최소: `activeTab` + `scripting`만
- 외부 서버에 데이터가 전송되지 않습니다. 모든 처리는 로컬입니다
- 확장 프로그램 페이지에 대한 콘텐츠 보안 정책이 `manifest.json`에 정의되어 있습니다

## 유지 관리자를 위한 참고 사항

- `dist/`는 의도적으로 git에서 무시되며 절대 커밋하지 않아야 합니다.
- 확장 프로그램은 서비스 워커 백그라운드 스크립트와 함께 Manifest V3를 사용합니다.
- E2E 테스트는 Playwright의 Chromium으로 헤드리스로 실행되며 CI에서 안정적입니다.
- 확장 프로그램은 특히 Chrome에 대해 테스트되었습니다. 다른 Chromium 브라우저는 테스트되지 않았습니다.

## 알려진 문제

- 하드코딩된 제한(팝업에서 50 경고, 인터셉터에서 100)은 구성 가능해야 함
- CI에서 적용 범위 임계값이 강제되지 않음
- 버전 관리/changelog 프로세스가 정의되지 않음
- 제거/업데이트 처리가 고려되지 않음
- 크로스 브라우저 호환성(Edge, Brave 등)이 테스트되지 않음

## 프로덕션 준비 체크리스트

**차단 항목(스토어 제출 전 수정 필수):**

- 비Chrome Chromium 브라우저(Edge, Brave 등)에서 테스트
- 버전 관리/changelog 프로세스 정의
- 제거/업데이트 처리 추가

**있으면 좋음(품질 향상이지만 차단하지 않음):**

- 경고 제한을 구성 가능하게 만들기
- CI에서 적용 범위 임계값 강제
- 접근성 감사 결과에 대한 팝업 UX 개선
- 더 포괄적인 E2E 범위 추가

---

이 확장 프로그램은 적극적으로 유지 관리됩니다. 기여를 환영하며, 특히 위에 나열된 프로덕션 준비 차단 항목에 대한 기여를 기다리고 있습니다.
