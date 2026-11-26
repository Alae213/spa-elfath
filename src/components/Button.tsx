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
    "btn-pill font-medium transition-all duration-150 inline-flex items-center justify-center text-center cursor-pointer";

  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-md leading-[1.25]",
    lg: "px-7 py-3 text-base leading-[1.25]",
  }[size];

  const variantStyles = {
    // Solid white button with black text (Hero primary)
    primary: "bg-white text-black hover:bg-white/90", 
    // Glass button with white text (Hero secondary) 
    secondary: "bg-white/12 glass-effect text-white hover:bg-white",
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
