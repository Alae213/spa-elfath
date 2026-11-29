import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرف على شركة الفتح (SPA El Fath) — مجموعة صناعية وإنشائية جزائرية تأسست عام 1984 وحضورها يمتد عبر كل ولايات الوطن وأكثر من ثلاثين دولة.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "من نحن | SPA ELFATH",
    description:
      "تعرف على شركة الفتح (SPA El Fath) — مجموعة صناعية وإنشائية جزائرية تأسست عام 1984.",
    url: "https://www.spaelfath.com/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
