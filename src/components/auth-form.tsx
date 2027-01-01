"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

type AuthFormProps = {
  mode: "login" | "register" | "reset";
  selectedPlan?: string;
};

export function AuthForm({ mode, selectedPlan }: AuthFormProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo arayüz — gerçek hesap işlemleri daha sonra aktif olacak.");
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
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Ad soyad</span>
          <input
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
      <button type="submit" className="gold-button w-full">
        {mode === "login" && "Giriş yap"}
        {mode === "register" && "Hesap oluştur"}
        {mode === "reset" && "Sıfırlama bağlantısı gönder"}
        <ArrowRight size={18} />
      </button>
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
