import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <article
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0f] transition-all duration-300 ease-in-out ${className}`}
    >
      {children}
    </article>
  );
}
