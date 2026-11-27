import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "btn-pill font-bold transition-all duration-150 inline-flex items-center justify-center text-center cursor-pointer";

  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-8 py-2.5 text-md leading-[1.25]",
    lg: "px-9 py-3 text-lg leading-[1.25]",
  }[size];

  const variantStyles = {
    // Solid white button with black text (Hero primary)
    primary: "bg-white text-black hover:bg-[#d0d2d8]", 
    // Glass button with white text (Hero secondary: white/12 default, white/32 hover, always white text)
    secondary: "bg-white/12 hover:bg-white/32 glass-effect text-white",
    // Ghost link / text only (Navbar secondary CTA)
    ghost: "text-white/80 hover:text-white bg-transparent",
  }[variant];

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
