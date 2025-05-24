# 分析ウィジェット実装ガイド

ダッシュボードに分析ウィジェットを追加する方法を説明します。

---

## 📋 概要

このガイドでは以下を実装します：
- 日次アクティブユーザーグラフ
- 収益グラフ
- KPIカード
- リアルタイム統計

---

## 📦 依存関係のインストール

```bash
pnpm add recharts
```

---

## 💻 コード実装

### 折れ線グラフコンポーネント

```typescript
// components/dashboard/line-chart.tsx
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  date: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
  dataKey?: string;
  color?: string;
}

export function DashboardLineChart({
  data,
  dataKey = "value",
  color = "#2563eb",
}: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
```

### 棒グラフコンポーネント

```typescript
// components/dashboard/bar-chart.tsx
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  name: string;
  value: number;
}

interface BarChartProps {
  data: DataPoint[];
  color?: string;
}

export function DashboardBarChart({
  data,
  color = "#2563eb",
}: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
```

### 分析ダッシュボードページ

```typescript
// app/(dashboard)/analytics/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardLineChart } from "@/components/dashboard/line-chart";
import { DashboardBarChart } from "@/components/dashboard/bar-chart";

// サンプルデータ
const dailyActiveUsers = [
  { date: "1/1", value: 120 },
  { date: "1/2", value: 150 },
  { date: "1/3", value: 180 },
  { date: "1/4", value: 200 },
  { date: "1/5", value: 190 },
  { date: "1/6", value: 220 },
  { date: "1/7", value: 250 },
];

const revenueByPlan = [
  { name: "Free", value: 0 },
  { name: "Pro", value: 45000 },
  { name: "Enterprise", value: 120000 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">分析</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>日次アクティブユーザー</CardTitle>
          </CardHeader>
          <CardContent>
            <DashboardLineChart data={dailyActiveUsers} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>プラン別収益</CardTitle>
          </CardHeader>
          <CardContent>
            <DashboardBarChart data={revenueByPlan} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

---

## 🔌 データソース

### Supabaseからデータ取得

```typescript
// lib/analytics.ts
import { createClient } from "@/lib/supabase/server";

export async function getDailyActiveUsers(days: number = 7) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .rpc("get_daily_active_users", { days_count: days });

  if (error) throw error;
  return data;
}
```

### Supabase Function (SQL)

```sql
-- supabase/migrations/xxx_analytics_functions.sql
CREATE OR REPLACE FUNCTION get_daily_active_users(days_count INT)
RETURNS TABLE (date DATE, count BIGINT)
AS $$
BEGIN
  RETURN QUERY
  SELECT
    DATE(created_at) as date,
    COUNT(DISTINCT user_id) as count
  FROM activity_logs
  WHERE created_at >= CURRENT_DATE - days_count
  GROUP BY DATE(created_at)
  ORDER BY date;
END;
$$ LANGUAGE plpgsql;
```

---

## ✅ 確認事項

- [ ] Rechartsがインストールされている
- [ ] グラフコンポーネントが作成されている
- [ ] データ取得関数が実装されている
- [ ] レスポンシブデザインになっている

