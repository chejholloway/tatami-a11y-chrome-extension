<p align="center">
  <img src="../../extension/public/logo.png" alt="tatami-a11y ロゴ" width="120" />
</p>

## ご自身の言語でこの README をお読みください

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

### 🙏🏽 翻訳クレジット

[Mark Mind](https://www.markmind.dev/) 氏による翻訳の実現に感謝いたします。

# tatami-a11y Chrome 拡張機能

`tatami-a11y` コンポーネントのアクセシビリティ問題を監査する Chrome 拡張機能です。アクティブタブ内の `tatami-a11y` コンポーネントをスキャンし、自動化された Axe チェックを実行して、DevTools パネルまたはポップアップ（お好みに合わせて）で、実行可能な修正スニペットとともに結果を表示します。

## ⚠️ インストール前に：これはまだリリースされていない `tatami-a11y` バージョンを必要とします

スキャナーは、ページ上の `data-tatami-component`
属性を探すことでコンポーネントを検出します。**この属性は、現在公開されている
`tatami-a11y`（1.2.0）には存在しません。** コアライブラリのリリースがそれを
追加するまで、この拡張機能は公開されたパッケージを実行している実際のページでは
コンポーネントを検出できません。それ以外のもの（パネル、ポップアップ、監査 UI、
スニペットジェネレーター）は動作しますが、実際の検出ステップにはまだ検出する
ものがありません。

これが「構築されテスト済み」と「実際のサイトで役立つ」の間にある、
唯一の本当の課題です。これはコアライブラリへの独立した、明示的にレビューされた
変更として取り組まれています — `DATA_ATTR_PROPOSAL.md`（存在すれば）または
プロジェクトの追跡イシューを参照してください。

## 機能

`tatami-a11y` コンポーネントを使用しているページで DevTools パネルを開くか、
拡張機能のアイコンをクリックすると、拡張機能は以下を行います：

- `data-tatami-component` によって `tatami-a11y` コンポーネントを検出（上記のコアリリースを待って）
- WCAG 2.1 AA/AAA とベストプラクティスのルールを使用して、各コンポーネントに対して Axe チェックを実行
- 影響レベルと WCAG ガイダンスを含む違反を表示
- 一般的な違反に対するコピー可能な修正スニペットを生成
- 専用パネルで `tatami-a11y` 固有のコンソール警告をキャプチャ
- ドキュメント、Storybook、デモサイトへのクイックリンクを提供

完全なウォークスルーは [USAGE.md](../../../USAGE.md) を参照してください。

## 現在の状態

**インターフェース：** DevTools パネル（プライマリ）とポップアップ（セカンダリ、素早い一回限りのスキャン用）。両方とも同じスキャン/監査ロジックを共有しています。

**実装済み・テスト済み：**

- Axe-core 統合付きページスキャナー
- サニタイズされたレンダリング、フォーカス管理、軽減された動作のサポートを備えた監査パネル
- 10以上の一般的な違反タイプをカバーするスニペットジェネレーター
- コンソール警告インターセプター（100項目にバッファリング）
- クイックリンクダッシュボード
- 拡張機能自身の UI は WCAG 2.2 AA に基づいて監査済み — `WCAG-2.2-AA-AUDIT-REPORT.md` を参照
- 145の単体/統合テスト、14のE2Eテスト、すべて合格；`main` で CI はグリーン

**権限モデル：** `activeTab` + `scripting` のみ。ポップアップまたはパネルのトリガーによるオンデマンド注入 — 常時実行コンテンツスクリプトなし、ホスト権限なし。

**既知の制限事項（率直に）：**

- コンポーネントを実際に検出するには、未公開の `tatami-a11y` コア更新（`data-tatami-component`）が必要 — 上記の警告を参照
- Chrome に特化してテスト済み。他の Chromium ブラウザ（Edge、Brave）は試されていない
- 警告バッファの制限（ポップアップで50、インターセプターで100）はハードコードされていて設定不可
- CI ではカバレッジしきい値が強制されていない

## プライバシー

すべての処理はブラウザ内でローカルに行われます。どこにも送信されることはありません。[PRIVACY.md](../../../PRIVACY.md) を参照してください。

## インストール

```bash
pnpm install
```

pnpm がない場合：`npm install -g pnpm`

## ビルド

```bash
pnpm build
```

`dist/` に出力されます。

## プレビュー

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. デベロッパーモードを有効化
4. Load unpacked → `dist/` を選択

## テスト

```bash
pnpm test        # 単体/統合
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## 主要なプロジェクトファイル

- `extension/manifest.json` — MV3 マニフェスト
- `extension/background.ts` — サービスワーカー、メッセージ処理、注入
- `extension/popup.ts` / `extension/panel.ts` — 2つのインターフェース
- `extension/scanner.ts` — スキャナー + Axe 統合
- `extension/audit-panel.ts` — 監査 UI ロジック
- `extension/snippet-generator.ts`、`extension/warning-interceptor.ts`、`extension/quick-links.ts`
- `CHANGELOG.md` — バージョン履歴（Keep a Changelog、セマンティックバージョニング）

## 貢献

[CONTRIBUTING.md](../../../CONTRIBUTING.md) を参照してください。

## セキュリティ

- ユーザーページ由来のすべてのコンテンツは、レンダリング前に `escapeHtml` でサニタイズされます
- Axe-core の失敗はスローではなくキャッチされます
- 最小権限モデル。外部へのデータ送信はありません
- 拡張機能ページの CSP が `manifest.json` に定義されています

---

この拡張機能は積極的にメンテナンスされています。貢献を歓迎します。
