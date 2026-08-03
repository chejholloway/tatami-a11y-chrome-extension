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

`tatami-a11y` 구성 요소에 대한 접근성 감사를 수행하는 Chrome 확장 프로그램입니다. 활성 탭에서 tatami-a11y 구성 요소를 스캔하고 자동화된 Axe 접근성 검사를 실행하며 팝업 인터페이스에서 수정 가능한 코드 스니펫과 함께 결과를 표시합니다.

## 기능

이 확장 프로그램은 `tatami-a11y` 구성 요소 라이브러리를 브라우저 확장 프로그램으로 래핑합니다. tatami-a11y 구성 요소를 사용하는 페이지에서 확장 프로그램 아이콘을 클릭하면 다음 작업을 수행합니다:

- `data-tatami-component` 속성으로 tatami-a11y 구성 요소를 발견
- WCAG 2.1 AA/AAA 및 모범 사례 규칙을 사용하여 각 구성 요소에 대해 Axe 접근성 검사 실행
- 영향 수준(치명적, 심각, 중간, 사소) 및 WCAG 지침을 포함한 위반 사항 표시
- 일반적인 접근성 문제를 수정하기 위한 복사 가능한 코드 스니펫 생성
- 전용 패널에서 tatami 특정 콘솔 경고 캡처
- 문서, Storybook, 데모 사이트에 대한 빠른 링크 제공

**[USAGE_kr.md](USAGE_kr.md)** — 확장 프로그램 사용 가이드

## 현재 상태

**완전히 구현된 기능:**

- Axe-core 통합이 포함된 페이지 스캐너(WCAG 2.1 AA/AAA + 모범 사례)
- escapeHtml 위생, 포커스 관리, 감소된 동작 지원이 포함된 감사 패널 UI
- 10개 이상의 일반적인 위반 유형에 대한 수정 템플릿이 포함된 스니펫 생성기
- tatami 특정 경고용 콘솔 경고 인터셉터(100개 항목까지 버퍼링)
- 문서, Storybook, 데모, GitHub, npm에 대한 링크가 포함된 빠른 링크 패널

**테스트 범위:**

- 145개의 단위/통합 테스트(143개 통과, 2개는 팝업 경고 처리에서 실패)
- Playwright를 사용하는 14개의 E2E 테스트(12개 통과, 2개는 확장 프로그램 ID 감지로 인해 불안정)
- TypeScript 컴파일: 깨끗함(오류 없음)
- 빌드 시스템: Vite + TypeScript, `dist/`에 출력

**권한 모델:**

- `activeTab` + `scripting` 권한만 사용
- 팝업 트리거를 통한 주문형 주입(항상 실행되는 콘텐츠 스크립트 없음)
- 호스트 권한 없음(스캔하려면 사용자가 명시적으로 팝업을 열어야 함)

**알려진 제한 사항:**

