import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { Inter } from "next/font/google";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.spaelfath.com"),
  title: {
    default: "SPA ELFATH | الفتح شركة ذات أسهم",
    template: "%s | SPA ELFATH",
  },
  description:
    "الفتح شركة ذات أسهم جزائرية تأسست عام 1984 وتنشط في مختلف القطاعات الصناعية والإنشائية: الإسفنج، المراتب، الصوف الصناعي، رسكلة البلاستيك، والأشغال العمومية.",
  keywords: [
    "SPA ELFATH",
    "شركة الفتح",
    "الفتح شركة ذات أسهم",
    "صناعة الإسفنج بالجزائر",
    "مراتب الفتح",
    "الألياف الصناعية",
    "رسكلة البلاستيك",
    "الأشغال العمومية والري",
    "مجموعة الفتح الصناعية",
  ],
  authors: [{ name: "SPA ELFATH" }],
  creator: "SPA ELFATH",
  publisher: "SPA ELFATH",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    url: "https://www.spaelfath.com",
    siteName: "SPA ELFATH",
    title: "SPA ELFATH | الفتح شركة ذات أسهم",
    description:
      "الفتح شركة ذات أسهم جزائرية تأسست عام 1984 وتنشط في مختلف القطاعات الصناعية والإنشائية: الإسفنج، المراتب، الصوف الصناعي، رسكلة البلاستيك، والأشغال العمومية.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SPA ELFATH | الفتح شركة ذات أسهم",
    description:
      "الفتح شركة ذات أسهم جزائرية تأسست عام 1984 وتنشط في مختلف القطاعات الصناعية والإنشائية: الإسفنج، المراتب، الصوف الصناعي، رسكلة البلاستيك، والأشغال العمومية.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SPA ELFATH",
  alternateName: ["شركة الفتح", "الفتح شركة ذات أسهم", "SPA El Fath"],
  url: "https://www.spaelfath.com",
  logo: "https://www.spaelfath.com/logo-ar.svg",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`h-full font-sans ${inter.variable}`} suppressHydrationWarning>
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
        <div className="flex min-h-screen flex-col bg-black text-white">
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
