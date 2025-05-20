import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const metadata = {
  title: "料金プラン | SaaS Starter",
  description: "シンプルで透明性のある料金プラン",
};

const plans = [
  {
    name: "Free",
    price: "¥0",
    period: "",
    description: "個人プロジェクトや学習に最適",
    features: [
      "基本機能へのアクセス",
      "3プロジェクトまで",
      "1GBストレージ",
      "コミュニティサポート",
      "基本的な分析",
    ],
    cta: "無料で始める",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "¥2,980",
    period: "/月",
    description: "成長中のビジネスに最適",
    features: [
      "すべての機能へのアクセス",
      "無制限プロジェクト",
      "100GBストレージ",
      "優先サポート",
      "高度な分析機能",
      "カスタムドメイン",
      "チームメンバー5人まで",
      "API アクセス",
    ],
    cta: "Proを始める",
    href: "/signup?plan=pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "お問い合わせ",
    period: "",
    description: "大規模チーム・企業向け",
    features: [
      "Proの全機能",
      "無制限ストレージ",
      "専属サポート",
      "SLA保証",
      "カスタム統合",
      "無制限チームメンバー",
      "オンプレミスオプション",
      "セキュリティ監査",
    ],
    cta: "お問い合わせ",
    href: "/contact",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            シンプルで透明な料金
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            必要な機能に合わせてプランを選択。いつでもアップグレード可能です。
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-xl ring-1 ring-primary"
                  : "bg-white shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="mb-4">
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    人気
                  </span>
                </div>
              )}
              <h3 className="text-xl font-semibold text-slate-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
              <p className="mt-6">
                <span className="text-4xl font-bold text-slate-900">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-slate-600">{plan.period}</span>
                )}
              </p>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  asChild
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mx-auto mt-24 max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">
            よくある質問
          </h2>
          <dl className="mt-10 space-y-8">
            <div>
              <dt className="text-lg font-semibold text-slate-900">
                いつでもプランを変更できますか？
              </dt>
              <dd className="mt-2 text-slate-600">
                はい、いつでもアップグレードまたはダウングレードが可能です。
                変更は次の請求サイクルから適用されます。
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold text-slate-900">
                無料トライアルはありますか？
              </dt>
              <dd className="mt-2 text-slate-600">
                Proプランは14日間の無料トライアルをご利用いただけます。
                クレジットカード情報は不要です。
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold text-slate-900">
                返金ポリシーはありますか？
              </dt>
              <dd className="mt-2 text-slate-600">
                30日間の返金保証があります。ご満足いただけない場合は、
                全額返金いたします。
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

