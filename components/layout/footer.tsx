import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold">SaaS Starter</h3>
            <p className="mt-4 text-sm text-slate-600">
              Next.js × Supabase × Stripe で構築された
              モダンSaaSスターターキット
            </p>
          </div>
          <div>
            <h4 className="font-semibold">プロダクト</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/pricing" className="hover:text-foreground">
                  料金プラン
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-foreground">
                  機能
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground">
                  ドキュメント
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">会社</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-foreground">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-foreground">
                  ブログ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">法的情報</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground">
                  利用規約
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-slate-600">
          © {new Date().getFullYear()} SaaS Starter. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

