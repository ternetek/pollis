import Image from "next/image";
import Link from "next/link";

export function MenuHero() {
  return (
    <section className="relative overflow-hidden rounded-[var(--border-radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-primary)] p-4 shadow-[0_12px_40px_rgba(244,138,26,0.12)] sm:rounded-[var(--border-radius-2xl)] sm:p-6 md:p-7">
      <div
        aria-hidden
        className="dotted-bg pointer-events-none absolute inset-0 opacity-[0.35]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[color:var(--pollis-yellow)] opacity-35 blur-3xl sm:-right-24 sm:-top-24 sm:h-72 sm:w-72"
      />

      <div className="relative grid items-center gap-5 sm:grid-cols-[1.35fr_1fr] sm:gap-8 md:gap-10">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-text-secondary)] sm:text-xs sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--pollis-orange)]" />
            Menú oficial · MZO 26
          </span>

          <div className="mx-auto mt-4 max-h-[140px] max-w-[280px] sm:mx-0 sm:mt-5 sm:max-h-none sm:max-w-[380px] md:max-w-[440px]">
            <Image
              src="/images/menu/products/logos/Los pollis_logotipo.png"
              alt="Los Pollis — Snacks, elotes y más"
              width={1024}
              height={1024}
              priority
              className="h-auto w-full max-h-[inherit] object-contain object-left"
            />
          </div>

          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[color:var(--color-text-secondary)] sm:mt-4 sm:text-[15px] md:text-base">
            Elotes recién preparados, preparados saladitos, paletas, chamoyadas
            y bebidas. Hecho con amor en tu colonia.
          </p>

          <div className="mt-5 flex w-full max-w-md flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href="#menu"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[color:var(--color-text-primary)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-bg-primary)] transition hover:opacity-90 active:scale-[0.98] sm:flex-none sm:min-h-0 sm:justify-start"
            >
              Ver el menú
              <span aria-hidden className="ml-1">
                ↓
              </span>
            </a>
            <Link
              href="/juego"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[color:var(--color-border-strong)] bg-transparent px-5 py-2.5 text-sm font-medium text-[color:var(--color-text-primary)] transition hover:bg-[color:var(--color-bg-secondary)] active:scale-[0.98] sm:flex-none sm:min-h-0 sm:justify-start"
            >
              Jugar al pollito
              <span aria-hidden className="ml-1">
                ↗
              </span>
            </Link>
          </div>
        </div>

        <div className="relative reveal">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[var(--border-radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-accent-bg)] shadow-[0_14px_44px_rgba(133,79,11,0.14)] sm:mx-0 sm:max-w-none sm:aspect-[3/4]">
            <Image
              src="/images/menu/products/web/los-pollis-2026-5-1.webp"
              alt="Rusa de fresas servida frente al letrero de Los Pollis"
              fill
              sizes="(max-width: 640px) 280px, 40vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="absolute -bottom-5 -left-4 hidden w-24 rotate-[-12deg] sm:block md:w-28 float-mascot">
            <Image
              src="/sprites/pollito1.png"
              alt=""
              width={240}
              height={160}
              className="h-auto w-full object-contain drop-shadow-[0_8px_18px_rgba(244,138,26,0.35)]"
            />
          </div>

          <div className="absolute -right-2 -top-3 rounded-xl border border-[color:var(--color-text-primary)] bg-[color:var(--pollis-yellow)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--menu-price-ink)] shadow-[0_6px_14px_rgba(244,138,26,0.28)] sm:text-[11px] sm:tracking-[0.18em]">
            Recién hecho
          </div>
        </div>
      </div>
    </section>
  );
}
