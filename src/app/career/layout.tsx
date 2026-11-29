import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "فرص العمل",
  description:
    "انضم إلى فريق عمل مجمع الفتح. استكشف فرص التوظيف والمسار المهني في بيئة صناعية رائدة.",
  alternates: {
    canonical: "/career",
  },
  openGraph: {
    title: "فرص العمل | SPA ELFATH",
    description:
      "انضم إلى فريق عمل مجمع الفتح. استكشف فرص التوظيف والمسار المهني في بيئة صناعية رائدة.",
    url: "https://www.spaelfath.com/career",
  },
};

export default function CareerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
