# 従量課金（Usage-Based Billing）実装ガイド

Stripeのメーター課金を使用した従量課金の実装方法を説明します。

---

## 📋 概要

従量課金は以下のような場合に適しています：
- API呼び出し数に応じた課金
- ストレージ使用量に応じた課金
- アクティブユーザー数に応じた課金

---

## 🔧 Stripe での設定

### 1. メーター付き価格の作成

Stripe Dashboard → Products → 新規作成

```
価格モデル: 使用量に基づく
請求周期: 月次
使用量の記録方法: メーターイベントを使用
価格: 1ユニットあたり ¥1
```

### 2. 価格IDの取得

作成した価格のIDを `.env` に追加：

```
STRIPE_PRICE_ID_METERED=price_xxx
```

---

## 💻 コード実装

### 使用量の記録

```typescript
// lib/stripe.ts
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function recordUsage(
  subscriptionItemId: string,
  quantity: number
) {
  const usageRecord = await stripe.subscriptionItems.createUsageRecord(
    subscriptionItemId,
    {
      quantity,
      timestamp: Math.floor(Date.now() / 1000),
      action: "increment",
    }
  );

  return usageRecord;
}
```

### API呼び出し時の使用量記録

```typescript
// app/api/some-feature/route.ts
import { recordUsage } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ユーザーのサブスクリプション情報を取得
  const { data: userData } = await supabase
    .from("users")
    .select("stripe_subscription_item_id")
    .eq("id", user.id)
    .single();

  // 使用量を記録
  await recordUsage(userData.stripe_subscription_item_id, 1);

  // 実際の処理
  // ...

  return Response.json({ success: true });
}
```

### 使用量の表示

```typescript
// lib/stripe.ts
export async function getUsageSummary(subscriptionItemId: string) {
  const usageSummary = await stripe.subscriptionItems.listUsageSummaries(
    subscriptionItemId,
    { limit: 1 }
  );

  return usageSummary.data[0];
}
```

---

## 📊 データベーススキーマ

```typescript
// db/schema.ts
export const usage = pgTable("usage", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  feature: text("feature").notNull(), // 'api_calls', 'storage', etc.
  count: integer("count").default(0),
  period: text("period").notNull(), // '2024-01'
  createdAt: timestamp("created_at").defaultNow(),
});
```

---

## ✅ 確認事項

- [ ] Stripeでメーター付き価格を作成した
- [ ] サブスクリプション作成時にsubscription_item_idを保存している
- [ ] 使用量の記録がリアルタイムで行われている
- [ ] ユーザーに使用量を表示できている

