"use client";

import React from "react";
import { useLocale } from "@/i18n/LocaleContext";

interface BidiTextProps {
  text: string;
  className?: string;
}

const BIDI_TOKEN_REGEX =
  /(\([^)]*[A-Za-z][^)]*\)|[A-Za-z0-9]+(?:[-/][A-Za-z0-9]+)*(?:\s+(?:place|places|RF|BLGC|HR|VISCO|satiné|satinée|chiné|chinée|roulé|ouvert|cardée|brute))*)/g;

export default function BidiText({ text, className }: BidiTextProps) {
  const { dir } = useLocale();
  if (dir !== "rtl") {
    return <span className={className}>{text}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(BIDI_TOKEN_REGEX)) {
    const token = match[0];
    const index = match.index ?? 0;

    // Only wrap tokens that actually contain Latin letters
    if (!/[A-Za-z]/.test(token)) {
      continue;
    }

    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }

    parts.push(
      <bdi key={`${index}-${token}`} dir="ltr">
        {token}
      </bdi>
    );

    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <span className={className}>{parts.length > 0 ? parts : text}</span>;
}
