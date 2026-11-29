"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "قطاعاتنا", href: "/#sectors" },
  { label: "منتجاتنا", href: "/product" },
  { label: "مشاريعنا", href: "/projects" },
  { label: "التوظيف", href: "/career" },
];

const itemVariant: Variants = {
  hidden: {
    opacity: 0,
    y: -14,
    filter: "blur(8px)",
  },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
      delay,
    },
  }),
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const baseDelay = isHome ? 0.6 : 0.08;
  const step = 0.12;

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`h-[68px] w-full z-[1100] flex items-center px-4 pb-4 pt-8 md:px-12 ${
          isHome ? "sticky top-0 bg-black" : "fixed inset-x-0 top-0 bg-transparent"
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="flex w-full flex-row items-center justify-between"
        >
          {/* In RTL (Right side of screen):
              - Mobile: Hamburger Menu + Logo
              - Desktop: Logo only
          */}
          <motion.div
            custom={baseDelay}
            variants={itemVariant}
            initial="hidden"
            animate="visible"
            className="flex flex-row items-center gap-4"
          >
            {/* Mobile Hamburger Button (Strictly hidden on desktop: md:!hidden) */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className={`menu-btn text-white flex md:!hidden ${isOpen ? "is-open" : ""}`}
              aria-label="فتح القائمة"
              aria-expanded={isOpen}
            >
              <span className="line top" />
              <span className="line bottom" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="الفتح - الصفحة الرئيسية"
            >
              <Image
                src="/logo-ar.svg"
                alt="شعار الفتح"
                width={107}
                height={34}
                priority
                className="h-[38px] w-auto"
              />
            </Link>
          </motion.div>

          {/* In RTL (Left side of screen):
              - Desktop: Nav Links + CTAs grouped together
              - Mobile: Primary button "اتصل بنا"
          */}
          <div className="flex flex-row items-center gap-6 lg:gap-8">
            {/* Desktop Navigation Links - Staggered link-by-link */}
            <div className="hidden flex-row items-center gap-6 md:flex lg:gap-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  custom={baseDelay + (idx + 1) * step}
                  variants={itemVariant}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    href={link.href}
                    className="text-md font-medium text-white/70 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Desktop CTAs: Secondary then Main CTA */}
            <div className="hidden flex-row items-center gap-3 md:flex">
              <motion.div
                custom={baseDelay + (NAV_LINKS.length + 1) * step}
                variants={itemVariant}
                initial="hidden"
                animate="visible"
              >
                <Button href="#about" variant="secondary" size="md">
                  نبذة عنا
                </Button>
              </motion.div>
              <motion.div
                custom={baseDelay + (NAV_LINKS.length + 2) * step}
                variants={itemVariant}
                initial="hidden"
                animate="visible"
              >
                <Button href="/contact" variant="primary" size="md">
                  اتصل بنا
                </Button>
              </motion.div>
            </div>

            {/* Mobile Primary Button (visible only on mobile, hidden on md+) */}
            <motion.div
              custom={baseDelay + 0.16}
              variants={itemVariant}
              initial="hidden"
              animate="visible"
              className="flex md:hidden"
            >
              <Button href="/contact" variant="primary" size="md">
                اتصل بنا
              </Button>
            </motion.div>
          </div>
        </nav>
      </header>

      {/* Mobile RTL Right-Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[1050] flex md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Drawer Panel (slides in from right in RTL) */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-72 max-w-[80vw] flex-col justify-between bg-black p-6 pt-24 shadow-2xl"
            >
              <div className="flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="text-lg font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                <Button
                  href="#about"
                  variant="ghost"
                  size="lg"
                  onClick={closeMenu}
                  className="w-full"
                >
                  نبذة عنا
                </Button>
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  onClick={closeMenu}
                  className="w-full"
                >
                  اتصل بنا
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
