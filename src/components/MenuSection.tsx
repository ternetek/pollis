import type { CategoryMeta, MenuItem } from "@/lib/menu";
import { MenuItemCard } from "@/components/MenuItemCard";

type Props = {
  meta: CategoryMeta;
  items: MenuItem[];
};

export function MenuSection({ meta, items }: Props) {
  return (
    <section id={meta.id} className="scroll-mt-6">
      <header className="mb-3 border-l-[4px] border-[color:var(--pollis-orange)] pl-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-text-hint)] sm:text-xs sm:tracking-[0.18em]">
          {meta.tagline}
        </p>
        <h2 className="font-display text-[22px] font-medium leading-tight text-[color:var(--color-text-primary)] sm:text-[26px]">
          {meta.title}
        </h2>
      </header>

      <div className="overflow-hidden rounded-[var(--border-radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-primary)] shadow-[0_1px_2px_rgba(45,37,15,0.04)]">
        <div className="divide-y divide-[color:var(--color-border)]">
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
