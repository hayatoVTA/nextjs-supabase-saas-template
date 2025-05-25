# 📘 Next.js × Supabase × Stripe SaaS Starter Kit

フルスタックSaaSを最速で構築するためのスターターキットです。

Next.js App Router / Supabase Auth / Stripe Subscription / shadcn/ui を採用し、
モダンSaaSに必要な "認証・課金・ダッシュボード・UI基盤" がすべて揃っています。

本テンプレートは、Cursorエージェントによる **自動生成・自動拡張** にも対応しています。

---

## 🚀 Features

- **Next.js 14 App Router**（RSC最適化）
- **Supabase Auth & RLS**
- **Stripe Subscription（Free / Pro）**
- **shadcn/ui 導入済み**
- **Drizzle によるDBスキーマ管理**
- **Cloudflare Pages / Vercel どちらでもデプロイ可能**
- **Route HandlersベースのAPI実装**
- **型安全なDBアクセス**
- **Dashboard / Pricing / Settingsページ サンプル実装**
- **Cursor Agentでのプロジェクト自動生成サポート**

---

## 🏗️ Project Structure

```
/
├── app/
│   ├── (marketing)/          
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   └── callback/route.ts
│   │   ├── stripe/
│   │   │   ├── create-session/route.ts
│   │   │   └── webhook/route.ts
│   │   └── user/
│   │       └── me/route.ts
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── dashboard/
│   └── forms/
│
├── lib/
│   ├── supabase/browser.ts
│   ├── supabase/server.ts
│   ├── auth.ts
│   ├── stripe.ts
│   └── utils.ts
│
├── db/
│   ├── schema.ts
│   └── migrations/
│
├── scripts/
│   ├── generate-readme.ts
│   ├── gen-env-template.ts
│   └── seed.ts
│
├── types/
│   ├── user.ts
│   └── index.ts
│
├── public/
│
├── package.json
├── supabase/config.toml
├── .env.example
└── README.md
```

---

## 🧪 Tech Stack

| Category  | Tools                         |
| --------- | ----------------------------- |
| Framework | Next.js 14 (App Router)       |
| UI        | Tailwind CSS / shadcn/ui      |
| Backend   | Supabase（Auth / DB / Storage） |
| Payments  | Stripe Subscription           |
| ORM       | Drizzle                       |
| Deploy    | Cloudflare Pages / Vercel     |
| Agent     | Cursor Agent Support          |

---

## 🔐 Environment Variables

`.env.example` を以下の内容で用意しています：

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_KEY=
```

---

## ▶️ Setup

### 1. 依存関係インストール

```bash
pnpm install
```

### 2. 開発サーバー起動

```bash
pnpm dev
```

### 3. Supabase設定

```bash
supabase init
supabase link
supabase db push
```

### 4. Stripe設定

Stripe Dashboardで以下を取得してください：

- Secret Key
- Publishable Key
- Webhook Secret

---

## 📦 Deploy

### ■ Vercel

1. 新規プロジェクトを作成
2. 環境変数を全て設定
3. Deploy

### ■ Cloudflare Pages

```bash
npm create cloudflare@latest
```

- Workers / Pages のどちらでも動作します。

---

## 🧩 Cursor Agent Integration

以下のエージェントプロンプトを使うと、
このスターターキットをベースに **AIが自動でSaaSを拡張** できます：

```
cursor/agent.md  
```

詳細は [cursor/agent.md](./cursor/agent.md) を参照してください。

---

## 📁 追加リソース

### cursor/ - エージェントプロンプト

- `agent.md` - 完全版エージェントプロンプト
- `extend-feature.md` - 機能追加テンプレ
- `bugfix.md` - 修正依頼テンプレ

### templates/ - 機能追加テンプレート

- `auth/oauth-google.md` - Google OAuth実装
- `billing/usage-based-billing.md` - 従量課金実装
- `dashboard/analytics-widget.md` - 分析ウィジェット
- `ai/chatbot-rag.md` - RAGチャットボット

### docs/ - 技術資料

- `architecture.md` - アーキテクチャ設計
- `supabase-rls.md` - RLSポリシー設計
- `stripe-flow.md` - Stripe決済フロー
- `api-design.md` - API設計
- `roadmap.md` - ロードマップ

---

## 📘 License

MIT

---

## ⭐️ Contributing

PR / Issue 大歓迎です！

---

## 🙌 Acknowledgements

This starter kit is designed to accelerate the development of modern SaaS products
using Next.js × Supabase × Stripe.

