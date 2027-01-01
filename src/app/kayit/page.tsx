import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { Logo } from "@/components/logo";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <main className="auth-grid min-h-screen px-5 py-10 sm:px-8 lg:grid lg:grid-cols-2 lg:p-0">
      <section className="hidden lg:flex lg:flex-col lg:justify-between lg:border-r lg:border-white/8 lg:p-12">
        <Logo />
        <div className="max-w-xl">
          <p className="eyebrow">Yeni hesap</p>
          <h1 className="mt-5 text-6xl font-semibold leading-[1.05] tracking-[-0.05em] text-white">
            İşletmenizi
            <span className="block text-[#d7b56d]">tek yerde yönetin.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            NOVARA&apos;ya başlayarak işletme verilerinizi düzenli ve anlaşılır bir
            çalışma alanına taşıyın.
          </p>
        </div>
        <p className="text-xs text-slate-600">NOVARA — İlk sürüm demo arayüzü</p>
      </section>
      <section className="mx-auto flex w-full max-w-md items-center py-10 lg:px-12">
        <div className="w-full">
          <div className="lg:hidden"><Logo /></div>
          <p className="eyebrow mt-10 lg:mt-0">Hesap oluştur</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
            NOVARA&apos;ya başlayın.
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Hesap oluşturma ekranı görsel demo olarak hazırlanmıştır.
          </p>
          <Suspense fallback={<AuthForm mode="register" />}>
            <RegisterForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
