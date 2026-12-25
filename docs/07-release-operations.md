# 07. リリースと運用

このドキュメントはプロジェクト固有の公開手順を記入するためのテンプレートです。

## リリース方式

- `amplify.jsonc` の `deploy` と `backend` を Amplify Gen 3 が使用する。
- Git 連携の自動デプロイを使うか、CLI から手動デプロイするか決める。
- Pull Request の CI、変更差分、preview の結果を確認する。

## リリース手順

1. Pull Request の差分と `verify` の結果を確認する。
2. SQL マイグレーション、権限、RLS の影響を確認する。
3. preview の動作を確認し、承認後に `main` へマージする。
4. 設定した方法で production をデプロイし、公開 URL を確認する。

## プロジェクト固有の確認項目

- 監視・通知:
- データ保護とバックアップ:
- 障害時の連絡先:
- 復旧・ロールバック手順:
- publishable key の更新手順:
