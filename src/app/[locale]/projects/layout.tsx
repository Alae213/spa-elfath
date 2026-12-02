import type { Metadata } from "next";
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
  const { title, description } = dict.seo.pages.projects;

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/projects"),
    openGraph: {
      title: `${title} | ${dict.seo.siteName}`,
      description,
      url: `${BASE_URL}/${locale}/projects`,
    },
  };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
