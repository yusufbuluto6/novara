import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Pricing } from "@/components/pricing";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />

      <section className="hero-grid relative px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d7b56d]/25 bg-[#d7b56d]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d7b56d]">
              <Sparkles size={14} />
              İşletmeler için yeni nesil çalışma alanı
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl lg:text-8xl">
              Tek çalışma alanı.
              <span className="block text-[#d7b56d]">Her işletme kararı.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-7 text-slate-300 sm:text-lg">
              İşletmenizi, müşterilerinizi, finansınızı ve projelerinizi tek bir
              platformdan yönetin.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link className="gold-button group w-full sm:w-auto" href="/kayit">
                Başlayın
                <ArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={18}
                />
              </Link>
              <Link className="outline-button w-full sm:w-auto" href="#ozellikler">
                NOVARA&apos;yı keşfedin
              </Link>
            </div>
          </div>

          <div className="mt-20 sm:mt-24">
            <DashboardPreview />
          </div>
        </div>
      </section>

      <Features />
      <Pricing />

      <section id="hakkimizda" className="border-y border-white/6 px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Hakkımızda</p>
            <h2 className="section-title mt-5">
              Karmaşayı azaltan,
              <span className="block text-[#d7b56d]">net kararlar veren platform.</span>
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>
              NOVARA, büyüyen işletmelerin günlük operasyonlarını tek bir düzen
              içinde toplamak için tasarlanıyor. Dağınık tablolar, ayrı uygulamalar
              ve eksik bilgiler yerine ortak bir çalışma alanı sunuyor.
            </p>
            <p>
              İlk sürümde odak noktamız; anlaşılır arayüz, hızlı erişim ve
              işletmenin kritik bilgilerini tek bakışta görme deneyimi.
            </p>
          </div>
        </div>
      </section>

      <section id="iletisim" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="contact-panel relative overflow-hidden rounded-[2rem] border border-[#d7b56d]/20 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="relative z-10">
              <p className="eyebrow">İletişim</p>
              <h2 className="section-title mx-auto mt-5 max-w-3xl">
                İşletmenizin yeni çalışma alanını keşfedin.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-slate-300">
                NOVARA hakkında bilgi almak veya ilk sürümün gelişimini takip etmek
                için iletişim adresimizi kullanın.
              </p>
              <p className="mt-8 inline-flex rounded-full border border-[#d7b56d]/20 bg-[#d7b56d]/8 px-5 py-3 text-sm font-medium text-[#d7b56d]">
                İletişim adresi hazırlanıyor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
