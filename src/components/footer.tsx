import Link from "next/link";
import { Logo } from "@/components/logo";
import { sectionLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/7 px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
            İşletme kararlarını tek çalışma alanında birleştiren premium yönetim platformu.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
          {sectionLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#d7b56d]">
              {link.label}
            </Link>
          ))}
          <Link href="/giris" className="hover:text-[#d7b56d]">Giriş yap</Link>
          <Link href="/kayit" className="hover:text-[#d7b56d]">Hesap oluştur</Link>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/6 pt-6 text-xs text-slate-600">
        © 2027 NOVARA. İlk sürüm — örnek arayüz.
      </div>
    </footer>
  );
}
