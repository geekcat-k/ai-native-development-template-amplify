# 04. API Design

Amplify Gen 3 の Data API とデータベース関数を定義するためのテンプレートです。

## 前提

- 参照する基本設計: `docs/03-architecture.md`
- 対象リリース:
- 作成日:
- 最終更新日:

## API 設計方針

- データ定義の正本は `migrations/` の SQL に置く。
- `anon` と `authenticated` の権限を操作ごとに明記する。
- テーブルは RLS と権限を設計してから公開する。

## 操作一覧

| ID | 種類 | 名前 | 入力 | 出力 | 権限 | 関連機能 |
| --- | --- | --- | --- | --- | --- | --- |
| API-001 | RPC | `public.hello()` | なし | `text` | `anon` に execute | 初期サンプル |
|  |  |  |  |  |  |  |

## 操作詳細

### API-001: hello

- 目的: Data API と PostgreSQL の接続確認
- 副作用: なし
- 実装: `migrations/20261225000000_create_hello_function.sql`
- 呼び出し: Gen 3 クライアントの `rpc('hello')`
- エラー時の画面表示: 接続または API エラーを表示する

## 操作別シーケンス図

設計対象の操作ごとに図を複製し、`API-xxx` を操作一覧の ID に置き換えてください。認証が不要な操作では認証・認可の段階を削除します。入力検証、権限確認、RLS、失敗応答などは実際の処理順に合わせます。以下は汎用例であり、初期サンプルの `hello()` の処理ではありません。

```mermaid
sequenceDiagram
  actor User as 利用者
  participant Client as Gen 3 クライアント
  participant API as Data API
  participant DB as PostgreSQL
  User->>Client: UC-xxx の操作
  Client->>API: API-xxx を呼び出す
  API->>API: 入力と権限を確認
  alt 許可される
    API->>DB: 関数実行またはデータ操作
    alt 処理成功
      DB-->>API: 結果
      API-->>Client: 成功応答
      Client-->>User: 結果を表示
    else データ処理失敗
      DB-->>API: エラー
      API-->>Client: エラー応答
      Client-->>User: エラーを表示
    end
  else 許可されない
    API-->>Client: 権限エラー
    Client-->>User: 権限エラーを表示
  end
```

### API-xxx の状態遷移（状態を持つ操作のみ）

状態を持つ機能では、許される遷移と操作・権限を記入します。状態を持たない操作ではこの節を削除してください。

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Active: API-xxx / 権限確認
  Active --> Closed: API-yyy / 権限確認
  Closed --> [*]
```

| 現在の状態 | 操作ID | 実行者・権限 | 次の状態 | 失敗時の扱い |
| --- | --- | --- | --- | --- |
| Draft | API-xxx |  | Active |  |

## プロジェクト固有の検討事項

- 認証・認可:
- 入力検証:
- ページネーション:
- エラー形式:
- 監視・アラート:
- 図と操作一覧・実装の対応:
