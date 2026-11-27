import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "الفتح",
  description:
    "الفتح شركة ذات أسهم جزائرية تأسست عام 1984 وتنشط في مختلف القطاعات الصناعية والإنشائية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full" suppressHydrationWarning>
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
