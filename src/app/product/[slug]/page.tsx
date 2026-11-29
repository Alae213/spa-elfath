import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  CheckmarkBadge01Icon,
  DeliveryTruck01Icon,
  Factory01Icon,
  Package01Icon,
  PackageIcon,
  Settings02Icon,
  ShieldCheckIcon,
  TruckDeliveryIcon,
  Wrench01Icon,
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
  getProductBySlug,
  getSimilarProducts,
} from "@/data/products";
import {
  BADGE_DEFINITIONS,
  SITE,
  getProductImages,
  type BadgeId,
} from "@/data/service_comercial";
import Image from "next/image";
import pfpLogo from "@/../pfp.png";

interface PageProps {
  params: Promise<{ slug: string }>;
}



export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "المنتج غير موجود" };
  }

  const title = product.titleAr;
  const description = product.description.commercial.slice(0, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `/product/${slug}`,
    },
    openGraph: {
      title: `${title} | SPA ELFATH`,
      description,
      url: `https://www.spaelfath.com/product/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | SPA ELFATH`,
      description,
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const similarProducts = getSimilarProducts(product, 3);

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

  // Format concise short description: product name, usage, and key advantage for final products
  const firstUsage = product.description.usage.split("،")[0]?.trim() || product.description.usage.slice(0, 60);
  const shortDescription =
    product.stage === "fini"
      ? `${product.titleAr} مخصصة للاستخدام في ${firstUsage}، تتميز بالجودة العالية وتوفير أقصى درجات الراحة والمتانة.`
      : `${product.titleAr} موجهة للاستخدام في ${firstUsage} ومصنعة وفق أعلى المعايير الصناعية.`;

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

      {/* Breadcrumb Navigation with top spacing for fixed navbar */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-28 md:px-8 md:pt-32">
        <Breadcrumb
          items={[
            { label: "الرئيسية", href: "/" },
            { label: "المنتجات", href: "/product" },
            { label: product.titleAr },
          ]}
        />
      </div>

      {/* Product Main Section */}
      <section className="mx-auto w-full max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <div
          dir="ltr"
          className="flex flex-col gap-8 lg:flex-row lg:items-start"
        >
          {/* Physical Left Column: Gallery + Key Info */}
          <div dir="rtl" className="flex w-full flex-col gap-6 lg:w-1/2">
            <ProductGallery slug={product.slug} title={product.titleAr} />

            {/* Alibaba-style Key Info Card */}
            <div className="flex flex-col gap-5 rounded-3xl bg-neutral-900/80 p-3">
              <div
                dir="ltr"
                className="flex flex-row items-center gap-4 px-2"
              >
                {/* Logo pfp */}
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-neutral-800">
                  <Image
                    src={pfpLogo}
                    alt="SPA ELFATH Logo"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Company title on top, flag & info below */}
                <div className="flex flex-1 flex-col items-start gap-1 text-left">
                  <h2 className="font-display text-base font-bold text-white md:text-lg">
                    SPA ELFATH | الفتح شركة ذات أسهم
                  </h2>

                  <div className="flex flex-row items-center gap-2">
                    <span className="flex items-center overflow-hidden rounded shadow-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 900 600"
                        className="h-3.5 w-5 shrink-0"
                        aria-label="علم الجزائر"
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
                    <span className="text-xs font-bold text-white/90">Algeria</span>
                    
                  </div>
                </div>
              </div>

              <div className=" flex flex-row gap-2">
                <div className="w-full  ">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={Package01Icon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      الجملة فقط
                    </span>
                  </div>
                </div>
                <div className="w-full ">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={DeliveryTruck01Icon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      توصيل مجاني
                    </span>
                  </div>
                </div>
                
                <div className="w-full  ">
                  <div className="flex h-full flex-row items-center justify-center gap-2 rounded-2xl bg-neutral-800/80 p-3 text-center">
                    <HugeiconsIcon
                      icon={ShieldCheckIcon}
                      size={28}
                      strokeWidth={1.8}
                      className="text-white"
                    />
                    <span className="text-xs font-medium text-white/70">
                      ضمان الجودة
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Right Column: Title, Short Description, Variants & Full-width CTA */}
          <div dir="rtl" className="flex w-full flex-col gap-6 lg:w-1/2">
            {/* Title, Badge & Short Description */}
            <div className="flex flex-col items-start gap-3">
              {/* Badge above the title */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white">
                <HugeiconsIcon icon={Award01Icon} size={15} strokeWidth={2} />
                <BidiText text="صناعة محلية و جودة عالمية" />
              </span>

              {/* Title */}
              <h1 className="font-display text-2xl font-bold leading-snug text-white md:text-4xl">
                <BidiText text={product.titleAr} />
              </h1>

              {/* Short formatted description below the title */}
              <p className="text-base leading-relaxed text-white/75 md:text-lg">
                <BidiText text={shortDescription} />
              </p>
            </div>

            {/* الخيارات (Variants) */}
            <div className="flex flex-col gap-3 pt-1">
              <h2 className="font-display text-lg font-bold text-white md:text-xl">
                الخيارات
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

            {/* CTA button: full width below "الخيارات" */}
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

      {/* 3. Description Section (Simple plain text inline component) */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-col rounded-3xl bg-neutral-900 p-6 md:p-8">
          <Description
            commercial={product.description.commercial}
            technical={product.description.technical}
            usage={product.description.usage}
          />
        </div>
      </section>

      {/* 4. FAQ Section (Simple plain text inline component) */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-6 md:px-8 md:py-8">
        <div className="flex flex-col rounded-3xl bg-neutral-900 p-6 md:p-8">
          <ProductFAQ items={product.faq} />
        </div>
      </section>

      {/* 5. Similar Products */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
        <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
          منتجات مشابهة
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
