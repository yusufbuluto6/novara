"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { sectionLinks } from "@/data/navigation";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/6 bg-[#070a12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Logo onNavigate={() => setOpen(false)} />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
          {sectionLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition-colors hover:text-[#d7b56d]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/giris"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Giriş yap
          </Link>
          <Link href="/kayit" className="gold-button !min-h-10 !px-5 !py-2">
            Hesap oluştur
          </Link>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/6 bg-[#070a12] px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobil menü">
            {sectionLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid gap-3 border-t border-white/8 pt-5 sm:grid-cols-2">
              <Link
                href="/giris"
                onClick={() => setOpen(false)}
                className="outline-button"
              >
                Giriş yap
              </Link>
              <Link
                href="/kayit"
                onClick={() => setOpen(false)}
                className="gold-button"
              >
                Hesap oluştur
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
