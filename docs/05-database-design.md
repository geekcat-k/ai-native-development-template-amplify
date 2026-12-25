# 05. Database Design

Amplify Gen 3 の PostgreSQL スキーマ、権限、保持方針を整理するためのテンプレートです。

## 前提

- 参照する基本設計: `docs/03-architecture.md`
- 対象リリース:
- 作成日:
- 最終更新日:

## 初期構成

初期サンプルにアプリ固有のテーブルはありません。`migrations/20261225000000_create_hello_function.sql` が読み取り専用の `public.hello()` を作成し、`anon` に実行権限を与えます。Gen 3 のバックエンド自体は PostgreSQL と認証を用意します。

## テーブル一覧

| テーブル | 用途 | 主キー | RLS | 備考 |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## ER 図

データモデルを追加するときに、実際のテーブル名、主キー、外部キー、多重度に置き換えてください。以下は記法の例で、初期サンプルにはこのテーブルは存在しません。図にない制約や権限はテーブル詳細にも記入します。

```mermaid
erDiagram
  ENTITY_A ||--o{ ENTITY_B : has
  ENTITY_A {
    uuid id PK
  }
  ENTITY_B {
    uuid id PK
    uuid entity_a_id FK
  }
```

| 関係 | 多重度 | 外部キー | 削除時の動作 | 関連機能ID |
| --- | --- | --- | --- | --- |
| ENTITY_A → ENTITY_B | 1 対 0 以上 | `ENTITY_B.entity_a_id` |  |  |

## テーブル詳細

### テーブル名

- 目的:
- カラムと型:
- インデックス:
- 外部キーと制約:
- `anon` の権限:
- `authenticated` の権限:
- RLS ポリシー:
- 保持期間と削除方針:

## マイグレーション方針

- 新しい変更は `aws amplifygen3 local migration create --description "変更内容"` で作る。
- 適用済みのマイグレーションは書き換えず、新しいファイルで変更する。
- ローカルと preview で権限と RLS を確認してから production に適用する。

## バックアップ・復元

- 保存期間:
- 復元手順:
- 復元の確認方法:

## 個人情報・機密情報

| データ | 保存場所 | アクセス制御 | 保持期間 |
| --- | --- | --- | --- |
|  |  |  |  |
