"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import PillFilter from "@/components/ui/PillFilter";
import ProductCard from "@/components/product/ProductCard";
import { PRODUCTS } from "@/data/products";
import { FAMILY_CHIPS, type FilterValue } from "@/data/service_comercial";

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
  const rawFamily = searchParams.get("family") as FilterValue | null;
  const activeFilter: FilterValue =
    rawFamily && VALID_FILTERS.has(rawFamily) ? rawFamily : "all";

  const handleFilterChange = (value: FilterValue) => {
    const nextUrl = value === "all" ? "/product" : `/product?family=${value}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "semi-fini") return product.stage === "semi-fini";
    return product.family === activeFilter;
  });

  return (
    <div className="flex w-full flex-1 flex-col">
      {/* Edge-to-edge Faded Hero */}
      <section className="relative flex h-64 w-full flex-col items-center justify-center overflow-hidden bg-black pt-20 md:h-80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.15) 40%, rgba(0, 0, 0, 0.85) 82%, #000000 100%)",
          }}
        />
        <div className="relative z-10 flex max-w-4xl flex-col items-center justify-center gap-3 px-4 text-center">
          <h1 className="font-display text-hero font-bold text-white">
            اكتشف منتجاتنا
          </h1>
          <p className="text-base font-medium text-white/80 md:text-xl">
            صُنع في الجـــزائر
          </p>
        </div>
      </section>

      {/* Filter Chips */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-8 md:px-8 md:py-12">
        <PillFilter
          options={FAMILY_CHIPS}
          activeValue={activeFilter}
          onChange={handleFilterChange}
          ariaLabel="تصفية المنتجات حسب الفئة"
        />

        {/* Pure Flexbox Product Grid (3 cols desktop, 2 tablet, 1 mobile) */}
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
          <div className="h-64 w-full rounded-3xl bg-neutral-900 md:h-80" />
        </div>
      }
    >
      <ProductCatalogContent />
    </Suspense>
  );
}
