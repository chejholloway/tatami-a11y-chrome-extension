<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y ロゴ" width="120" />
</p>

## ご自身の言語でこの README をお読みください

| 言語 | README |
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

### 🙏🏽 翻訳クレジット

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome 拡張機能

`tatami-a11y` コンポーネントのアクセシビリティ監査パネルを提供する軽量の Chrome 拡張機能です。アクティブタブにスキャナーを注入し、`tatami-a11y` コンポーネントを検出し、Axe アクセシビリティチェックを実行し、小さなポップアップ UI で実行可能な結果を表示します。

## このプロジェクトの目的

このリポジトリは `tatami-a11y` コンポーネントライブラリの周りに構築された、ビルド可能な拡張機能のラッパーです。ライブラリそのものではありません。その代わり、次の機能を持つ Chrome 拡張を提供します。

- 現在のウェブページ上の `tatami-a11y` コンポーネントを検出します
- これらのコンポーネントに対して自動 Axe チェックを実行します
- 違反、影響度、WCAG ガイダンスを表示します
- 一般的なアクセシビリティ問題に対して小さなインライン修正スニペットを生成します
- `console.warn` から Tatami 固有の警告をキャプチャします
- ドキュメント、Storybook、デモへのクイックリンクパネルを表示します

目的は、ブラウザ拡張のワークフローを通じて Tatami UI コンポーネントのアクセシビリティを監査および改善する開発者を支援することです。

## 現在の状態

- プロジェクトはリポジトリのルートにあります。
- ソースファイルは `extension/` にあります。
- ビルド出力は `dist/` に書き込まれます。
- `dist/` は git で意図的に無視されており、追跡されるべきではありません。
- 拡張機能は Manifest V3 と service worker バックグラウンドスクリプトを使用します。
- `popup.html` はマニフェスト構成に合わせて `dist/` のルートにビルドされます。

## 何を達成しようとしているか

- Tatami コンポーネントページ向けのインストール不要の監査体験を提供する。
- `activeTab` とオンデマンドスクリプト注入を使用して権限の範囲を最小限に抑える。
- 常時有効なコンテンツスクリプトなしでページコンテンツをスキャンする、開発者向けの高速なワークフローを提供する。
- アクセシビリティの問題と Tatami 固有のランタイム警告の両方を可視化する。
- ターゲット化されたコピー可能な修正ガイダンスでチームがコンポーネントを改善するのを支援する。

## インストール

このリポジトリは `pnpm` を使用します。

```bash
pnpm install
```

pnpm をまだインストールしていない場合は、まずグローバルにインストールしてください。

```bash
npm install -g pnpm
```

## ビルド

ビルドプロセスは TypeScript をコンパイルし、拡張機能のエントリーポイントをバンドルします。

```bash
pnpm build
```

これにより拡張機能ファイルが `dist/` に出力されます。ビルドされた `popup.html` は `dist/popup.html` に出力され、マニフェストが正しく読み込めるようになります。

## プレビュー

これは Chrome 拡張機能なので、ブラウザ内でのプレビューは `dist/` からアンパック済み拡張機能を読み込むことで行います。

1. ビルドを実行します:
   ```bash
   pnpm build
   ```
2. Chrome を開き、`chrome://extensions` に移動します。
3. デベロッパーモードを有効にします。
4. `Load unpacked` をクリックし、`dist/` フォルダーを選択します。

## テスト

テストは Vitest と `extension/test/` の拡張機能モックヘルパーを使用して実装されています。

テストスイートを実行するには:

```bash
pnpm vitest run --reporter=verbose
```

開発中にウォッチモードを使用する場合は、次を使用します:

```bash
pnpm vitest
```

## 重要なプロジェクトファイル

- `package.json` — npm スクリプトと依存関係の宣言
- `tsconfig.json` — TypeScript コンパイル設定
- `vite.config.ts` — バンドルと出力の設定
- `extension/manifest.json` — Chrome 拡張機能マニフェスト
- `extension/background.ts` — service worker メッセージハンドラーと注入ロジック
- `extension/popup.ts` — ポップアップ UI とランタイム挙動
- `extension/scanner.ts` — ページスキャナーと Axe 統合
- `extension/audit-panel.ts` — 監査パネル UI ロジック
- `extension/warning-interceptor.ts` — コンソール警告のキャプチャ
- `extension/quick-links.ts` — クイックリンク機能とスタイル

## ディレクトリ構造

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

## 貢献

### バグ修正

1. `pnpm install` で依存関係をインストールします。
2. `extension/` またはルート構成でコード変更を行います。
3. 関連テストを実行します:
   - `pnpm vitest run --reporter=verbose`
4. ビルドして出力場所とマニフェストの整合性を確認します:
   - `pnpm build`
5. マニフェストやビルド入力を変更する場合は、`dist/popup.html` が存在し、`extension/manifest.json` に参照されていることを確認します。

### 機能追加

- Chrome 拡張機能の権限モデルは最小限に保ちます。
- 常時アクティブなコンテンツスクリプトよりもオンデマンドのスクリプト注入を優先します。
- 新しい Web アクセシブルリソースを追加する場合は、`extension/manifest.json` を更新し、それらが `dist/` にバンドルされていることを確認します。
- 生成ファイルを git で追跡しないようにします。ソースと設定のみをコミットします。

### コードスタイル

- ルートと `extension/` で既存の TypeScript / ESM スタイルに従います。
- テストや service worker インポートで使用されるエクスポート API 名は安定させます。
- Vite グラフが必要とする場合、サイドエフェクトモジュールを明示的にインポートします。

## メンテナ向けノート

- `dist/` は意図的に無視されており、コミットすべきではありません。
- この拡張機能はルートレベルのリポジトリを使用し、`extension/` 内のネストされた git リポジトリではありません。
- ローカル Chrome テストのために拡張機能を再生成する必要がある場合は、`pnpm build` を使用し、`dist/` をアンパック済み拡張機能として読み込みます。
- マニフェストは Manifest V3 に設定されており、`service_worker` を使用します。

## 改善のアイデア

- 一般的なワークフローを簡素化するために `pnpm test` または `pnpm lint` スクリプトを追加します。
- 拡張機能のビルドおよび読み込みプロセス用の専用 README またはドキュメントを追加します。
- Playwright または Puppeteer を使用して Chrome 拡張機能の実際のエンドツーエンドテストを追加します。
- Vitest のカバレッジレポートを追加し、カバレッジのベースラインを維持します。
- アクセシビリティ監査結果とスニペットコピーのフィードバックのためにポップアップ UX を改善します。

---

必要であれば、このリポジトリの `CONTRIBUTING.md` もしくは issue/PR テンプレートの作成を手伝うこともできます。
