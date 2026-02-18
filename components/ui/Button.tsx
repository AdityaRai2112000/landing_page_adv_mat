import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "orange";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-black hover:scale-105 hover:shadow-2xl hover:bg-zinc-200",
  secondary: "bg-white/15 text-white hover:bg-white/20",
  outline:
    "border border-white/30 bg-transparent text-white hover:bg-white/10 hover:scale-105",
  orange:
    "bg-[var(--accent)] text-white hover:bg-orange-500 hover:shadow-2xl hover:scale-105",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-base",
  md: "h-12 px-7 text-lg",
  lg: "h-14 px-8 text-lg",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
): string {
  return `inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-orange-500 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
