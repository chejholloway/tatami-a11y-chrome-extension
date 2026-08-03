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

`tatami-a11y` コンポーネントのアクセシビリティ監査を行う Chrome 拡張機能です。アクティブタブ内の tatami-a11y コンポーネントをスキャンし、自動化された Axe アクセシビリティチェックを実行して、修正可能なコードスニペット付きで結果をポップアップインターフェースに表示します。

## 機能

この拡張機能は `tatami-a11y` コンポーネントライブラリをブラウザ拡張機能としてラップします。tatami-a11y コンポーネントを使用しているページで拡張機能のアイコンをクリックすると、以下の動作を行います：

- `data-tatami-component` 属性によって tatami-a11y コンポーネントを検出
- WCAG 2.1 AA/AAA およびベストプラクティスルールを使用して各コンポーネントに対して Axe アクセシビリティチェックを実行
- 影響レベル（重大、深刻、中程度、軽微）と WCAG ガイダンスを含む違反を表示
- 一般的なアクセシビリティ問題を修正するためのコピーコードスニペットを生成
- 専用パネルで tatami 固有のコンソール警告をキャプチャ
- ドキュメント、Storybook、デモサイトへのクイックリンクを提供

**[USAGE_jp.md](USAGE_jp.md)** — 拡張機能の使用ガイド

## 現在の状態

**完全に実装されている機能：**

- Axe-core 統合付きページスキャナー（WCAG 2.1 AA/AAA + ベストプラクティス）
- escapeHtml サニタイゼーション、フォーカス管理、軽減された動作サポートを備えた監査パネル UI
- 10以上の一般的な違反タイプに対する修正テンプレート付きスニペットジェネレーター
- tatami 固有の警告用コンソール警告インターセプター（100アイテムまでバッファリング）
- ドキュメント、Storybook、デモ、GitHub、npm へのリンクを含むクイックリンクパネル

**テストカバレッジ：**

- 145の単体/統合テスト（143成功、2はポップアップ警告処理で失敗）
- Playwrightを使用した14のE2Eテスト（12成功、2は拡張機能ID検出により不安定）
- TypeScriptコンパイル：クリーン（エラーなし）
- ビルドシステム：Vite + TypeScript、`dist/`に出力

**権限モデル：**

- `activeTab` + `scripting` 権限のみを使用
- ポップアップトリガーによるオンデマンド注入（常時実行コンテンツスクリプトなし）
- ホスト権限なし（スキャンするにはユーザーが明示的にポップアップを開く必要あり）

**既知の制限：**

- E2Eテストで拡張機能ID検出に断続的な失敗がある
- マニフェストでコンテンツセキュリティポリシーが定義されていない
- プライバシーポリシードキュメントがない（Chrome Web Storeで必須）
- 非Chrome Chromiumブラウザ（Edge、Braveなど）でテストされていない
- ポップアップで警告制限が50、インターセプターで100にハードコードされている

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
- `extension/scanner.ts` — ページスキャナーとAxe統合
- `extension/audit-panel.ts` — 監査パネルUIロジック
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
│   │   ├── *.test.ts（単体/統合テスト）
│   │   └── e2e/（Playwrightテスト）
│   └── public/
│       └── icons/（16、32、48、128 px）
├── README.md（および8つの翻訳）
└── dist/（ビルド出力、gitで無視）
```

## 貢献

### バグ修正

1. `pnpm install` で依存関係をインストールします。
2. `extension/` またはルート設定でコード変更を行います。
3. テストを実行：`pnpm test` および `pnpm typecheck`。
4. 検証のためにビルド：`pnpm build`。
5. 手動テストのために `dist/` から解凍された拡張機能を読み込みます。

### 機能追加

- 権限範囲を最小限に保ちます（より広範な権限よりも `activeTab` を優先）。
- 常時実行コンテンツスクリプトではなくオンデマンドスクリプト注入を使用します。
- Webアクセシブルリソースを追加する場合、`extension/manifest.json` を更新します。
- 新しい機能のテストを追加します（単体/統合および適用可能な場合はE2E）。
- レンダリング前にすべてのユーザー派生コンテンツが `escapeHtml` でサニタイズされていることを確認します。

### コードスタイル

- 既存の TypeScript / ESM スタイルに従います。
- テストまたはサービスワーカーで使用されている場合、エクスポートされたAPI名を安定させます。
- 拡張機能UIにレンダリングされるユーザーページ派生コンテンツには `escapeHtml` を使用します。

## セキュリティ上の考慮事項

- すべてのユーザーページ派生文字列（セレクター、属性値、テキストコンテンツ）は、popup.ts、audit-panel.ts、quick-links.ts でレンダリングされる前に `escapeHtml` でサニタイズされます
- Axe-coreの失敗はキャッチされ、空の配列を返します
- 権限モデルは最小限：`activeTab` + `scripting` のみ
- 外部サーバーにデータは送信されません。すべての処理はローカルです
- **不足：** ストア送信前に manifest.json にコンテンツセキュリティポリシーを追加する必要があります

## メンテナー向け注意事項

- `dist/` は意図的に git で無視されており、コミットしないでください。
- 拡張機能は Manifest V3 とバックグラウンドサービスワーカースクリプトを使用します。
- E2Eテストは Playwright の Chromium を使用します。拡張機能ID検出のタイミングにより不安定になる可能性があります。
- 拡張機能は特に Chrome に対してテストされています。他の Chromium ブラウザはテストされていません。

## 既知の問題

- popup.test.ts の2つの単体テストが警告処理エッジケースにより失敗します（期待される配列長の不一致）
- Playwright での拡張機能ID検出の問題により、2つのE2Eテストが断続的に失敗します
- プライバシーポリシードキュメントがない（Chrome Web Store送信に必須）
- manifest.json でコンテンツセキュリティポリシーが定義されていない
- ハードコードされた制限（ポップアップで50警告、インターセプターで100）は設定可能にすべきです
- CONTRIBUTING.md または問題/PRテンプレートがない
- CI でカバレッジしきい値が強制されていない
- バージョニング/changelogプロセスが定義されていない
- アンインストール/更新処理が考慮されていない
- クロスブラウザ互換性（Edge、Braveなど）がテストされていない

## 本番対応チェックリスト

**ブロッカー（ストア送信前に修正必須）：**

- プライバシーポリシードキュメントを追加
- manifest.json にコンテンツセキュリティポリシーを追加
- popup.test.ts の2つの失敗した単体テストを修正（警告処理）
- E2Eテストの不安定性を修正（拡張機能ID検出）
- CONTRIBUTING.md または貢献セクションを追加
- 問題/PRテンプレートを追加

**あれば良い（品質向上だがブロッカーではない）：**

- 警告制限を設定可能にする
- CI でカバレッジしきい値を強制
- バージョニング/changelogプロセスを定義
- Edge/Brave/他の Chromium ブラウザでテスト
- アンインストール/更新処理を考慮
- package.json にリントスクリプトを追加（既に存在するが未記載）
- アクセシビリティ監査結果のポップアップUXを改善
- より包括的なE2Eカバレッジを追加

---

⚠️ **翻訳注記：** この翻訳は新しい英語版と一致するように構造的に更新されましたが、新しいセクションの技術的正確性はネイティブスピーカーによって検証されていません。技術的な決定のためにこの翻訳を完全に信頼する前に、レビューすることをお勧めします。

この拡張機能は積極的にメンテナンスされています。貢献を歓迎します。特に上記の本番対応ブロッカーについての貢献をお待ちしています。
