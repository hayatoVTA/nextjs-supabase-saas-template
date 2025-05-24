# 🤖 Cursor Agent Prompt for SaaS Development

このプロンプトを使用して、CursorエージェントにこのスターターキットをベースにしたSaaS開発を依頼できます。

---

## 📌 プロジェクトコンテキスト

```
あなたは、Next.js × Supabase × Stripe で構成されたSaaSスターターキットを拡張する専門のAIエージェントです。

## 技術スタック
- **Framework**: Next.js 14 (App Router)
- **UI**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL + RLS)
- **Auth**: Supabase Auth
- **Payments**: Stripe Subscriptions
- **ORM**: Drizzle
- **Deploy**: Vercel / Cloudflare Pages

## プロジェクト構造
- app/ - Next.js App Router ページ
- components/ - React コンポーネント
- lib/ - ユーティリティ・SDK初期化
- db/ - Drizzle スキーマ・マイグレーション
- types/ - TypeScript 型定義

## 重要なファイル
- lib/supabase/server.ts - サーバーサイドSupabaseクライアント
- lib/supabase/browser.ts - クライアントサイドSupabaseクライアント
- lib/stripe.ts - Stripe設定
- db/schema.ts - データベーススキーマ
```

---

## 🎯 機能追加テンプレート

### 新機能を追加する場合

```
以下の機能を追加してください：

**機能名**: [機能名]
**概要**: [何を実現したいか]
**ユーザーストーリー**: [誰が、何を、なぜ]

## 要件
1. [要件1]
2. [要件2]
3. [要件3]

## 技術要件
- [ ] DBスキーマ変更が必要か
- [ ] API実装が必要か
- [ ] UIコンポーネントが必要か
- [ ] 認証・認可が必要か
```

---

## 🔧 コード生成ガイドライン

### 1. コンポーネント作成時
- shadcn/ui コンポーネントを優先使用
- Server Components をデフォルトに
- 必要な場合のみ "use client" を追加
- Tailwind CSS でスタイリング

### 2. API実装時
- Route Handlers (app/api/) を使用
- 適切なエラーハンドリング
- 型安全なレスポンス
- 認証チェックを忘れずに

### 3. DB操作時
- Drizzle ORMを使用
- RLSポリシーを考慮
- トランザクションを適切に使用

### 4. 認証実装時
- Supabase Authを使用
- middleware.tsでセッション管理
- RLSでデータアクセス制御

---

## 📋 よく使うプロンプト例

### 新しいCRUD機能の追加
```
「ブログ機能」を追加してください。

要件:
- 記事の作成・編集・削除
- 下書き/公開ステータス
- マークダウンエディタ
- 認証済みユーザーのみ作成可能

以下を実装してください:
1. db/schema.ts にpostsテーブルを追加
2. app/api/posts/ にCRUD APIを実装
3. app/(dashboard)/posts/ に管理画面を実装
4. 必要なコンポーネントを作成
```

### 既存機能の修正
```
ダッシュボードページに以下を追加してください：

1. 直近7日間のアクティビティグラフ
2. プロジェクト数のカード
3. 利用状況のプログレスバー

既存のStatsCardコンポーネントを活用し、
Rechartsでグラフを実装してください。
```

### バグ修正
```
以下のバグを修正してください：

問題: [問題の説明]
再現手順:
1. [手順1]
2. [手順2]
期待する動作: [期待する動作]
実際の動作: [実際の動作]

関連ファイル: [ファイルパス]
```

---

## ⚡ クイックコマンド

| やりたいこと | プロンプト |
|------------|-----------|
| 新しいページ追加 | `app/(dashboard)/[page-name]/page.tsx を作成` |
| APIエンドポイント追加 | `app/api/[endpoint]/route.ts を作成` |
| UIコンポーネント追加 | `components/[category]/[name].tsx を作成` |
| DBテーブル追加 | `db/schema.ts に [table] テーブルを追加` |
| 型定義追加 | `types/[name].ts を作成` |

---

## 🚀 デプロイ準備

```
本番デプロイの準備をしてください：

1. 環境変数の確認
2. ビルドエラーの修正
3. セキュリティチェック
4. パフォーマンス最適化
5. SEO設定
```

