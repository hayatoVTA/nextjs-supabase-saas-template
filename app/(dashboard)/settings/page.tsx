import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "設定 | SaaS Starter",
  description: "アカウント設定",
};

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">設定</h1>
        <p className="text-muted-foreground">
          アカウントとプロフィールの設定を管理
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>プロフィール</CardTitle>
          <CardDescription>
            あなたの公開プロフィール情報を設定します
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">メールアドレス</Label>
            <Input
              id="email"
              type="email"
              defaultValue={user?.email || ""}
              disabled
            />
            <p className="text-sm text-muted-foreground">
              メールアドレスは変更できません
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="name">表示名</Label>
            <Input
              id="name"
              type="text"
              placeholder="あなたの名前"
              defaultValue={user?.user_metadata?.full_name || ""}
            />
          </div>
          <Button>保存</Button>
        </CardContent>
      </Card>

      {/* Subscription Settings */}
      <Card>
        <CardHeader>
          <CardTitle>サブスクリプション</CardTitle>
          <CardDescription>
            現在のプランと請求情報を管理
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="font-medium">現在のプラン</p>
              <p className="text-sm text-muted-foreground">Free プラン</p>
            </div>
            <Button variant="outline">プランを変更</Button>
          </div>
          <Separator />
          <div>
            <p className="font-medium">請求履歴</p>
            <p className="text-sm text-muted-foreground">
              まだ請求履歴がありません
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">危険な操作</CardTitle>
          <CardDescription>
            これらの操作は取り消すことができません
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">アカウントを削除</p>
              <p className="text-sm text-muted-foreground">
                すべてのデータが永久に削除されます
              </p>
            </div>
            <Button variant="destructive">アカウントを削除</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

