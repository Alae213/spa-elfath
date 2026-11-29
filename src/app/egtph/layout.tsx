import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الأشغال العمومية والبناء (EGTPH)",
  description:
    "فرع الفتح للأشغال العمومية والري والبناء (EGTPH) — تنفيذ مشاريع الطرق والسكك الحديدية، البناء الصناعي والعمراني، وكراء العتاد الثقيل في الجزائر.",
  alternates: {
    canonical: "/egtph",
  },
  openGraph: {
    title: "الأشغال العمومية والبناء (EGTPH) | SPA ELFATH",
    description:
      "فرع الفتح للأشغال العمومية والري والبناء (EGTPH) — مشاريع كبرى وخدمة كراء العتاد الثقيل عبر الوطن.",
    url: "https://www.spaelfath.com/egtph",
  },
};

export default function EgtphLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
