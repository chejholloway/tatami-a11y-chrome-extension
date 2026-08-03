<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y 로고" width="120" />
</p>

## 이 README를 당신의 언어로 읽어보세요

| 언어 | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 번역 감사

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome 확장

`tatami-a11y` 구성 요소에 대한 접근성 감사 패널을 제공하는 가벼운 Chrome 확장입니다. 활성 탭에 스캐너를 주입하고 `tatami-a11y` 구성 요소를 찾고 Axe 접근성 검사를 실행하며 작은 팝업 UI에서 실행 가능한 결과를 표시합니다.

## 이 프로젝트의 목적

이 리포지토리는 `tatami-a11y` 구성 요소 라이브러리를 감싸는 빌드 가능한 확장 래퍼입니다. 라이브러리 자체는 아닙니다. 대신 다음을 수행하는 Chrome 확장을 제공합니다.

- 현재 웹 페이지에서 `tatami-a11y` 구성 요소를 검색합니다
- 해당 구성 요소에 대해 자동 Axe 검사를 실행합니다
- 위반 사항, 영향 수준 및 WCAG 안내를 표시합니다
- 일반적인 접근성 문제에 대해 작은 인라인 수정 스니펫을 생성합니다
- `console.warn`에서 Tatami 관련 경고를 캡처합니다
- 문서, Storybook 및 데모에 대한 빠른 링크 패널을 노출합니다

목표는 브라우저 확장 워크플로를 통해 Tatami UI 구성 요소의 접근성을 감사하고 개선하는 데 개발자를 지원하는 것입니다.

## 현재 상태

- 프로젝트는 리포지토리 루트에 있습니다.
- 소스 파일은 `extension/`에 있습니다.
- 빌드 출력은 `dist/`에 작성됩니다.
- `dist/`는 git에서 의도적으로 무시되며 추적하면 안 됩니다.
- 확장은 Manifest V3 및 서비스 워커 백그라운드 스크립트를 사용합니다.
- `popup.html`은 매니페스트 구성과 일치하도록 `dist/` 루트에 빌드됩니다.

## 달성하려는 목표

- Tatami 구성 요소 페이지에 대한 설치 없는 감사 경험을 제공합니다.
- `activeTab` 및 필요 시 스크립트 주입을 사용하여 권한 범위를 최소화합니다.
- 항상 활성화된 콘텐츠 스크립트 없이 페이지 콘텐츠를 스캔할 수 있는 빠른 개발자 워크플로를 제공합니다.
- 접근성 문제와 Tatami 고유 런타임 경고를 모두 표시합니다.
- 목표 지향적이고 복사 가능한 수정 안내로 팀이 구성 요소를 개선하도록 돕습니다.

## 설치

이 리포지토리는 `pnpm`을 사용합니다.

```bash
pnpm install
```

pnpm을 아직 설치하지 않았다면 먼저 전역으로 설치하세요:

```bash
npm install -g pnpm
```

## 빌드

빌드 프로세스는 TypeScript를 컴파일하고 확장 진입점을 번들합니다.

```bash
pnpm build
```

이 명령은 확장 파일을 `dist/`에 출력합니다. 빌드된 `popup.html`은 `dist/popup.html`에 출력되어 매니페스트가 올바르게 로드할 수 있습니다.

## 미리보기

Chrome 확장 기능이므로 브라우저 내 미리보기는 `dist/`에서 압축 해제된 확장을 로드하여 수행됩니다.

1. 빌드를 실행합니다:
   ```bash
   pnpm build
   ```
2. Chrome을 열고 `chrome://extensions`로 이동합니다.
3. 개발자 모드를 활성화합니다.
4. `Load unpacked`를 클릭하고 `dist/` 폴더를 선택합니다.

## 테스트

테스트는 Vitest 및 `extension/test/`의 확장 모크 도우미를 사용하여 구현됩니다.

테스트 스위트를 실행하려면:

```bash
pnpm vitest run --reporter=verbose
```

개발 중 워치 모드를 사용하려면 다음을 사용하세요:

```bash
pnpm vitest
```

## 주요 프로젝트 파일

- `package.json` — npm 스크립트 및 종속성 선언
- `tsconfig.json` — TypeScript 컴파일 설정
- `vite.config.ts` — 번들 및 출력 구성
- `extension/manifest.json` — Chrome 확장 매니페스트
- `extension/background.ts` — 서비스 워커 메시지 핸들러 및 주입 로직
- `extension/popup.ts` — 팝업 UI 및 런타임 동작
- `extension/scanner.ts` — 페이지 스캐너 및 Axe 통합
- `extension/audit-panel.ts` — 감사 패널 UI 로직
- `extension/warning-interceptor.ts` — 콘솔 경고 캡처
- `extension/quick-links.ts` — 빠른 링크 기능 및 스타일

## 디렉터리 구조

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
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## 기여

### 버그 수정

1. `pnpm install`로 종속성을 설치합니다.
2. `extension/` 또는 루트 구성에서 코드 변경을 합니다.
3. 관련 테스트를 실행합니다:
   - `pnpm vitest run --reporter=verbose`
4. 빌드를 실행하여 출력 위치와 매니페스트 정렬을 확인합니다:
   - `pnpm build`
5. 매니페스트 또는 빌드 입력을 변경하는 경우 `dist/popup.html`이 존재하고 `extension/manifest.json`에 참조되어 있는지 확인합니다.

### 기능 추가

- Chrome 확장 권한 모델을 최소화하세요.
- 항상 활성화된 콘텐츠 스크립트보다 온디맨드 스크립트 주입을 선호하세요.
- 새로운 web-accessible 리소스를 추가하는 경우 `extension/manifest.json`을 업데이트하고 `dist/`에 번들되었는지 확인하세요.
- 생성된 파일을 git에서 추적하지 마세요; 소스와 구성만 커밋하세요.

### 코드 스타일

- 루트와 `extension/`에서 기존 TypeScript / ESM 스타일을 따르세요.
- 테스트 또는 서비스 워커 가져오기에서 사용되는 내보낸 API 이름은 안정적으로 유지하세요.
- Vite 그래프가 필요로 할 때 부작용 모듈을 명시적으로 가져오세요.

## 유지 관리자 참고 사항

- `dist/`는 의도적으로 무시되며 커밋하면 안 됩니다.
- 확장은 루트 레벨 리포지토리를 사용하며 `extension/` 내 중첩된 git 리포지토리가 아닙니다.
- 로컬 Chrome 테스트를 위해 확장을 다시 생성해야 하는 경우 `pnpm build`를 사용하고 `dist/`를 언팩된 확장으로 로드하세요.
- 매니페스트는 Manifest V3으로 구성되어 있으며 `service_worker`를 사용합니다.

## 개선 아이디어

- 일반 워크플로를 단순화하기 위해 `pnpm test` 또는 `pnpm lint` 스크립트를 추가합니다.
- 확장 빌드 및 로드 프로세스를 위한 전용 README 또는 문서를 추가합니다.
- Playwright 또는 Puppeteer를 사용하여 Chrome 확장을 위한 실제 엔드 투 엔드 테스트를 추가합니다.
- Vitest에 대한 커버리지 보고서를 추가하고 커버리지 기준을 유지합니다.
- 접근성 감사 결과 및 스니펫 복사 피드백을 위한 팝업 UX를 개선합니다.

---

원하시면 이 리포지토리에 대한 더 작은 `CONTRIBUTING.md` 또는 issue/PR 템플릿을 작성하는 데에도 도와드릴 수 있습니다.
