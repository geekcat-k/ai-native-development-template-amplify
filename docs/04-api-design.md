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

## プロジェクト固有の検討事項

- 認証・認可:
- 入力検証:
- ページネーション:
- エラー形式:
- 監視・アラート:
