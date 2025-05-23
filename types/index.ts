export * from "./user";

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Stripe types
export interface StripePrice {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: "month" | "year";
  features: string[];
}

export interface CheckoutSession {
  url: string;
}

// Project types
export interface Project {
  id: string;
  name: string;
  description: string | null;
  userId: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
  isPublic?: boolean;
}

export interface UpdateProjectInput {
  name?: string;
  description?: string;
  isPublic?: boolean;
}

