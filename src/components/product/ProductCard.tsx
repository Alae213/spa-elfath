"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Image01Icon } from "@hugeicons/core-free-icons";
import Button from "@/components/ui/Button";
import BidiText from "@/components/ui/BidiText";
import { getProductImages } from "@/data/service_comercial";
import type { Product } from "@/data/products";
import { useLocale } from "@/i18n/LocaleContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const { dict, lp } = useLocale();
  const thumbnail = getProductImages(product.slug)[0];
  const href = lp(`/product/${product.slug}`);

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-3xl bg-white/7 p-4 transition-colors duration-200 hover:bg-white/12">
      <Link
        href={href}
        className="aspect-4-3 relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-neutral-800"
      >
        {!imgError && thumbnail ? (
          <img
            src={thumbnail}
            alt={product.titleAr}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-white/30">
            <HugeiconsIcon icon={Image01Icon} size={36} strokeWidth={1.5} />
          </div>
        )}
      </Link>

      <Link href={href} className="block">
        <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors hover:text-white/80 md:text-xl">
          <BidiText text={product.titleAr} />
        </h3>
      </Link>

      <Button href={href} variant="secondary" size="md" className="w-fit self-end">
        {dict.pages.product.viewProduct}
      </Button>
    </article>
  );
}
