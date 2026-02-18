import Container from "@/components/ui/Container";
import { FooterColumn } from "@/lib/types";

const footerColumns: FooterColumn[] = [
  {
    title: "Solutions",
    links: [
      { label: "Reyal", href: "#" },
      { label: "Luminicell", href: "#" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Get Started", href: "#cta" },
      { label: "Technology", href: "#technology" },
      { label: "Newsroom", href: "#newsroom" },
      { label: "Careers", href: "#careers" },
    ],
  },
  {
    title: "Who We Are",
    links: [
      { label: "Brand at a Glance", href: "#who-we-are" },
      { label: "Mission & Vision", href: "#who-we-are" },
      { label: "Our Team", href: "#who-we-are" },
      { label: "Partnerships", href: "#careers" },
      { label: "Sustainability & Social Impact", href: "#sustainability" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080c] py-20">
      <Container>
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-center md:justify-between">
          <div className="font-[var(--font-space-grotesk)] text-6xl tracking-wider text-zinc-100">LOGO</div>
          <a href="mailto:info@brand.com" className="text-4xl text-zinc-200 hover:text-white">
            info@brand.com
          </a>
          <a href="tel:+6588082159" className="text-4xl text-zinc-200 hover:text-white">
            +65 8808 2159
          </a>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="max-w-md text-xl leading-relaxed text-zinc-400 md:text-3xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elitctetur adipiscing elit.
            </p>
            <div className="mt-8 flex gap-4">
              {["f", "t", "i"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-zinc-200 transition-all duration-300 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-label={`Social link ${item}`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-2xl font-medium text-zinc-200 md:text-3xl">{column.title}</h3>
              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-xl text-zinc-400 hover:text-white md:text-3xl">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-lg text-zinc-500 md:flex-row md:items-center md:justify-between md:text-2xl">
          <p>© 2025 Brand. All rights reserved.</p>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Cookies
          </a>
          <p>Designed and Powered by Quixta.</p>
        </div>
      </Container>
    </footer>
  );
}
