# Issue から開発する

1. `docs/00-project-brief.md` から目的、要件、設計、テスト方針を記入する。
2. `tasks/TASK_TEMPLATE.md` を基に変更範囲と完了条件を決め、Issue を作る。
3. 作業ブランチで実装し、`pnpm verify` と必要なローカルバックエンド検証を実行する。
4. Pull Request で差分と GitHub Actions の `verify` を確認する。
5. preview でデプロイ結果と画面を確認し、承認後に `main` へマージする。
6. リリース方式に従って production を更新し、公開画面を確認する。

Gen 3 のデータ定義は `migrations/` に追加します。適用済みの SQL ファイルは編集せず、新しいタイムスタンプのファイルを作成します。テーブルや関数の権限、RLS、バックアップへの影響を Pull Request に記録します。Git 連携による自動デプロイを有効にした場合は、マージ後に production が更新される設定か確認してください。

Claude Code の GitHub Action と Codex の GitHub 連携は任意です。AI の変更も Pull Request で人が確認します。
