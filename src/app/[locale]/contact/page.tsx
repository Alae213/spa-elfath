import type { Metadata } from "next";
import FadedHero from "@/components/ui/FadedHero";
import CommercialUnitsSection from "@/components/service-commercial/CommercialUnitsSection";
import { BASE_URL, buildAlternates, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);
  const { title, description } = dict.seo.pages.contact;

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    openGraph: {
      title: `${title} | ${dict.seo.siteName}`,
      description,
      url: `${BASE_URL}/${locale}/contact`,
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);

  return (
    <div className="flex w-full flex-1 flex-col">
      <FadedHero
        videoSrc="/hero/contact-hero.mp4"
        breadcrumbs={[
          { label: dict.nav.breadcrumbHome, href: `/${locale}` },
          { label: dict.pages.contact.breadcrumb },
        ]}
      />
      <CommercialUnitsSection />
    </div>
  );
}