- E2E 테스트에서 확장 프로그램 ID 감지에 간헐적 실패가 있음
- 매니페스트에 콘텐츠 보안 정책이 정의되지 않음
- 개인정보 보호정책 문서가 없음(Chrome 웹 스토어에 필요)
- 비Chrome Chromium 브라우저(Edge, Brave 등)에서 테스트되지 않음
- 팝업에서 경고 제한이 50, 인터셉터에서 100으로 하드코딩됨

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
- `extension/scanner.ts` — 페이지 스캐너 및 Axe 통합
- `extension/audit-panel.ts` — 감사 패널 UI 로직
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
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (단위/통합 테스트)
│   │   └── e2e/ (Playwright 테스트)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (및 8개 번역)
└── dist/ (빌드 출력, git에서 무시)
```

## 기여

### 버그 수정

1. `pnpm install`로 종속성을 설치합니다.
2. `extension/` 또는 루트 구성에서 코드 변경을 수행합니다.
3. 테스트 실행: `pnpm test` 및 `pnpm typecheck`.
4. 검증을 위해 빌드: `pnpm build`.
5. 수동 테스트를 위해 `dist/`에서 압축 해제된 확장 프로그램을 로드합니다.

### 기능 추가

- 권한 범위를 최소로 유지합니다(더 넓은 권한보다 `activeTab` 선호).
- 항상 실행되는 콘텐츠 스크립트 대신 주문형 스크립트 주입을 사용합니다.
- 웹 액세스 가능 리소스를 추가하는 경우 `extension/manifest.json`을 업데이트합니다.
- 새 기능에 대한 테스트를 추가합니다(단위/통합 및 적용 가능한 경우 E2E).
- 렌더링 전에 모든 사용자 파생 콘텐츠가 `escapeHtml`로 위생 처리되었는지 확인합니다.

### 코드 스타일

- 기존 TypeScript / ESM 스타일을 따릅니다.
- 테스트 또는 서비스 워커에서 사용되는 경우 내보낸 API 이름을 안정적으로 유지합니다.
- 확장 프로그램 UI에 렌더링되는 사용자 페이지 파생 콘텐츠에는 `escapeHtml`을 사용합니다.

## 보안 고려 사항

- 모든 사용자 페이지 파생 문자열(선택기, 속성 값, 텍스트 콘텐츠)는 popup.ts, audit-panel.ts, quick-links.ts에서 렌더링되기 전에 `escapeHtml`을 통해 위생 처리됩니다
- Axe-core 실패는 포착되어 빈 배열을 반환합니다
- 권한 모델은 최소: `activeTab` + `scripting`만
- 외부 서버에 데이터가 전송되지 않습니다. 모든 처리는 로컬입니다
- **누락:** 스토어 제출 전에 manifest.json에 콘텐츠 보안 정책을 추가해야 합니다

## 유지 관리자를 위한 참고 사항

- `dist/`는 의도적으로 git에서 무시되며 절대 커밋하지 않아야 합니다.
- 확장 프로그램은 Manifest V3와 백그라운드 서비스 워커 스크립트를 사용합니다.
- E2E 테스트는 Playwright의 Chromium을 사용합니다. 확장 프로그램 ID 감지 타이밍으로 인해 불안정할 수 있습니다.
- 확장 프로그램은 특히 Chrome에 대해 테스트되었습니다. 다른 Chromium 브라우저는 테스트되지 않았습니다.

## 알려진 문제

- popup.test.ts의 2개 단위 테스트가 경고 처리 엣지 케이스로 인해 실패합니다(예상 배열 길이 불일치)
- Playwright에서 확장 프로그램 ID 감지 문제로 인해 2개 E2E 테스트가 간헐적으로 실패합니다
- 개인정보 보호정책 문서가 없음(Chrome 웹 스토어 제출에 필요)
- manifest.json에 콘텐츠 보안 정책이 정의되지 않음
- 하드코딩된 제한(팝업에서 50 경고, 인터셉터에서 100)은 구성 가능해야 함
- CONTRIBUTING.md 또는 문제/PR 템플릿이 없음
- CI에서 적용 범위 임계값이 강제되지 않음
- 버전 관리/changelog 프로세스가 정의되지 않음
- 제거/업데이트 처리가 고려되지 않음
- 크로스 브라우저 호환성(Edge, Brave 등)이 테스트되지 않음

## 프로덕션 준비 체크리스트

**차단 항목(스토어 제출 전 수정 필수):**

- 개인정보 보호정책 문서 추가
- manifest.json에 콘텐츠 보안 정책 추가
- popup.test.ts의 2개 실패한 단위 테스트 수정(경고 처리)
- E2E 테스트 불안정성 수정(확장 프로그램 ID 감지)
- CONTRIBUTING.md 또는 기여 섹션 추가
- 문제/PR 템플릿 추가

**있으면 좋음(품질 향상이지만 차단하지 않음):**

- 경고 제한을 구성 가능하게 만들기
- CI에서 적용 범위 임계값 강제
- 버전 관리/changelog 프로세스 정의
- Edge/Brave/다른 Chromium 브라우저에서 테스트
- 제거/업데이트 처리 고려
- package.json에 린트 스크립트 추가(이미 존재하지만 문서화되지 않음)
- 접근성 감사 결과에 대한 팝업 UX 개선
- 더 포괄적인 E2E 범위 추가

---

⚠️ **번역 참고:** 이 번역은 새로운 영어 버전과 일치하도록 구조적으로 업데이트되었지만, 새 섹션의 기술적 정확성은 원어민에 의해 검증되지 않았습니다. 기술적 결정을 위해 이 번역을 완전히 의존하기 전에 검토하는 것이 좋습니다.

이 확장 프로그램은 적극적으로 유지 관리됩니다. 기여를 환영하며, 특히 위에 나열된 프로덕션 준비 차단 항목에 대한 기여를 기다리고 있습니다.
