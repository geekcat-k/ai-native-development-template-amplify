# Issue から開発する

1. `docs/00-project-brief.md` から目的、要件、設計、テスト方針を記入します。
2. `tasks/TASK_TEMPLATE.md` を基に変更範囲と完了条件を決め、Issue を作ります。
3. 作業ブランチで実装し、`pnpm verify` を実行します。
4. Pull Request で差分と GitHub Actions の `verify` を確認します。
5. 承認後に `main` へマージし、Amplify Hosting のビルド結果と公開画面を確認します。

Amplify Hosting の `main` 自動ビルドが有効なら、マージ後に公開環境が更新されます。手動リリースを選ぶ場合は、コンソールで自動ビルドを無効にしてから運用します。バックエンドの変更、認可ルール、データ操作を含む Pull Request では、デプロイ時の影響を明記してください。

Claude Code の GitHub Action と Codex の GitHub 連携は任意です。AI の変更も Pull Request で人が確認します。
