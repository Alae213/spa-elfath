"use client";

import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Facebook01Icon,
  Linkedin02Icon,
  InstagramIcon,
  YoutubeIcon,
  TiktokIcon,
} from "@hugeicons/core-free-icons";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n/LocaleContext";

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/spaelfath/",
    icon: Facebook01Icon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/spa-el-fath-unit%C3%A9-larbaa",
    icon: Linkedin02Icon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/spa.elfath/",
    icon: InstagramIcon,
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/@Spaelfath",
    icon: YoutubeIcon,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@spa_elfath",
    icon: TiktokIcon,
  },
];

export default function Footer() {
  const { dict, logoSrc, lp } = useLocale();
  const f = dict.footer;

  const footerLinks = [
    { label: f.links.home, href: lp("/") },
    { label: f.links.about, href: lp("/#about") },
    { label: f.links.sectors, href: lp("/#sectors") },
    { label: f.links.products, href: lp("/product") },
    { label: f.links.projects, href: lp("/projects") },
    { label: f.links.career, href: lp("/career") },
    { label: f.links.contact, href: lp("/contact") },
  ];

  return (
    <footer className="h-auto w-full px-5 py-12 md:px-12 md:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col ">
        {/* Top Area: Logo & Navigation Links */}
        <div className="flex flex-col items-start gap-8 md:gap-10 mb-16 md:mb-16">
          {/* Logo with 64px height */}
          <Link
            href={lp("/")}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-block transition-opacity hover:opacity-80"
          >
            <Image
              src={logoSrc}
              alt={f.logoAlt}
              width={200}
              height={52}
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>

          {/* Navigation Links (matching Navbar text size: text-base / text-md font-medium) */}
          <nav className="flex flex-wrap items-center gap-x-6 ">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => {
                  if (link.href === lp("/")) {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="text-base font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Divider inside max-w-6xl container */}
        <div className="h-px w-full bg-white/10" role="separator" />

        {/* Bottom Area: Social Icons + Language Switcher & Copyright below divider */}
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center mt-4 md:mt-4">
          {/* Copyright */}
          <p className="text-xs text-white/50 sm:text-sm">
            {f.copyright}
          </p>

          {/* Social Media Icons + Language Switcher behind them */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-opacity hover:opacity-100 motion-reduce:transition-none"
                >
                  <HugeiconsIcon icon={social.icon} size={24} strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
