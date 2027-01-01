import { createClient } from "@/lib/supabase/server";
import { LogOut, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

export const instant = false;

async function logout() {
  "use server";

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/giris");
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect("/giris");
  }

  const fullName =
    typeof data.user.user_metadata.full_name === "string"
      ? data.user.user_metadata.full_name
      : "";

  return (
    <main className="auth-grid min-h-screen px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.025] px-5 py-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#d7b56d]">NOVARA</p>
            <p className="mt-1 text-sm text-slate-400">Güvenli çalışma alanı</p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="outline-button !min-h-10 !px-4 !py-2"
            >
              <LogOut size={16} />
              Çıkış yap
            </button>
          </form>
        </header>

        <section className="mt-8 rounded-[2rem] border border-[#d7b56d]/20 bg-[#090d16] p-6 sm:p-10">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#d7b56d]/20 bg-[#d7b56d]/8 text-[#d7b56d]">
            <ShieldCheck size={23} />
          </span>
          <p className="eyebrow mt-8">Dashboard</p>
          <h1 className="section-title mt-5">
            Hoş geldiniz,
            <span className="block text-[#d7b56d]">
              {fullName || data.user.email || "NOVARA kullanıcı"}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">
            Oturumunuz başarıyla doğrulandı. NOVARA Dashboard ilk sürümünde
            güvenli kullanıcı oturumu aktif; işletme modülleri daha sonra
            eklenecektir.
          </p>
          <div className="mt-8 rounded-xl border border-white/8 bg-white/[0.025] p-4 text-sm text-slate-400">
            Oturum e-postası: <span className="text-white">{data.user.email}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
