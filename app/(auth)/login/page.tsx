import Link from "next/link";
import { AuthForm } from "@/components/forms/auth-form";

export const metadata = {
  title: "ログイン | SaaS Starter",
  description: "アカウントにログイン",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">おかえりなさい</h1>
          <p className="mt-2 text-slate-600">
            アカウントにログインしてください
          </p>
        </div>
        <AuthForm mode="login" />
        <p className="text-center text-sm text-slate-600">
          アカウントをお持ちでない方は{" "}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            新規登録
          </Link>
        </p>
      </div>
    </div>
  );
}

