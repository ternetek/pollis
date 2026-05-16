import Image from "next/image";
import type { MenuItem } from "@/lib/menu";

type Props = {
  item: MenuItem;
};

function MenuPrice({ price }: { price: number }) {
  return (
    <span className="menu-price" aria-label={`${price} pesos`}>
      <span className="menu-price-currency">$</span>
      {price}
    </span>
  );
}

export function MenuItemCard({ item }: Props) {
  return (
    <article className="menu-row flex gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-3.5">
      <div className="relative size-[68px] shrink-0 overflow-hidden rounded-[var(--border-radius-md)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] sm:size-[72px]">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="72px"
            className="object-cover"
          />
        ) : (
          <Image
            src="/sprites/pollito2.png"
            alt=""
            width={120}
            height={80}
            className="absolute inset-0 m-auto size-[52px] object-contain opacity-95 sm:size-14"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 pr-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h3 className="text-[15px] font-medium leading-snug text-[color:var(--color-text-primary)] sm:text-base">
            {item.name}
          </h3>
          {item.badge ? (
            <span className="rounded-full border border-[color:var(--pollis-orange)] bg-[color:var(--color-accent-bg)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[color:var(--color-accent-text)]">
              {item.badge}
            </span>
          ) : null}
        </div>
        {item.description ? (
          <p className="text-[13px] leading-snug text-[color:var(--color-text-secondary)] sm:text-sm">
            {item.description}
          </p>
        ) : null}
        {item.extras && item.extras.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5 pt-0.5">
            {item.extras.map((extra) => (
              <li
                key={extra.label}
                className="inline-flex items-center gap-1 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-2 py-0.5 text-[11px] text-[color:var(--color-text-secondary)] sm:text-xs"
              >
                <span>+ {extra.label}</span>
                <span className="font-medium tabular-nums text-[color:var(--color-text-primary)]">
                  ${extra.price}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="flex shrink-0 flex-col justify-center self-stretch">
        <MenuPrice price={item.price} />
      </div>
    </article>
  );
}
