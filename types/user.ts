export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  plan: "free" | "pro" | "enterprise";
  stripeCustomerId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithSubscription extends UserProfile {
  subscription: {
    id: string;
    status: string;
    priceId: string;
    currentPeriodEnd: Date;
  } | null;
}

export interface AuthUser {
  id: string;
  email: string;
  user_metadata: {
    full_name?: string;
    avatar_url?: string;
  };
}

