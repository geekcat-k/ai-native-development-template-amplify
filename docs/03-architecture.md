# 03. Architecture

このドキュメントは、システム構成、技術スタック、データフロー、運用構成を整理するためのテンプレートです。

## 前提

- 参照する要件定義: `docs/01-requirements.md`
- 参照する非機能要件: `docs/02-non-functional-requirements.md`
- 対象リリース:
- 作成日:
- 最終更新日:

## システム概要

-

## 推奨アーキテクチャ

### 構成図

以下は構成要素の記入例です。実際に利用するコンポーネント、外部サービス、通信方向と信頼境界に置き換えてください。フローの詳細は後述のシーケンス図に記入します。

```mermaid
flowchart LR
  User["利用者"] --> Web["画面"]
  subgraph System["対象システム"]
    Web --> API["API"]
    API --> DB[("データベース")]
  end
  API --> External["外部サービス"]
```

### 構成要素

| コンポーネント | 役割 | 技術候補 | 備考 |
| --- | --- | --- | --- |
| Frontend |  |  |  |
| Backend |  |  |  |
| Database |  |  |  |
| Storage |  |  |  |
| Auth |  |  |  |
| Monitoring |  |  |  |

## 技術スタック

| 領域 | 推奨案 | 代替案 | 採用理由 |
| --- | --- | --- | --- |
| Frontend |  |  |  |
| Backend |  |  |  |
| Database |  |  |  |
| Infrastructure |  |  |  |
| Testing |  |  |  |
| CI/CD |  |  |  |

## 技術選定の比較

### 選択肢A

- メリット:
- デメリット:
- コスト:
- リスク:

### 選択肢B

- メリット:
- デメリット:
- コスト:
- リスク:

### 採用案

-

### 採用理由

-

## データフロー

主要なユースケースごとに複製し、`UC-xxx`、`FR-xxx`、API の操作 ID を記入します。`alt` には認可失敗や外部サービス障害など、設計対象の分岐を記入してください。以下は汎用例であり、初期サンプルの `hello()` の処理を示すものではありません。

```mermaid
sequenceDiagram
  actor User as 利用者
  participant App as 画面
  participant API as API
  participant DB as データベース
  User->>App: UC-001 の操作
  Note over App,API: FR-001 に対応
  App->>API: API-xxx リクエスト
  API->>DB: データ取得または更新
  alt 成功
    DB-->>API: 結果
    API-->>App: 成功応答
    App-->>User: 結果を表示
  else 失敗
    DB-->>API: エラー
    API-->>App: エラー応答
    App-->>User: エラーを表示
  end
```

### ドメインモデル（必要な場合）

複数のドメインオブジェクトとその責務を設計する場合に使用します。単純な CRUD のみなら省略可能です。概念上の関係を示す図で、実際のテーブルと制約は `docs/05-database-design.md` の ER 図に記入します。

```mermaid
classDiagram
  class ModelA {
    +id
    +operation()
  }
  class ModelB {
    +id
  }
  ModelA "1" --> "0..*" ModelB : 関連
```

## API構成

| API領域 | 目的 | 関連機能 |
| --- | --- | --- |
|  |  |  |

詳細は`docs/04-api-design.md`に記載します。

## データベース構成

| データ領域 | 主なデータ | 関連機能 |
| --- | --- | --- |
|  |  |  |

詳細は`docs/05-database-design.md`に記載します。

## 認証・認可

-

## セキュリティ方針

-

## デプロイ構成

| 環境 | 用途 | デプロイ方法 | 備考 |
| --- | --- | --- | --- |
| Local | 開発 |  |  |
| Staging | 検証 |  |  |
| Production | 本番 |  |  |

## 監視構成

-

## 主要リスク

| リスク | 影響 | 対応方針 |
| --- | --- | --- |
|  |  |  |

## 確定事項

-

## 仮定

-

## 未決定事項

-

## 確認したい事項

-

## 承認ゲート

- [ ] 技術スタックの推奨案と代替案を確認した
- [ ] 採用理由が明確である
- [ ] データフローが要件と整合している
- [ ] 構成図とシーケンス図の要素・処理が一致している
- [ ] セキュリティ方針が非機能要件と整合している
- [ ] 次の詳細設計フェーズに進むことを承認した
