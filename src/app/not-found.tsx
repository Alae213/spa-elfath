import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <body className="flex min-h-full flex-col items-center justify-center bg-black px-5 text-center text-white font-main antialiased">
        <div className="flex flex-col items-center gap-4">
          <h1 className="font-display text-4xl font-bold">404</h1>
          <p className="text-base text-white/70">الصفحة غير موجودة</p>
          <Link
            href="/ar"
            className="btn-pill bg-white px-6 py-2.5 text-sm font-bold text-black hover:bg-white/90"
          >
            العودة إلى الرئيسية
          </Link>
        </div>
      </body>
    </html>
  );
}
