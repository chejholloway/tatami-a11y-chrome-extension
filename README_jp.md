<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y ロゴ" width="120" />
</p>

## ご自身の言語でこの README をお読みください

| 言語                                          | README                             |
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

### 🙏🏽 翻訳クレジット

[Mark Mind](https://www.markmind.dev/) 氏による翻訳の実現に感謝いたします。

# tatami-a11y Chrome 拡張機能

`tatami-a11y` コンポーネントのアクセシビリティ監査を行う Chrome 拡張機能です。アクティブタブ内の tatami-a11y コンポーネントをスキャンし、自動化された Axe アクセシビリティチェックを実行して、修正可能なコードスニペット付きで結果を表示します。

この拡張機能は2つのインターフェースを提供します：**DevTools パネル**（プライマリ、アクティブな開発ワークフロー向け）と **ポップアップ**（セカンダリ、迅速な単発スキャン向け）。完全なウォークスルーについては [USAGE.md](USAGE.md) を参照してください。

## 機能

tatami-a11y コンポーネントを使用しているページで DevTools パネルを開くか、拡張機能のアイコンをクリックすると、拡張機能は以下を行います：

- `data-tatami-component` 属性によって tatami-a11y コンポーネントを検出
- WCAG 2.1 AA/AAA およびベストプラクティスルールを使用して各コンポーネントに対して Axe アクセシビリティチェックを実行
- 拡張機能自身の UI を WCAG 2.2 AA に基づいて監査（[WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md) を参照）
- 影響レベル（重大、深刻、中程度、軽微）と WCAG ガイダンスを含む違反を表示
- 一般的なアクセシビリティ問題を修正するためのコピー可能なコードスニペットを生成
- 専用パネルで tatami 固有のコンソール警告をキャプチャ
- ドキュメント、Storybook、デモサイトへのクイックリンクを提供

## 現在の状態

**[USAGE.md](USAGE.md)** — 拡張機能の使用ガイド

**完全に実装されている機能：**

- JetBrains Mono Nerd Font の UI クロムを備えた DevTools 監査パネル
- 高速な単一ページスキャンのためのポップアップクイックアクセスインターフェース
- Axe-core 統合付きページスキャナー（WCAG 2.1 AA/AAA + ベストプラクティス）
- escapeHtml サニタイゼーション、フォーカス管理、軽減された動作サポートを備えた監査パネル UI
- 10以上の一般的な違反タイプに対する修正テンプレート付きスニペットジェネレーター
- tatami 固有の警告用コンソール警告インターセプター（100アイテムまでバッファリング）
- ドキュメント、Storybook、デモ、GitHub、npm へのリンクを含むクイックリンクダッシュボード
- 拡張機能自身の UI（ポップアップ + 監査パネル）の WCAG 2.2 AA 監査 — クリーンであることを確認済み

**テストカバレッジ：**

- 145の単体/統合テスト（すべて成功）
- Playwrightを使用した14のE2Eテスト（すべて成功）
- TypeScriptコンパイル：クリーン（エラーなし）
- ビルドシステム：Vite + TypeScript、`dist/` に出力
- CI: `main` で全ジョブがグリーン（lint、typecheck、単体テスト、E2E、依存関係チェック、マニフェスト検証）

**権限モデル：**

- `activeTab` + `scripting` 権限のみを使用
- ポップアップ/パネルトリガーによるオンデマンド注入（常時実行コンテンツスクリプトなし）
- ホスト権限なし（スキャンするにはユーザーが明示的にポップアップまたはパネルを開く必要あり）

**既知の制限：**

- 非Chrome Chromiumブラウザ（Edge、Braveなど）でテストされていない
- 警告制限がポップアップで50、インターセプターで100にハードコードされている
- CI でカバレッジしきい値が強制されていない

## プライバシーポリシー

この拡張機能はすべてのデータをブラウザ内でローカルに処理します。外部サーバーにデータが送信されることはありません。詳細は [PRIVACY.md](PRIVACY.md) を参照してください。

## インストール

このリポジトリは `pnpm` を使用します。

```bash
pnpm install
```

まだ pnpm をインストールしていない場合は、まずグローバルにインストールしてください：

```bash
npm install -g pnpm
```

## ビルド

ビルドプロセスは TypeScript をコンパイルし、拡張機能のエントリーポイントをバンドルします。

```bash
pnpm build
```

これにより拡張機能ファイルが `dist/` に出力されます。ビルドされた `popup.html` はマニフェスト設定と一致するように `dist/extension/popup.html` に出力されます。

## プレビュー

これは Chrome 拡張機能であるため、ブラウザでのプレビューは `dist/` から解凍された拡張機能を読み込むことで行われます。

1. ビルドを実行：
   ```bash
   pnpm build
   ```
2. Chrome を開き、`chrome://extensions` に移動します。
3. デベロッパーモードを有効にします。
4. `Load unpacked` をクリックし、`dist/` フォルダを選択します。

## テスト

単体および統合テストスイートを実行：

```bash
pnpm test
```

PlaywrightでE2Eテストを実行：

```bash
pnpm e2e
```

ビルドなしのタイプチェック：

```bash
pnpm typecheck
```

コードベースのリント：

```bash
pnpm lint
```

## 主要なプロジェクトファイル

- `package.json` — npmスクリプトと依存関係宣言
- `tsconfig.json` — TypeScriptコンパイル設定
- `vite.config.ts` — バンドルと出力設定
- `extension/manifest.json` — Chrome拡張機能マニフェスト（Manifest V3）
- `extension/background.ts` — サービスワーカーメッセージハンドラーと注入ロジック
- `extension/popup.ts` — ポップアップUIとランタイム動作
- `extension/panel.ts` — DevTools監査パネルUIとランタイム動作
- `extension/devtools.html` — DevToolsパネル登録ページ
- `extension/scanner.ts` — ページスキャナーとAxe統合
- `extension/audit-panel.ts` — インジェクト可能な監査パネルUIロジック
- `extension/snippet-generator.ts` — 修正スニペット生成
- `extension/warning-interceptor.ts` — コンソール警告キャプチャ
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
│   │   ├── fonts/（JetBrains Mono Nerd Font）
│   │   └── icons/（16、32、48、128 px）
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts（単体/統合テスト）
│   │   └── e2e/（Playwrightテスト）
│   └── dist/（ビルド出力、gitで無視）
├── README.md（および8つの翻訳）
├── USAGE.md（および8つの翻訳）
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## 貢献

開発環境のセットアップ、コーディングガイドライン、テスト手順については [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

## セキュリティ上の考慮事項

- すべてのユーザーページ派生文字列（セレクター、属性値、テキストコンテンツ）は、popup.ts、audit-panel.ts、quick-links.ts でレンダリングされる前に `escapeHtml` でサニタイズされます
- Axe-coreの失敗は捕捉され、スローする代わりに空の配列を返します
- 権限モデルは最小限：`activeTab` + `scripting` のみ
- 外部サーバーにデータは送信されません。すべての処理はローカルです
- コンテンツセキュリティポリシーが拡張機能ページ用に `manifest.json` で定義されています

## メンテナー向け注意事項

- `dist/` は意図的に git で無視されており、コミットしないでください。
- 拡張機能は Manifest V3 とバックグラウンドサービスワーカースクリプトを使用します。
- E2Eテストは Playwright の Chromium でヘッドレスで実行され、CI で安定しています。
- 拡張機能は特に Chrome に対してテストされています。他の Chromium ブラウザはテストされていません。

## 既知の問題

- ハードコードされた制限（ポップアップで50警告、インターセプターで100）は設定可能にすべきです
- CI でカバレッジしきい値が強制されていない
- バージョニング/changelogプロセスが定義されていない
- アンインストール/更新処理が考慮されていない
- クロスブラウザ互換性（Edge、Braveなど）がテストされていない

## 本番対応チェックリスト

**ブロッカー（ストア送信前に修正必須）：**

- 非Chrome Chromiumブラウザ（Edge、Braveなど）でテスト
- バージョニング/changelogプロセスを定義
- アンインストール/更新処理を追加

**あれば良い（品質向上だがブロッカーではない）：**

- 警告制限を設定可能にする
- CI でカバレッジしきい値の強制を追加
- アクセシビリティ監査結果のポップアップUXを改善
- より包括的なE2Eカバレッジを追加

---

この拡張機能は積極的にメンテナンスされています。貢献を歓迎します。特に上記の本番対応ブロッカーについての貢献をお待ちしています。
