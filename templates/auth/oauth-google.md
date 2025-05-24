# Google OAuth 実装ガイド

このガイドでは、Supabase + Google OAuthの設定方法を説明します。

---

## 📋 前提条件

- Supabaseプロジェクトが作成済み
- Google Cloud Consoleへのアクセス権

---

## 🔧 セットアップ手順

### 1. Google Cloud Console での設定

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. プロジェクトを選択または新規作成
3. 「APIとサービス」→「認証情報」を開く
4. 「認証情報を作成」→「OAuthクライアントID」を選択

### 2. OAuth同意画面の設定

```
アプリ名: [あなたのアプリ名]
ユーザーサポートメール: [メールアドレス]
承認済みドメイン: [your-domain.com]
```

### 3. OAuthクライアントIDの作成

```
アプリケーションの種類: ウェブアプリケーション
名前: [任意の名前]

承認済みのJavaScript生成元:
- http://localhost:3000
- https://your-domain.com

承認済みのリダイレクトURI:
- https://[your-project-ref].supabase.co/auth/v1/callback
```

### 4. Supabase での設定

1. Supabase Dashboard → Authentication → Providers
2. Google を有効化
3. Client ID と Client Secret を入力

---

## 💻 コード実装

### クライアントサイド

```typescript
// lib/supabase/browser.ts
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// Google OAuth でサインイン
const signInWithGoogle = async () => {
  const supabase = createClient();
  await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/api/auth/callback`,
    },
  });
};
```

### サーバーサイド（Callback）

```typescript
// app/api/auth/callback/route.ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
```

---

## ✅ 確認事項

- [ ] Google Cloud Console で OAuth が設定されている
- [ ] Supabase で Google Provider が有効化されている
- [ ] リダイレクトURIが正しく設定されている
- [ ] 環境変数が正しく設定されている

