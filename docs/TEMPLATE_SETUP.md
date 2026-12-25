# テンプレートのセットアップ（Amplify Gen 3）

## 1. GitHub リポジトリを用意する

このフォルダーを自分の GitHub リポジトリへ置き、ローカルに clone します。`main` の Pull Request と CI 成功を必須にする場合は `.github/rulesets/protect-main.json` を参考に設定します。GitHub のテンプレートリポジトリとして使う場合は **Settings > General > Template repository** を有効にします。

## 2. ローカルで確認する

Node.js 24、pnpm 10.14.0、AWS CLI v2 の `amplifygen3` サブコマンド、Docker または Finch を用意します。AWS CLI は `aws amplifygen3 help` で確認できます。

```sh
corepack enable
pnpm install --frozen-lockfile
aws amplifygen3 local run
```

`local run` はローカルの PostgreSQL、認証、Data API、Vite を起動し、`migrations/` の SQL を適用します。表示されたアプリ URL を開き、サンプル API の応答が `Hello World` か確認します。初期状態では認証の新規登録を無効にしています。停止するときは `Ctrl+C` の後に `aws amplifygen3 local stop` を実行します。ローカル環境は AWS にリソースを作りません。

## 3. Amplify アプリを作成する

AWS CLI をアプリの AWS アカウントに認証します。`amplify.jsonc` の `name` を自分のアプリ名へ変更し、Git の `origin` が自分の GitHub リポジトリを指すことを確認します。リポジトリのルートで次を実行します。

```sh
aws sts get-caller-identity
aws amplifygen3 create --name <app-name> --git .
```

CLI が `amplify.jsonc` を更新したら、その変更を確認してコミットします。`create` はアプリとロールを作成しますが、サイトはまだデプロイしません。`backend` ブロックのあるこの構成では、Amplify のバックエンドも作成対象になります。AWS 上のリソースには料金が発生する場合があります。

## 4. preview にデプロイする

```sh
aws amplifygen3 deploy --env preview
```

初回デプロイで SQL マイグレーションが適用され、Vite のビルドにはバックエンド URL と publishable key が渡されます。CLI が表示する URL で画面と `hello()` の応答を確認します。`production` への公開は、Pull Request と preview の結果を確認してから `aws amplifygen3 deploy --env production` を実行します。Git 連携による自動デプロイを使う場合は、Amplify の環境とブランチの対応を確認してください。

## 5. AI 開発ツール（任意）

Claude Code を Issue コメントから使う場合は Claude GitHub App を接続し、`CLAUDE_CODE_OAUTH_TOKEN` または `ANTHROPIC_API_KEY` の一方を GitHub Actions Secrets に登録します。Codex を使う場合は Codex の GitHub 連携でリポジトリを接続します。どちらも必須ではありません。

## 公式資料

- [Amplify Gen 3 の設定ファイル](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings-configuration.html)
- [ローカル開発](https://docs.aws.amazon.com/amplify/latest/userguide/backend-local.html)
- [データベース関数の呼び出し](https://docs.aws.amazon.com/amplify/latest/userguide/backend-data-api-rpc.html)
- [アプリの作成とデプロイ](https://docs.aws.amazon.com/amplify/latest/userguide/migrate-app.html)
