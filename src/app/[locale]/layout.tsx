import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_SC } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import {
  BASE_URL,
  LOCALES,
  LOCALE_META,
  buildAlternates,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { MotionProvider } from "@/components/ui/MotionProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-cn",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: dict.seo.defaultTitle,
      template: dict.seo.titleTemplate,
    },
    description: dict.seo.defaultDescription,
    keywords: dict.seo.keywords,
    authors: [{ name: "SPA ELFATH" }],
    creator: "SPA ELFATH",
    publisher: "SPA ELFATH",
    icons: {
      icon: "/icon.png",
      apple: "/icon.png",
    },
    alternates: buildAlternates(locale, ""),
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url: `${BASE_URL}/${locale}`,
      siteName: dict.seo.siteName,
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!isValidLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale;
  const meta = LOCALE_META[locale];
  const dict = getDictionary(locale);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SPA ELFATH",
    alternateName: ["شركة الفتح", "الفتح شركة ذات أسهم", "SPA El Fath"],
    url: `${BASE_URL}/${locale}`,
    logo: `${BASE_URL}${meta.logoSrc}`,
    foundingDate: "1984",
    address: {
      "@type": "PostalAddress",
      addressCountry: "DZ",
    },
    sameAs: [
      "https://web.facebook.com/spaelfath/",
      "https://www.linkedin.com/company/spa-el-fath-unit%C3%A9-larbaa",
      "https://www.instagram.com/spa.elfath/",
      "https://www.youtube.com/@Spaelfath",
      "https://www.tiktok.com/@spa_elfath",
    ],
  };

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      className={`h-full font-sans ${inter.variable} ${notoSansSc.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        className="min-h-full bg-black text-white font-main antialiased"
        suppressHydrationWarning
      >
        <LocaleProvider locale={locale} dict={dict}>
          <MotionProvider>
            <div className="flex min-h-screen flex-col bg-black text-white">
              <Navbar />
              <main className="flex flex-1 flex-col">{children}</main>
              <Footer />
            </div>
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
