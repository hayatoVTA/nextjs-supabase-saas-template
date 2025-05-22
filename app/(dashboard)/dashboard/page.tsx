import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, CreditCard, Users, TrendingUp } from "lucide-react";

export const metadata = {
  title: "ダッシュボード | SaaS Starter",
  description: "あなたのダッシュボード",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">ダッシュボード</h1>
        <p className="text-muted-foreground">
          ようこそ、{user?.email?.split("@")[0]} さん
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="総ユーザー数"
          value="1,234"
          description="+12% from last month"
          icon={<Users className="h-4 w-4" />}
        />
        <StatsCard
          title="アクティブユーザー"
          value="890"
          description="+5% from last week"
          icon={<Activity className="h-4 w-4" />}
        />
        <StatsCard
          title="月間収益"
          value="¥234,500"
          description="+18% from last month"
          icon={<CreditCard className="h-4 w-4" />}
        />
        <StatsCard
          title="成長率"
          value="+23%"
          description="Quarter over quarter"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>最近のアクティビティ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ActivityItem
              title="新規ユーザー登録"
              description="user@example.com が登録しました"
              time="2分前"
            />
            <ActivityItem
              title="プランアップグレード"
              description="user2@example.com がProプランにアップグレード"
              time="15分前"
            />
            <ActivityItem
              title="新規プロジェクト作成"
              description="「マイプロジェクト」が作成されました"
              time="1時間前"
            />
            <ActivityItem
              title="支払い完了"
              description="¥2,980 の支払いが完了しました"
              time="3時間前"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function ActivityItem({
  title,
  description,
  time,
}: {
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <span className="text-sm text-muted-foreground">{time}</span>
    </div>
  );
}

