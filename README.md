# AI Web App Starter for Amplify

[ai-native-development-template-aws](https://github.com/geekcat-k/ai-native-development-template-aws) を基にした、AWS Amplify Gen 2 版の開発テンプレートです。元の AI 開発用ドキュメント、Issue/PR テンプレート、プロンプトを引き継ぎ、アプリ構成を Amplify に合わせました。

## できること

- React + TypeScript + Vite の画面に `Hello World` を表示します。
- 公開の読み取り専用 `hello` クエリを Amplify Data に定義し、Amplify Function が応答します。
- Amplify Hosting が Git ブランチごとのバックエンドと画面をビルド・公開します。
- GitHub Actions は Pull Request と `main` の変更を検証します。
- `docs/`、`tasks/`、`prompts/` に AI と進める開発工程の雛形があります。

## 構成

```mermaid
flowchart LR
  Browser[ブラウザ] --> Hosting[Amplify Hosting]
  Hosting --> Web[React / Vite]
  Web --> Data[Amplify Data / AppSync]
  Data --> Function[Amplify Function]
  GitHub[GitHub] --> Hosting
```

| 場所 | 内容 |
| --- | --- |
| `apps/web/` | React の画面 |
| `amplify/` | Data と Function の定義 |
| `amplify.yml` | Amplify Hosting のビルド設定 |
| `.github/workflows/` | CI と Claude Code 連携 |
| `docs/`, `tasks/`, `prompts/` | 開発工程の雛形 |

## 開始方法

1. このフォルダーを自分の GitHub リポジトリに置きます。GitHub のテンプレートとして使う場合は、リポジトリ設定で **Template repository** を有効にします。
2. [セットアップ手順](docs/TEMPLATE_SETUP.md)に従い、Amplify コンソールで GitHub リポジトリを接続します。
3. Amplify Hosting のデプロイが完了したら、公開 URL で画面とサンプル API の応答を確認します。
4. [開発手順](docs/DEVELOPMENT_WORKFLOW.md)と `docs/00-project-brief.md` から、アプリ固有の要件を記入します。

ローカル開発では Node.js 24、pnpm 10.14.0 を使用します。

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm sandbox   # AWS の個人用 sandbox を作成。別ターミナルで実行し続ける
pnpm dev       # sandbox が生成した接続設定を読み込んで Vite を起動
pnpm verify    # 型チェック、テスト、ビルド
```

## テンプレートから作った後

- [ ] `README.md` と各 `package.json` の名前を変更する
- [ ] `LICENSE` に自分の著作権表示を追加する（元の著作権表示は保持する）
- [ ] `docs/00-project-brief.md` からプロジェクト固有の内容を記入する
- [ ] 公開 API の認可方式、利用上限、監視を要件に合わせて決める
- [ ] Amplify Hosting のブランチ設定と独自ドメインを確認する

## 初期構成の範囲

サンプルクエリは認証なしの読み取り専用です。公開 API キーはクライアントに配布される接続情報であり、秘密鍵ではありません。有効期限は 365 日に設定しています。公開運用前に、認証・認可、API キー更新、利用量、監視をアプリの要件に合わせて設計してください。初期構成にデータベース、ユーザー認証、独自ドメインは含めていません。

本テンプレートは元リポジトリの MIT ライセンスに基づきます。元のコードとドキュメントの出典は上記リンクです。
