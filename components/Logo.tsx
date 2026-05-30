import Image from "next/image";

type Variant = "light" | "dark";

export function Logo({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: Variant;
}) {
  const bgClass =
    variant === "light"
      ? "rounded-xl ring-1 ring-navy-100 shadow-sm"
      : "rounded-xl";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative h-12 w-12 overflow-hidden ${bgClass}`}>
        <Image
          src="/ccr-logo.jpg"
          alt="CCR Serviços Gerais e Reformas"
          fill
          sizes="48px"
          priority
          className="object-cover"
        />
      </div>
      <div className="hidden flex-col leading-tight sm:flex">
        <span
          className={`font-display text-base font-bold ${
            variant === "light" ? "text-navy-900" : "text-white"
          }`}
        >
          CCR Serviços
        </span>
        <span
          className={`text-[11px] uppercase tracking-wider ${
            variant === "light" ? "text-navy-500" : "text-navy-400"
          }`}
        >
          Gerais e Reformas
        </span>
      </div>
    </div>
  );
}
