import { MenuHero } from "@/components/MenuHero";
import { MenuSection } from "@/components/MenuSection";
import { SocialLinks } from "@/components/SocialLinks";
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  getItemsByCategory,
} from "@/lib/menu";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-10 md:py-12">
      <main className="flex flex-col gap-8 sm:gap-10 md:gap-12">
        <MenuHero />

        <div
          id="menu"
          className="mx-auto flex w-full max-w-xl flex-col gap-9 sm:gap-10 md:max-w-[34rem]"
        >
          {CATEGORY_ORDER.map((category) => (
            <MenuSection
              key={category}
              meta={CATEGORY_META[category]}
              items={getItemsByCategory(category)}
            />
          ))}
        </div>

        <div className="mx-auto w-full max-w-xl md:max-w-[34rem]">
          <SocialLinks />
        </div>
      </main>
    </div>
  );
}
