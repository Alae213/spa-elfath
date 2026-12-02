import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  DeliveryTruck01Icon,
  Package01Icon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductCard from "@/components/product/ProductCard";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInquiryButton from "@/components/product/ProductInquiryButton";
import Description from "@/components/product/Description";
import ProductFAQ from "@/components/product/ProductFAQ";
import {
  PRODUCTS,
  getLocalizedProduct,
  getProductBySlug,
  getSimilarProducts,
} from "@/data/products";
import { SITE, getProductImages } from "@/data/service_comercial";
import {
  BASE_URL,
  LOCALES,
  LOCALE_META,
  buildAlternates,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import pfpLogo from "@/../pfp.png";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const params: { locale: Locale; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const product of PRODUCTS) {
      params.push({ locale, slug: product.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);
  const rawProduct = getProductBySlug(slug);

  if (!rawProduct) {
    return { title: dict.pages.product.notFoundTitle };
  }

  const product = getLocalizedProduct(rawProduct, locale);
  const title = product.titleAr;
  const description = product.description.commercial.slice(0, 155);

  return {
    title,
    description,
    alternates: buildAlternates(locale, `/product/${slug}`),
    openGraph: {
      title: `${title} | ${dict.seo.siteName}`,
      description,
      url: `${BASE_URL}/${locale}/product/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${dict.seo.siteName}`,
      description,
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);
  const t = dict.pages.product;
  const dir = LOCALE_META[locale].dir;

  const rawProduct = getProductBySlug(slug);
  if (!rawProduct) {
    notFound();
  }

  const product = getLocalizedProduct(rawProduct, locale);
  const similarProducts = getSimilarProducts(rawProduct, 3).map((p) =>
    getLocalizedProduct(p, locale)
  );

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

  const separator = locale === "cn" ? "、" : locale === "ar" ? "،" : ",";
  const firstUsage =
    product.description.usage.split(separator)[0]?.trim() ||
    product.description.usage.slice(0, 60);

  const shortDescription = (
    product.stage === "fini" ? t.shortDescFinalTemplate : t.shortDescSemiFiniTemplate
  )
    .replace("{title}", product.titleAr)
    .replace("{usage}", firstUsage);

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

      <div className="mx-auto w-full max-w-6xl px-5 pt-28 md:px-8 md:pt-32">
        <Breadcrumb
          items={[
            { label: dict.nav.breadcrumbHome, href: `/${locale}` },
            { label: dict.nav.breadcrumbProducts, href: `/${locale}/product` },
            { label: product.titleAr },
          ]}
        />
      </div>

      <section className="mx-auto w-full max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <div
          dir="ltr"
          className="flex flex-col gap-8 lg:flex-row lg:items-start"
        >
          {/* Physical Left Column: Gallery + Key Info */}
          <div dir={dir} className="flex w-full flex-col gap-6 lg:w-1/2">
            <ProductGallery slug={product.slug} title={product.titleAr} />

            <div className="flex flex-col gap-5 rounded-3xl bg-neutral-900/80 p-3">
              <div dir="ltr" className="flex flex-row items-center gap-4 px-2">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-neutral-800">
                  <Image
                    src={pfpLogo}
                    alt="SPA ELFATH Logo"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col items-start gap-1 text-left">
                  <h2 className="font-display text-base font-bold text-white md:text-lg">
                    {t.companyHeading}
                  </h2>

                  <div className="flex flex-row items-center gap-2">
                    <span className="flex items-center overflow-hidden rounded shadow-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 900 600"
                        className="h-3.5 w-5 shrink-0"
                        aria-label={t.countryName}
                      >
                        <rect width="450" height="600" fill="#006233" />
                        <rect x="450" width="450" height="600" fill="#ffffff" />
                        <circle cx="450" cy="300" r="150" fill="#d21034" />
                        <circle cx="486" cy="300" r="120" fill="#ffffff" />
                        <polygon
                          fill="#d21034"
                          points="450,210 468,264 525,264 478,297 496,351 450,318 404,351 422,297 375,264 432,264"
                        />
                      </svg>
                    </span>
                    <span className="text-xs font-bold text-white/90">
                      {t.countryName}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-row gap-2">
                <div className="w-full">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={Package01Icon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      {t.wholesaleOnly}
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={DeliveryTruck01Icon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      {t.freeShipping}
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={ShieldCheckIcon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      {t.qualityGuarantee}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Right Column */}
          <div dir={dir} className="flex w-full flex-col gap-6 lg:w-1/2">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white">
                <HugeiconsIcon icon={Award01Icon} size={15} strokeWidth={2} />
                <BidiText text={t.localQualityBadge} />
              </span>

              <h1 className="font-display text-2xl font-bold leading-snug text-white md:text-4xl">
                <BidiText text={product.titleAr} />
              </h1>

              <p className="text-base leading-relaxed text-white/75 md:text-lg">
                <BidiText text={shortDescription} />
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <h2 className="font-display text-lg font-bold text-white md:text-xl">
                {t.variantsTitle}
              </h2>
              <div className="flex flex-col gap-3">
                {product.variants.map((variant) => (
                  <div
                    key={variant.label}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <span className="shrink-0 text-sm font-bold text-white/90">
                      <BidiText text={variant.label} />:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {variant.options.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90"
                        >
                          <BidiText text={opt} />
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full pt-2">
              <ProductInquiryButton
                productTitle={product.titleAr}
                productSlug={product.slug}
                groupId={product.contactGroup}
                fullWidth
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-col rounded-3xl bg-neutral-900 p-6 md:p-8">
          <Description
            commercial={product.description.commercial}
            technical={product.description.technical}
            usage={product.description.usage}
          />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-6 md:px-8 md:py-8">
        <div className="flex flex-col rounded-3xl bg-neutral-900 p-6 md:p-8">
          <ProductFAQ items={product.faq} />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
        <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
          {t.similarProductsTitle}
        </h2>
        <div className="-mx-3 flex flex-wrap">
          {similarProducts.map((item) => (
            <div key={item.slug} className="w-full p-3 md:w-1/2 lg:w-1/3">
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
