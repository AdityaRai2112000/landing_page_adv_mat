import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { buttonClass } from "@/components/ui/Button";
import { NewsItem } from "@/lib/types";

const newsItems: NewsItem[] = [
  {
    title: "Brand Unveils Breakthrough in Product Authentication Technology",
    date: "March 08, 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.",
    featured: true,
  },
  {
    title:
      "LumiLab - Exploring the science and innovation behind luminescent materials.",
    date: "March 08, 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.",
  },
  {
    title:
      "The Glow Factor - Trends, discoveries, and applications in photonic materials.",
    date: "March 08, 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.",
  },
  {
    title: "Brand Unveils Breakthrough in Product Authentication Technology",
    date: "March 08, 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.",
  },
];

export default function NewsSection() {
  return (
    <section id="newsroom" className="bg-black py-24 md:py-32">
      <Container>
        <SectionTitle title="What's New at Brand" align="center" />
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {newsItems.map((item, index) => (
            <Card
              key={`${item.title}-${index}`}
              className="group min-h-[460px] rounded-3xl border-white/10 p-10 hover:scale-[1.02] hover:shadow-2xl"
            >
              <div
                className={`absolute inset-0 ${
                  item.featured
                    ? "bg-[url('/images/BrandUnviels.jpg')] bg-cover bg-center opacity-90"
                    : "bg-[#0e1015]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/70" />
              <div className="relative z-10 flex h-full flex-col">
                <h3 className="max-w-md text-4xl leading-tight text-zinc-200">
                  {item.title}
                </h3>
                <p className="mt-8 text-3xl text-zinc-400">{item.date}</p>
                <p className="mt-8 max-w-lg text-xl leading-relaxed text-zinc-300">
                  {item.description}
                </p>
                <div className="mt-auto pt-10">
                  <a
                    href="#"
                    className={buttonClass(
                      item.featured ? "primary" : "outline",
                      "md",
                      "w-fit",
                    )}
                    aria-label={`Read more about ${item.title}`}
                  >
                    Read More
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
