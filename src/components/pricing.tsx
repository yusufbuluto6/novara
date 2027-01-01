import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Ücretsiz",
    price: "$0",
    description: "Temel işletme ihtiyaçları için.",
    features: ["Temel özellikler", "Sınırlı kullanım", "Açıkça belirtilen reklam alanları"],
    cta: "Ücretsiz başlayın",
    planId: "free",
  },
  {
    name: "Plus",
    price: "$9",
    description: "Büyüyen ekipler için gelişmiş kullanım.",
    features: ["Reklamsız kullanım", "Gelişmiş özellikler", "Daha yüksek kullanım limitleri"],
    cta: "Plus&apos;ı seçin",
    featured: true,
    planId: "plus",
  },
  {
    name: "Premium",
    price: "$19",
    description: "Kapsamlı analiz ve ekip yönetimi.",
    features: ["Plus özellikleri", "Gelişmiş yapay zekâ", "Ayrıntılı analizler", "Gelişmiş ekip yönetimi"],
    cta: "Premium&apos;ı seçin",
    planId: "premium",
  },
];

export function Pricing() {
  return (
    <section id="fiyatlar" className="border-y border-white/6 bg-[#090d16] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Üyelik paketleri</p>
          <h2 className="section-title mt-5">
            İhtiyacınıza uygun
            <span className="block text-[#d7b56d]">başlangıç planı.</span>
          </h2>
          <p className="mt-5 text-sm text-slate-400">
            Fiyatlar şimdilik örnek olarak gösterilmektedir. Gerçek ödeme sistemi
            daha sonra kurulacaktır.
          </p>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative rounded-2xl border p-7 sm:p-8 ${
                plan.featured
                  ? "border-[#d7b56d]/35 bg-[#d7b56d]/6"
                  : "border-white/8 bg-white/[0.018]"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-[#d7b56d] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#10131a]">
                  Önerilen
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 min-h-10 text-sm leading-5 text-slate-400">{plan.description}</p>
              <div className="mt-7 flex items-end gap-2">
                <strong className="text-5xl font-semibold tracking-[-0.06em] text-white">{plan.price}</strong>
                <span className="pb-1 text-sm text-slate-500">/ ay</span>
              </div>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="mt-0.5 shrink-0 text-[#d7b56d]" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={`/kayit?plan=${plan.planId}`}
                className={plan.featured ? "gold-button mt-9 w-full" : "outline-button mt-9 w-full"}
              >
                {plan.cta.replace("&apos;", "'")}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
