import Link from "next/link";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata = {
  title: "新規登録 | SaaS Starter",
  description: "新しいアカウントを作成",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">アカウントを作成</h1>
          <p className="mt-2 text-slate-600">
            無料で始めましょう
          </p>
        </div>
        <AuthForm mode="signup" />
        <p className="text-center text-sm text-slate-600">
          すでにアカウントをお持ちの方は{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            ログイン
          </Link>
        </p>
      </div>
    </div>
  );
}

