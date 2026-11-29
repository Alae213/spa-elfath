import type { Metadata } from "next";
import FadedHero from "@/components/ui/FadedHero";
import CommercialUnitsSection from "@/components/service-commercial/CommercialUnitsSection";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description:
    "جميع أرقام المصالح التجارية والوحدات الصناعية لشركة الفتح في بريكة، الأربعاء، وهران، بئر خادم والأشغال العمومية.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "اتصل بنا | SPA ELFATH",
    description:
      "جميع أرقام المصالح التجارية والوحدات الصناعية لشركة الفتح في بريكة، الأربعاء، وهران، بئر خادم والأشغال العمومية.",
    url: "https://www.spaelfath.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <FadedHero
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "اتصل بنا" },
        ]}
      />
      <CommercialUnitsSection />
    </div>
  );
}
