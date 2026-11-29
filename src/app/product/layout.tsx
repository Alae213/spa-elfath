import type { Metadata } from "next";
import { SITE } from "@/data/service_comercial";

export const metadata: Metadata = {
  title: "منتجاتنا",
  description:
    "كتالوج منتجات شركة الفتح: المراتب، الألحفة، الوسائد، كتل الإسفنج، إسفنج الراحة، الجيوتكستيل، الأوات والألياف.",
  alternates: {
    canonical: "/product",
  },
  openGraph: {
    title: "منتجاتنا | SPA ELFATH",
    description:
      "كتالوج منتجات شركة الفتح: المراتب، الألحفة، الوسائد، كتل الإسفنج، إسفنج الراحة، الجيوتكستيل، الأوات والألياف.",
    url: "https://www.spaelfath.com/product",
  },
};

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
