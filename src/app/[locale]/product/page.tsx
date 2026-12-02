"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import PillFilter from "@/components/ui/PillFilter";
import ProductCard from "@/components/product/ProductCard";
import FadedHero from "@/components/ui/FadedHero";
import { getLocalizedProducts } from "@/data/products";
import { getLocalizedFamilyChips, type FilterValue } from "@/data/service_comercial";
import { useLocale } from "@/i18n/LocaleContext";

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
  },
  visible: (idx: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
      delay: (idx % 3) * 0.08,
    },
  }),
};

const VALID_FILTERS = new Set<FilterValue>([
  "all",
  "final",
  "semi-fini",
  "foam",
  "ouate",
]);

function ProductCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dict, lp } = useLocale();
  const t = dict.pages.product;

  const rawFamily = searchParams.get("family") as FilterValue | null;
  const activeFilter: FilterValue =
    rawFamily && VALID_FILTERS.has(rawFamily) ? rawFamily : "all";

  const handleFilterChange = (value: FilterValue) => {
    const nextUrl = value === "all" ? lp("/product") : lp(`/product?family=${value}`);
    router.replace(nextUrl, { scroll: false });
  };

  const localizedProducts = getLocalizedProducts(locale);
  const filteredProducts = localizedProducts.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "semi-fini") return product.stage === "semi-fini";
    return product.family === activeFilter;
  });

  const heroVideoSources =
    activeFilter === "semi-fini"
      ? ["/hero/foam.mp4", "/hero/SyntheticWool.mp4"]
      : activeFilter === "foam"
        ? ["/hero/foam.mp4"]
        : activeFilter === "ouate"
          ? ["/hero/SyntheticWool.mp4"]
          : ["/about/bedding.mp4", "/hero/linens.mp4"];

  return (
    <div className="flex w-full flex-1 flex-col overflow-x-hidden">
      <FadedHero videoSources={heroVideoSources} />

      <section className="relative z-10 mx-auto -mt-[250px] flex w-full max-w-6xl flex-col gap-8 overflow-visible px-5 py-8 md:px-8 md:py-12">
        <div className="flex flex-col items-start gap-3">
          <h1 className="font-display text-hero font-bold text-white">{t.title}</h1>
          <p className="text-base font-medium text-white/80 md:text-xl">{t.subtitle}</p>
        </div>

        <PillFilter
          options={getLocalizedFamilyChips(locale)}
          activeValue={activeFilter}
          onChange={handleFilterChange}
          ariaLabel={t.filterAria}
        />

        <div key={activeFilter} className="-mx-3 flex flex-wrap">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={`${activeFilter}-${product.slug}`}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="w-full p-3 md:w-1/2 lg:w-1/3"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProductCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-16 md:px-8">
          <div className="h-[45vh] w-full rounded-3xl bg-neutral-900 md:h-[65vh]" />
        </div>
      }
    >
      <ProductCatalogContent />
    </Suspense>
  );
}
