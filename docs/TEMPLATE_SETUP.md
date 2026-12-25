# テンプレートのセットアップ

## 1. GitHub リポジトリを作る

このフォルダーを新しい GitHub リポジトリへ Push します。公開テンプレートにする場合はリポジトリの **Settings > General** で **Template repository** を有効にします。`.github/rulesets/protect-main.json` を参考に、`main` の Pull Request と CI 成功を必須にするルールを設定してください。レビュー承認を必須にする場合は必要人数も設定します。

## 2. Amplify Hosting に接続する

AWS コンソールの Amplify で **Create new app > GitHub** を選び、リポジトリと `main` を指定します。アプリのルートはリポジトリ直下です。ビルドイメージは Amazon Linux 2023 を選び、コミット済みの `amplify.yml` を使用します。ビルドが `ampx pipeline-deploy` でバックエンドを作成し、`amplify_outputs.json` を使って画面をビルドします。

Amplify のサービスロールにバックエンドのデプロイ権限が必要です。コンソールの案内に沿って設定してください。デプロイに使う AWS 認証情報を GitHub Secrets やソースコードへ置く必要はありません。

`main` の自動ビルドを有効にすると Push 後にデプロイされます。リリースを手動にしたい場合は、初回設定後に Amplify コンソールでブランチの自動ビルドを無効にし、リリース時に手動でビルドを開始してください。

## 3. 公開画面を確認する

Amplify コンソールに表示された URL を開き、`Hello World` とサンプル API の応答が表示されることを確認します。`amplify_outputs.json` が見つからない場合は、バックエンドのデプロイと `amplify.yml` の `cp` ステップを確認してください。

## 4. ローカル開発（任意）

AWS プロファイルを設定した後、リポジトリのルートで次を実行します。sandbox は AWS リソースを作るため、利用料金が発生する場合があります。

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm sandbox
```

別ターミナルで `pnpm dev` を実行します。sandbox がルートに生成した `amplify_outputs.json` を開発用の公開ディレクトリにコピーします。sandbox の設定が変わったときは `pnpm dev` を再起動してください。作業後は Amplify の sandbox 削除コマンドで個人用リソースを片付けます。

## 5. AI 開発ツール（任意）

Claude Code を Issue コメントから使う場合は、元リポジトリと同様に Claude GitHub App を接続し、`CLAUDE_CODE_OAUTH_TOKEN` または `ANTHROPIC_API_KEY` の一方を GitHub Actions Secrets に登録します。Codex を使う場合は、Codex の GitHub 連携でこのリポジトリを接続します。どちらも必須ではありません。

## 6. 独自ドメイン（任意）

Amplify コンソールの **Hosting > Custom domains** から設定します。DNS の検証と証明書の状態をコンソールで確認してください。

## 参考資料

- [Amplify Gen 2 の手動導入](https://docs.amplify.aws/react/start/manual-installation/)
- [Amplify Data のカスタムクエリ](https://docs.amplify.aws/react/build-a-backend/data/custom-business-logic/)
- [Amplify Hosting のデプロイ](https://docs.amplify.aws/react/deploy-and-host/amplify-hosting/)
