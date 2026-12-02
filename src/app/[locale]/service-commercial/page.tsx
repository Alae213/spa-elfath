import { redirect } from "next/navigation";
import { isValidLocale } from "@/i18n/config";

export default async function ServiceCommercialRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  redirect(`/${locale}/contact`);
}
