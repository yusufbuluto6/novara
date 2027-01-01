import Link from "next/link";

type LogoProps = {
  onNavigate?: () => void;
};

export function Logo({ onNavigate }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="inline-flex items-center gap-3"
      aria-label="NOVARA ana sayfa"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#d7b56d]/35 bg-[#d7b56d]/10 text-sm font-bold text-[#d7b56d]">
        N
      </span>
      <span className="text-lg font-semibold tracking-[0.22em] text-white">
        NOVARA
      </span>
    </Link>
  );
}
