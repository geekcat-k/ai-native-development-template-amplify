# Phase 3-4: 設計プロンプト

このリポジトリのREADME.mdとAGENTS.mdを守ってください。

今回は基本設計と詳細設計だけを行います。実装には進まないでください。

参照するドキュメント:

- `docs/00-project-brief.md`
- `docs/01-requirements.md`
- `docs/02-non-functional-requirements.md`
- `docs/03-architecture.md`
- `docs/04-api-design.md`
- `docs/05-database-design.md`

設計では、承認済みの要件だけを使用してください。未承認の内容を設計に含める場合は、必ず仮定として明示してください。

以下を整理してください。

- システム構成
- コンポーネント構成
- 技術スタック
- データフロー
- 外部サービス
- API構成
- データベース構成
- 認証・認可
- セキュリティ
- デプロイ構成
- 監視構成
- Mermaid のユースケース図、構成図、主要操作のシーケンス図、ER 図
- 状態を持つ機能の状態遷移図と、複数のドメインオブジェクトを設計する場合のクラス図

図は `docs/01-requirements.md`、`docs/03-architecture.md`、`docs/04-api-design.md`、`docs/05-database-design.md` の雛形に記入してください。図と本文・一覧で UC / FR / API の ID、操作名、権限、データの関係を一致させてください。必要のない図や要素は削除し、未承認の機能を例のまま残さないでください。

技術選定については、推奨案、代替案、メリット、デメリット、採用理由を説明してください。

最後に、詳細設計とテスト戦略へ進んでよいか承認を求めてください。
