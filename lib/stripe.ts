import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const PLANS = {
  free: {
    name: "Free",
    description: "個人プロジェクトに最適",
    price: 0,
    priceId: process.env.STRIPE_PRICE_ID_FREE,
    features: [
      "基本機能へのアクセス",
      "3プロジェクトまで",
      "1GBストレージ",
      "コミュニティサポート",
    ],
  },
  pro: {
    name: "Pro",
    description: "成長中のビジネスに最適",
    price: 2980,
    priceId: process.env.STRIPE_PRICE_ID_PRO,
    features: [
      "すべての機能へのアクセス",
      "無制限プロジェクト",
      "100GBストレージ",
      "優先サポート",
      "高度な分析機能",
      "カスタムドメイン",
    ],
  },
} as const;

export type PlanType = keyof typeof PLANS;

export async function createCustomerPortalSession(customerId: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`,
  });

  return session;
}

export async function createCheckoutSession({
  priceId,
  userId,
  userEmail,
}: {
  priceId: string;
  userId: string;
  userEmail: string;
}) {
  const session = await stripe.checkout.sessions.create({
    customer_email: userEmail,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: "subscription",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    metadata: {
      userId,
    },
  });

  return session;
}

