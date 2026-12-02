"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { locale, dir, logoSrc, dict, lp } = useLocale();
  const { canAnimate } = useMotionCapability();
  const isHome = pathname === `/${locale}` || pathname === "/";
  const n = dict.nav;

  const navLinks = [
    { label: n.links.home, href: lp("/") },
    { label: n.links.sectors, href: lp("/#sectors") },
    { label: n.links.products, href: lp("/product") },
    { label: n.links.projects, href: lp("/projects") },
    { label: n.links.career, href: lp("/career") },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`h-[68px] w-full z-[1100] flex items-center px-4 pb-4 pt-8 md:px-12 ${
          isHome ? "sticky top-0 bg-gradient-to-b from-black to-transparent" : "fixed inset-x-0 top-0 bg-transparent"
        }`}
      >
        <nav
          aria-label={n.ariaLabel}
          className="flex w-full flex-row items-center justify-between"
        >
          <div className="flex flex-row items-center gap-4">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className={`menu-btn text-white flex md:!hidden ${isOpen ? "is-open" : ""}`}
              aria-label={n.openMenu}
              aria-expanded={isOpen}
            >
              <span className="line top" />
              <span className="line bottom" />
            </button>

            <Link
              href={lp("/")}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex shrink-0 items-center"
              aria-label={n.logoAria}
            >
              <Image
                src={logoSrc}
                alt={n.logoAlt}
                width={107}
                height={34}
                priority
                className="h-[38px] w-auto"
              />
            </Link>

            <div className="hidden items-center gap-4 md:flex">
              <span aria-hidden="true" className="h-5 w-px bg-white/20" />
              <LanguageSwitcher iconOnly placement="bottom" />
            </div>
          </div>

          <div className="flex flex-row items-center gap-6 lg:gap-8">
            <div className="hidden flex-row items-center gap-6 md:flex lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (isHome && link.href === lp("/")) {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className="text-md font-medium text-white/70 transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden flex-row items-center gap-3 md:flex">
              <Button href={lp("/#about")} variant="secondary" size="md">
                {n.aboutCta}
              </Button>
              <Button href={lp("/contact")} variant="primary" size="md">
                {n.contactCta}
              </Button>
            </div>

            <div className="flex md:hidden">
              <Button href={lp("/contact")} variant="primary" size="md">
                {n.contactCta}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[1050] flex md:hidden">
            <motion.div
              initial={canAnimate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={canAnimate ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={
                canAnimate ? { x: dir === "rtl" ? "100%" : "-100%" } : false
              }
              animate={{ x: 0 }}
              exit={
                canAnimate
                  ? { x: dir === "rtl" ? "100%" : "-100%" }
                  : undefined
              }
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-72 max-w-[80vw] flex-col justify-between bg-black p-6 pt-24 shadow-2xl"
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      closeMenu();
                      if (isHome && link.href === lp("/")) {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className="text-lg font-medium text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                <Button
                  href={lp("/#about")}
                  variant="ghost"
                  size="lg"
                  onClick={closeMenu}
                  className="w-full"
                >
                  {n.aboutCta}
                </Button>
                <Button
                  href={lp("/contact")}
                  variant="primary"
                  size="lg"
                  onClick={closeMenu}
                  className="w-full"
                >
                  {n.contactCta}
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
