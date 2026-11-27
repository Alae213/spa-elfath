import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  CheckmarkBadge01Icon,
  Factory01Icon,
  PackageIcon,
  Settings02Icon,
  TruckDeliveryIcon,
} from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import Description from "@/components/product/Description";
import FadedHero from "@/components/ui/FadedHero";
import FloatingContactCard from "@/components/product/FloatingContactCard";
import ProductCard from "@/components/product/ProductCard";
import ProductFAQ from "@/components/product/ProductFAQ";
import ProductGallery from "@/components/product/ProductGallery";
import {
  PRODUCTS,
  getProductBySlug,
  getSimilarProducts,
} from "@/data/products";
import {
  BADGE_DEFINITIONS,
  DEFAULT_PACKAGING,
  SITE,
  getProductImages,
  type BadgeId,
} from "@/data/service_comercial";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const BADGE_ICONS: Record<BadgeId, typeof Factory01Icon> = {
  local: Factory01Icon,
  freeShipping: TruckDeliveryIcon,
  guarantee: CheckmarkBadge01Icon,
  highQuality: Award01Icon,
  oem: Settings02Icon,
  whiteLabel: PackageIcon,
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: `المنتج غير موجود | ${SITE.companyName}` };
  }

  return {
    title: `${product.titleAr} | ${SITE.companyName}`,
    description: product.description.commercial.slice(0, 155),
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const similarProducts = getSimilarProducts(product, 4);
  const packagingRows = [...product.packaging, ...DEFAULT_PACKAGING];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.titleAr,
    alternateName: product.nameFr,
    description: product.description.commercial,
    image: getProductImages(product.slug),
    brand: {
      "@type": "Brand",
      name: SITE.companyName,
    },
    manufacturer: {
      "@type": "Organization",
      name: SITE.companyName,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="flex w-full flex-1 flex-col pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Hero Video */}
      <FadedHero
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "المنتجات", href: "/product" },
          { label: product.titleAr },
        ]}
      />

      {/* 2. Product Section: explicit physical placement (Left = Gallery+KeyInfo, Right = Details) */}
      <section className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-12">
        <div
          dir="ltr"
          className="flex flex-col gap-8 lg:flex-row lg:items-start"
        >
          {/* Physical Left Column: Gallery + Key Info */}
          <div dir="rtl" className="flex w-full flex-col gap-6 lg:w-5/12">
            <ProductGallery slug={product.slug} title={product.titleAr} />

            {/* Alibaba-style Key Info Card */}
            <div className="flex flex-col gap-5 rounded-3xl bg-neutral-900 p-6">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-lg font-bold text-white">
                  <BidiText text={SITE.companyName} />
                </h2>
                <p className="text-sm text-white/70">
                  {SITE.country} • <BidiText text={SITE.industry} />
                </p>
              </div>

              {/* Trust Numbers Row (4 cells, Pure Flexbox) */}
              <div className="-mx-1.5 flex flex-wrap">
                <div className="w-1/2 p-1.5">
                  <div className="flex h-full flex-col gap-1 rounded-2xl bg-neutral-800/80 p-3">
                    <span className="text-base font-bold text-white">
                      <BidiText text={product.trust.moq} />
                    </span>
                    <span className="text-xs text-white/60">
                      <BidiText text="الحد الأدنى للطلب (Min. order)" />
                    </span>
                  </div>
                </div>
                <div className="w-1/2 p-1.5">
                  <div className="flex h-full flex-col gap-1 rounded-2xl bg-neutral-800/80 p-3">
                    <span className="text-base font-bold text-white">
                      <BidiText text={product.trust.responseTime} />
                    </span>
                    <span className="text-xs text-white/60">
                      <BidiText text="زمن الاستجابة (Response time)" />
                    </span>
                  </div>
                </div>
                <div className="w-1/2 p-1.5">
                  <div className="flex h-full flex-col gap-1 rounded-2xl bg-neutral-800/80 p-3">
                    <span className="text-base font-bold text-white">
                      <BidiText text={product.trust.leadTime} />
                    </span>
                    <span className="text-xs text-white/60">
                      <BidiText text="مدة التصنيع (Lead time)" />
                    </span>
                  </div>
                </div>
                <div className="w-1/2 p-1.5">
                  <div className="flex h-full flex-col gap-1 rounded-2xl bg-neutral-800/80 p-3">
                    <span dir="ltr" className="text-right text-base font-bold text-white">
                      {SITE.yearsInBusiness}
                    </span>
                    <span className="text-xs text-white/60">
                      <BidiText text="سنوات الخبرة (Years in business)" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {product.badges.map((badgeId) => {
                  const badge = BADGE_DEFINITIONS[badgeId];
                  const Icon = BADGE_ICONS[badgeId];
                  return (
                    <span
                      key={badgeId}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-medium text-white"
                    >
                      <HugeiconsIcon icon={Icon} size={14} strokeWidth={2} />
                      <BidiText text={badge.label} />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Physical Right Column: Title, Description, Variants, Attributes, Packaging */}
          <div dir="rtl" className="flex w-full flex-col gap-6 lg:w-7/12">
            {/* Title + Static OEM Badge */}
            <div className="flex flex-col items-start gap-3">
              <h1 className="font-display text-2xl font-bold leading-snug text-white md:text-4xl">
                <BidiText text={product.titleAr} />
              </h1>
              {product.customAvailable && (
                <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black">
                  متوفر حسب الطلب
                </span>
              )}
            </div>

            {/* Description (2-line collapsed with fade gradient) */}
            <Description
              commercial={product.description.commercial}
              technical={product.description.technical}
              usage={product.description.usage}
            />

            {/* Variants (Pure Flexbox rows, informational only) */}
            <div className="flex flex-col gap-3 rounded-3xl bg-neutral-900 p-6">
              <h2 className="font-display text-lg font-bold text-white md:text-xl">
                المتغيرات والخيارات
              </h2>
              <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center gap-4 rounded-2xl bg-neutral-800 px-4 py-2.5 text-xs font-bold text-white/70">
                  <span className="w-1/3 shrink-0">المتغير</span>
                  <span className="flex-1">الخيارات</span>
                </div>
                {product.variants.map((variant) => (
                  <div
                    key={variant.label}
                    className="flex flex-row items-start gap-4 rounded-2xl bg-neutral-800/50 px-4 py-3"
                  >
                    <span className="w-1/3 shrink-0 text-sm font-medium text-white/80">
                      <BidiText text={variant.label} />
                    </span>
                    <div className="flex flex-1 flex-wrap gap-1.5">
                      {variant.options.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-white"
                        >
                          <BidiText text={opt} />
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Attributes (Pure Flexbox 2-col rows) */}
            <div className="flex flex-col gap-3 rounded-3xl bg-neutral-900 p-6">
              <h2 className="font-display text-lg font-bold text-white md:text-xl">
                المواصفات الأساسية
              </h2>
              <div className="flex flex-col gap-2">
                {product.attributes.map((attr) => (
                  <div
                    key={attr.label}
                    className="flex flex-row items-center gap-4 rounded-2xl bg-neutral-800/50 px-4 py-3"
                  >
                    <span className="w-1/3 shrink-0 text-sm font-medium text-white/65">
                      <BidiText text={attr.label} />
                    </span>
                    <span className="flex-1 text-sm font-bold text-white">
                      <BidiText text={attr.value} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Packaging and Delivery (Pure Flexbox 2-col rows) */}
            <div className="flex flex-col gap-3 rounded-3xl bg-neutral-900 p-6">
              <h2 className="font-display text-lg font-bold text-white md:text-xl">
                التغليف والتسليم
              </h2>
              <div className="flex flex-col gap-2">
                {packagingRows.map((row) => (
                  <div
                    key={`${row.label}-${row.value}`}
                    className="flex flex-row items-center gap-4 rounded-2xl bg-neutral-800/50 px-4 py-3"
                  >
                    <span className="w-1/3 shrink-0 text-sm font-medium text-white/65">
                      <BidiText text={row.label} />
                    </span>
                    <span className="flex-1 text-sm font-bold text-white">
                      <BidiText text={row.value} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ */}
      <ProductFAQ items={product.faq} />

      {/* 4. Similar Products */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
        <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
          منتجات مشابهة
        </h2>
        <div className="-mx-3 flex flex-wrap">
          {similarProducts.map((item) => (
            <div key={item.slug} className="w-full p-3 sm:w-1/2 lg:w-1/4">
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      </section>

      {/* Context-aware Floating Contact Card */}
      <FloatingContactCard
        groupIds={[product.contactGroup]}
        productTitle={product.titleAr}
      />
    </div>
  );
}
