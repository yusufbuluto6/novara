"use client";

import { createClient } from "@/lib/supabase/client";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type AuthFormProps = {
  mode: "login" | "register" | "reset";
  selectedPlan?: string;
};

export function AuthForm({ mode, selectedPlan }: AuthFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const fullName = String(form.get("fullName") ?? "").trim();
    const confirmPassword = String(form.get("confirmPassword") ?? "");
    const termsAccepted = form.get("terms") === "on";
    const supabase = createClient();

    if (mode === "register") {
      if (fullName.length < 2) {
        setLoading(false);
        setError("Ad soyad alanını doldurun.");
        return;
      }
      if (password.length < 8) {
        setLoading(false);
        setError("Şifre en az 8 karakter olmalıdır.");
        return;
      }
      if (password !== confirmPassword) {
        setLoading(false);
        setError("Şifreler aynı değil.");
        return;
      }
      if (!termsAccepted) {
        setLoading(false);
        setError("Kayıt için kullanım koşullarını kabul edin.");
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      setLoading(false);

      if (signUpError) {
        setError(
          signUpError.message.includes("already registered")
            ? "Bu e-posta adresi zaten kayıtlı."
            : "Kayıt tamamlanamadı. Bilgileri kontrol edin.",
        );
        return;
      }

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setMessage("Kayıt başarılı. E-posta adresinize gönderilen doğrulama bağlantısına tıklayın.");
      }
      return;
    }

    if (mode === "login") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (signInError) {
        setError(
          signInError.message.includes("Invalid login credentials")
            ? "E-posta veya şifre hatalı."
            : "Giriş yapılamadı. Bilgileri kontrol edin.",
        );
        return;
      }
      router.push("/dashboard");
      router.refresh();
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/sifre-guncelle`,
    });
    setLoading(false);
    if (resetError) {
      setError("Sıfırlama e-postası gönderilemedi. E-posta adresini kontrol edin.");
      return;
    }
    setMessage("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.");
  }

  const register = mode === "register";
  const reset = mode === "reset";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {register && selectedPlan && (
        <p className="rounded-xl border border-[#d7b56d]/20 bg-[#d7b56d]/8 px-4 py-3 text-sm text-[#d7b56d]">
          Seçilen paket: <strong>{selectedPlan}</strong>
        </p>
      )}
      {register && (
        <>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Şifre tekrar</span>
            <input
              name="confirmPassword"
              type="password"
              required
              minLength={8}
              placeholder="Şifrenizi tekrar girin"
              className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d7b56d]/50"
            />
          </label>
          <label className="flex items-start gap-3 text-sm leading-5 text-slate-400">
            <input name="terms" type="checkbox" required className="mt-1 accent-[#d7b56d]" />
            Kullanım koşullarını kabul ediyorum.
          </label>
        </>
      )}
      {register && (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Ad soyad</span>
          <input
            name="fullName"
            type="text"
            required
            placeholder="Adınız ve soyadınız"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d7b56d]/50"
          />
        </label>
      )}
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-300">E-posta adresi</span>
        <input
          name="email"
          type="email"
          required
          placeholder="ornek@sirket.com"
          className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d7b56d]/50"
        />
      </label>
      {!reset && (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Şifre</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            placeholder="En az 8 karakter"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[#d7b56d]/50"
          />
        </label>
      )}
      {mode === "login" && (
        <div className="flex justify-end text-sm">
          <Link href="/sifremi-unuttum" className="text-[#d7b56d] hover:text-[#e4c77f]">
            Şifremi unuttum
          </Link>
        </div>
      )}
      <button type="submit" disabled={loading} className="gold-button w-full disabled:cursor-not-allowed disabled:opacity-60">
        {loading
          ? "İşleniyor..."
          : mode === "login"
            ? "Giriş yap"
            : mode === "register"
              ? "Hesap oluştur"
              : "Sıfırlama bağlantısı gönder"}
        {!loading && <ArrowRight size={18} />}
      </button>
      {error && (
        <p role="alert" className="flex gap-2 rounded-xl border border-red-400/20 bg-red-400/8 p-4 text-sm leading-5 text-red-300">
          <CircleAlert className="mt-0.5 shrink-0" size={17} />
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="flex gap-2 rounded-xl border border-[#d7b56d]/20 bg-[#d7b56d]/8 p-4 text-sm leading-5 text-[#d7b56d]">
          <CheckCircle2 className="mt-0.5 shrink-0" size={17} />
          {message}
        </p>
      )}
      {mode === "login" && (
        <p className="text-center text-sm text-slate-500">
          Hesabınız yok mu?{" "}
          <Link href="/kayit" className="text-[#d7b56d]">Hesap oluşturun</Link>
        </p>
      )}
      {mode === "register" && (
        <p className="text-center text-sm text-slate-500">
          Zaten hesabınız var mı?{" "}
          <Link href="/giris" className="text-[#d7b56d]">Giriş yapın</Link>
        </p>
      )}
      {mode === "reset" && (
        <p className="text-center text-sm text-slate-500">
          <Link href="/giris" className="text-[#d7b56d]">Giriş ekranına dönün</Link>
        </p>
      )}
    </form>
  );
}
