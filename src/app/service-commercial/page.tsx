import type { Metadata } from "next";
import FadedHero from "@/components/ui/FadedHero";
import CommercialUnitsSection from "@/components/service-commercial/CommercialUnitsSection";
import { SITE } from "@/data/service_comercial";

export const metadata: Metadata = {
  title: `المصلحة التجارية | ${SITE.companyName}`,
  description:
    "جميع أرقام المصالح التجارية والوحدات الصناعية لشركة الفتح في بريكة، الأربعاء، وهران، بئر خادم والأشغال العمومية.",
};

export default function ServiceCommercialPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <FadedHero
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "المصلحة التجارية" },
        ]}
      />
      <CommercialUnitsSection />
    </div>
  );
}
