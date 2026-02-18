"use client";

import { useEffect, useState } from "react";
import { NavItem } from "@/lib/types";
import Container from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";

const navItems: NavItem[] = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Technology", href: "#technology" },
  { label: "Solutions", href: "#solutions" },
  { label: "Newsroom", href: "#newsroom" },
  { label: "Careers", href: "#careers" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "border-b border-white/10 bg-black/60 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-24 items-center justify-between">
        <a
          href="#home"
          aria-label="Brand home"
          className="font-[var(--font-space-grotesk)] text-4xl font-medium tracking-wider text-zinc-100"
          onClick={(event) => {
            event.preventDefault();
            handleScrollTo("#home");
          }}
        >
          LOGO
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-lg text-zinc-200 transition-all duration-300 hover:text-white"
              onClick={(event) => {
                event.preventDefault();
                handleScrollTo(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#cta"
            className={buttonClass("outline", "md", "rounded-2xl border-white/30")}
            aria-label="Get Started"
            onClick={(event) => {
              event.preventDefault();
              handleScrollTo("#cta");
            }}
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 text-white transition-all duration-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-500 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="text-2xl leading-none">{isOpen ? "x" : "="}</span>
        </button>
      </Container>

      {isOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-black/95 px-6 py-6 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block text-lg text-zinc-200 transition-all duration-300 hover:text-white"
                  onClick={(event) => {
                    event.preventDefault();
                    handleScrollTo(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#cta"
                className={buttonClass("outline", "sm", "mt-2 w-full")}
                aria-label="Get Started"
                onClick={(event) => {
                  event.preventDefault();
                  handleScrollTo("#cta");
                }}
              >
                Get Started
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
