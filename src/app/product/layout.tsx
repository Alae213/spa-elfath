import type { Metadata } from "next";
import { SITE } from "@/data/service_comercial";

export const metadata: Metadata = {
  title: `اكتشف منتجاتنا | ${SITE.companyName}`,
  description:
    "كتالوج منتجات شركة الفتح: المراتب، الألحفة، الوسائد، كتل الإسفنج، إسفنج الراحة، الجيوتكستيل، الأوات والألياف.",
};

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
