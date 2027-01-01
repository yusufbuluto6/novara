"use client";

import { createClient } from "@/lib/supabase/client";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (password.length < 8) {
      setError("Şifre en az 8 karakter olmalıdır.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Şifreler aynı değil.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (updateError) {
      setError("Şifre güncellenemedi. Yeni sıfırlama bağlantısı isteyin.");
      return;
    }

    setMessage("Şifreniz güncellendi. Giriş sayfasına yönlendiriliyorsunuz.");
    setTimeout(() => router.push("/giris"), 1200);
  }

  return (
    <main className="auth-grid min-h-screen px-5 py-10 sm:px-8">
      <section className="mx-auto flex w-full max-w-md items-center py-10">
        <div className="w-full">
          <p className="eyebrow">Yeni şifre</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
            Şifrenizi güncelleyin.
          </h1>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Yeni şifre</span>
              <input name="password" type="password" required minLength={8} className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none focus:border-[#d7b56d]/50" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Yeni şifre tekrar</span>
              <input name="confirmPassword" type="password" required minLength={8} className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 text-sm text-white outline-none focus:border-[#d7b56d]/50" />
            </label>
            {error && <p role="alert" className="flex gap-2 rounded-xl border border-red-400/20 bg-red-400/8 p-4 text-sm text-red-300"><CircleAlert size={18} />{error}</p>}
            {message && <p role="status" className="flex gap-2 rounded-xl border border-[#d7b56d]/20 bg-[#d7b56d]/8 p-4 text-sm text-[#d7b56d]"><CheckCircle2 size={18} />{message}</p>}
            <button type="submit" disabled={loading} className="gold-button w-full disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Güncelleniyor..." : "Şifreyi güncelle"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
