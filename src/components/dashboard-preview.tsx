import {
  Bell,
  ChevronDown,
  CircleDollarSign,
  FolderKanban,
  LayoutDashboard,
  Search,
  Users,
} from "lucide-react";

const sidebar = [
  { label: "Kontrol paneli", icon: LayoutDashboard, active: true },
  { label: "Müşteriler", icon: Users },
  { label: "Finans", icon: CircleDollarSign },
  { label: "Projeler", icon: FolderKanban },
];

export function DashboardPreview() {
  return (
    <div className="mx-auto max-w-6xl rounded-[1.25rem] border border-white/10 bg-[#090d16] p-2 shadow-[0_35px_100px_rgba(0,0,0,0.55)] sm:rounded-[2rem] sm:p-3">
      <div className="overflow-hidden rounded-[0.9rem] border border-white/8 bg-[#0c111d] sm:rounded-[1.35rem]">
        <div className="flex h-12 items-center justify-between border-b border-white/7 px-4 sm:h-14 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef6a67]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e6bd60]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#55be78]" />
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.025] px-3 py-1.5 text-[0.65rem] text-slate-500 sm:flex">
            <Search size={12} />
            Platformda ara
          </div>
          <Bell size={16} className="text-slate-500" />
        </div>
        <div className="grid min-h-[420px] grid-cols-1 sm:grid-cols-[150px_1fr] lg:grid-cols-[190px_1fr]">
          <aside className="hidden border-r border-white/7 p-4 sm:block">
            <div className="mb-7 flex items-center gap-2 px-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#d7b56d] text-xs font-bold text-[#10131a]">N</span>
              <span className="text-xs font-semibold tracking-[0.16em] text-white">NOVARA</span>
            </div>
            <div className="space-y-1">
              {sidebar.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.68rem] ${
                    item.active
                      ? "bg-[#d7b56d]/10 text-[#d7b56d]"
                      : "text-slate-500"
                  }`}
                >
                  <item.icon size={14} />
                  {item.label}
                </div>
              ))}
            </div>
          </aside>
          <div className="p-5 sm:p-6 lg:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-slate-600">Kontrol paneli</p>
                <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">İyi günler, Elmin</h3>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/8 px-3 py-2 text-[0.68rem] text-slate-400">
                Bu ay <ChevronDown size={12} />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["Toplam gelir", "₺248.500", "+18%"],
                ["Aktif müşteri", "1.284", "+12%"],
                ["Açık proje", "24", "+5"],
                ["Bekleyen görev", "38", "-8"],
              ].map(([label, value, change]) => (
                <div key={label} className="rounded-xl border border-white/7 bg-white/[0.025] p-3 sm:p-4">
                  <p className="text-[0.62rem] text-slate-500 sm:text-[0.68rem]">{label}</p>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <strong className="text-sm text-white sm:text-lg">{value}</strong>
                    <span className="text-[0.58rem] text-[#77c993]">{change}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-xl border border-white/7 bg-white/[0.025] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-300">Gelir akışı</p>
                  <span className="text-[0.62rem] text-slate-600">Son 6 ay</span>
                </div>
                <div className="mt-6 flex h-32 items-end gap-2 sm:h-36 sm:gap-3">
                  {[42, 58, 50, 72, 64, 90].map((height, index) => (
                    <div key={index} className="flex flex-1 items-end">
                      <div
                        className={`w-full rounded-t-md ${index === 5 ? "bg-[#d7b56d]" : "bg-[#263452]"}`}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/7 bg-white/[0.025] p-4 sm:p-5">
                <p className="text-xs font-medium text-slate-300">Yaklaşan görevler</p>
                <div className="mt-5 space-y-4">
                  {[
                    ["Sözleşme inceleme", "Bugün"],
                    ["Müşteri sunumu", "Yarın"],
                    ["Aylık rapor", "5 Ocak"],
                  ].map(([task, date]) => (
                    <div key={task} className="flex items-center justify-between gap-3 border-b border-white/6 pb-3 last:border-0">
                      <div>
                        <p className="text-[0.65rem] text-slate-300">{task}</p>
                        <p className="mt-1 text-[0.58rem] text-slate-600">{date}</p>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-[#d7b56d]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
