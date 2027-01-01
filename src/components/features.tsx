import {
  Bot,
  CalendarDays,
  CircleDollarSign,
  FolderKanban,
  LayoutDashboard,
  MessageSquareText,
  Users,
} from "lucide-react";

const features = [
  {
    title: "İşletme kontrol paneli",
    description: "Gelir, görev, müşteri ve proje verilerini tek net bakış açısında görün.",
    icon: LayoutDashboard,
  },
  {
    title: "Müşteri yönetimi",
    description: "Müşteri bilgilerini, iletişim geçmişini ve fırsatları düzenli tutun.",
    icon: Users,
  },
  {
    title: "Gelir ve gider takibi",
    description: "İşletmenin nakit akışını ve temel finansal hareketlerini izleyin.",
    icon: CircleDollarSign,
  },
  {
    title: "Proje ve görev yönetimi",
    description: "Projeleri, sorumluları, teslim tarihlerini ve görevleri organize edin.",
    icon: FolderKanban,
  },
  {
    title: "Yapay zekâ asistanı",
    description: "Verilerden özetler çıkarın ve günlük kararlar için öneriler alın.",
    icon: Bot,
  },
  {
    title: "Takvim ve hatırlatıcılar",
    description: "Önemli toplantıları, teslimleri ve tekrar eden işleri kaçırmayın.",
    icon: CalendarDays,
  },
  {
    title: "Ekip ve iletişim",
    description: "Ekip üyelerini, görev sorumluluklarını ve iletişim akışını yönetin.",
    icon: MessageSquareText,
  },
];

export function Features() {
  return (
    <section id="ozellikler" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="eyebrow">Platform özellikleri</p>
          <h2 className="section-title mt-5">
            İşletmenin her hareketi,
            <span className="block text-[#d7b56d]">tek düzen içinde.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="feature-card rounded-2xl border border-white/8 p-6 sm:p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#d7b56d]/20 bg-[#d7b56d]/8 text-[#d7b56d]">
                <feature.icon size={20} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
