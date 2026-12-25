# AI Web App Starter for Amplify Gen 3

[ai-native-development-template-aws](https://github.com/geekcat-k/ai-native-development-template-aws) を基にした、AWS Amplify Gen 3 版の開発テンプレートです。元の AI 開発用ドキュメント、Issue/PR テンプレート、プロンプトを引き継ぎ、アプリ構成を Gen 3 に合わせました。

## できること

- React + TypeScript + Vite の画面に `Hello World` を表示します。
- Amplify の PostgreSQL に副作用のない `hello()` 関数を定義し、公開の Data API 経由で応答を表示します。
- `amplify.jsonc` がビルドとバックエンドを定義します。`migrations/` に SQL の変更を追加できます。
- GitHub Actions は Pull Request と `main` の変更を検証します。
- `docs/`、`tasks/`、`prompts/` に AI と進める開発工程の雛形があります。
- 設計書には Mermaid のユースケース図、構成図、シーケンス図、ER 図を用意しています。状態遷移図とクラス図は必要な機能に合わせて使用できます。

## 構成

```mermaid
flowchart LR
  Browser[ブラウザ] --> Site[Amplify の公開サイト]
  Site --> Web[React / Vite]
  Web --> API[Gen 3 Data API]
  API --> DB[(PostgreSQL / hello 関数)]
  GitHub[GitHub] --> Site
```

| 場所 | 内容 |
| --- | --- |
| `apps/web/` | React の画面と Gen 3 クライアント |
| `amplify.jsonc` | ビルドとバックエンドの設定 |
| `migrations/` | PostgreSQL のスキーマ変更 |
| `.github/workflows/` | CI と Claude Code 連携 |
| `docs/`, `tasks/`, `prompts/` | 開発工程の雛形 |

## 始め方

1. このリポジトリから新しい GitHub リポジトリを作るか、ファイルを自分のリポジトリへコピーします。
2. [セットアップ手順](docs/TEMPLATE_SETUP.md)に従い、AWS CLI の `amplifygen3` コマンドで Amplify アプリとバックエンドを作成します。
3. `preview` にデプロイし、公開画面でサンプル API の応答を確認します。
4. [開発手順](docs/DEVELOPMENT_WORKFLOW.md)と `docs/00-project-brief.md` から、アプリ固有の要件を記入します。

ローカルでは Node.js 24、pnpm 10.14.0、AWS CLI v2 の `amplifygen3` サブコマンド、Docker または Finch を使用します。ローカルバックエンドは AWS アカウントなしで起動できます。

```sh
corepack enable
pnpm install --frozen-lockfile
aws amplifygen3 local run   # PostgreSQL、Data API、Vite を起動
pnpm verify                 # 型チェック、テスト、ビルド
```

`pnpm dev` だけではバックエンド接続用の環境変数が渡されません。接続確認には `aws amplifygen3 local run` を使います。

## テンプレートから作った後

- [ ] `amplify.jsonc` と各 `package.json` の名前を変更する
- [ ] `README.md` を自分のプロジェクトに合わせる
- [ ] `LICENSE` に自分の著作権表示を追加する（元の表示は保持する）
- [ ] `docs/00-project-brief.md` からプロジェクト固有の内容を記入する
- [ ] PostgreSQL の権限と Row Level Security、監視、バックアップを要件に合わせて設計する

## 初期構成の範囲

`hello()` は認証なしで呼べる読み取り専用のサンプルです。ブラウザに渡す publishable key は公開用のキーであり、秘密鍵ではありません。初期状態にアプリ固有のテーブルや画面上のログイン機能はなく、認証の新規登録は無効にしています。Gen 3 のバックエンドを作成すると PostgreSQL、認証、Data API が用意されるため、利用前に料金と公開範囲を確認してください。AWS へのデプロイはセットアップ手順を実行したときだけ行います。

本テンプレートは元リポジトリの MIT ライセンスに基づきます。
