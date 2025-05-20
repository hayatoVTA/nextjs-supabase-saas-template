import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Zap, Shield, Globe } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              Build Your SaaS
              <span className="text-primary"> 10x Faster</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Next.js × Supabase × Stripe のフルスタックスターターキット。
              認証・課金・ダッシュボードがすべて揃っています。
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/signup">
                  無料で始める
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/pricing">料金プラン</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              すべてが揃ったスターターキット
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              モダンSaaSに必要な機能がすべて実装済み
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="認証 & 認可"
              description="Supabase Auth による安全な認証。RLSでデータアクセスを保護。"
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Stripe課金"
              description="サブスクリプション課金を簡単に実装。Free/Proプラン対応。"
            />
            <FeatureCard
              icon={<Globe className="h-6 w-6" />}
              title="即デプロイ"
              description="VercelまたはCloudflare Pagesにワンクリックでデプロイ可能。"
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-slate-50 py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              シンプルな料金プラン
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              必要な機能に合わせてプランを選択
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl gap-8 lg:grid-cols-2">
            <PricingCard
              title="Free"
              price="¥0"
              description="個人プロジェクトに最適"
              features={[
                "基本機能へのアクセス",
                "3プロジェクトまで",
                "コミュニティサポート",
              ]}
              buttonText="無料で始める"
              buttonHref="/signup"
            />
            <PricingCard
              title="Pro"
              price="¥2,980"
              period="/月"
              description="本格的なビジネス向け"
              features={[
                "すべての機能へのアクセス",
                "無制限プロジェクト",
                "優先サポート",
                "高度な分析機能",
                "カスタムドメイン",
              ]}
              buttonText="Proを始める"
              buttonHref="/signup?plan=pro"
              highlighted
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              今すぐSaaS開発を始めよう
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              数分でプロダクションレディなSaaSを構築
            </p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link href="/signup">
                  無料で始める
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-8 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mt-6 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </div>
  );
}

function PricingCard({
  title,
  price,
  period,
  description,
  features,
  buttonText,
  buttonHref,
  highlighted,
}: {
  title: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonHref: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-8 ${
        highlighted
          ? "border-primary bg-primary/5 shadow-lg"
          : "bg-white shadow-sm"
      }`}
    >
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <p className="mt-6">
        <span className="text-4xl font-bold text-slate-900">{price}</span>
        {period && <span className="text-slate-600">{period}</span>}
      </p>
      <ul className="mt-8 space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <Check className="h-5 w-5 text-primary" />
            <span className="text-slate-600">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button
          asChild
          className="w-full"
          variant={highlighted ? "default" : "outline"}
        >
          <Link href={buttonHref}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  );
}

