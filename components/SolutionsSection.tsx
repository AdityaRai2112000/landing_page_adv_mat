import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { SolutionItem } from "@/lib/types";

const solutions: SolutionItem[] = [
  {
    name: "idylle",
    heading: "Securing every physical product for counterfeit protection",
    description:
      "Reval makes it easy for brand owners and governments to effectively identify counterfeits, secure revenues and preserve brand integrity.",
    details:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    align: "left",
  },
  {
    name: "labscoop",
    heading: "Accelerating biomedical research with next-generation bio-probes",
    description:
      "Luminicell empowers researchers to achieve breakthroughs at a faster pace by powering long live-cell tracking and deep tissue bio-imaging.",
    details:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    align: "right",
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="relative overflow-hidden bg-black py-24 md:py-32">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        autoPlay
        loop
        muted
        playsInline
        aria-label="Solutions animated background"
      >
        <source src="/images/4_video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/80" />

      <Container className="relative z-10">
        <h2 className="max-w-4xl font-[var(--font-space-grotesk)] text-4xl font-semibold leading-tight text-zinc-100 md:text-7xl">
          Advanced Materials and Integrative Solutions
        </h2>

        <div className="mt-16 space-y-20">
          {solutions.map((item) => (
            <article key={item.name} className="grid items-center gap-12 md:grid-cols-2">
              <div
                className={`${item.align === "right" ? "md:order-2" : ""} text-center md:text-left`}
              >
                <h3 className="font-[var(--font-space-grotesk)] text-6xl font-semibold text-zinc-300 md:text-8xl">
                  {item.name}
                </h3>
              </div>
              <div className={item.align === "right" ? "md:order-1" : ""}>
                <h3 className="text-3xl leading-tight text-zinc-100 md:text-5xl">{item.heading}</h3>
                <p className="mt-6 text-xl leading-relaxed text-zinc-400 md:text-3xl">
                  {item.description}
                </p>
                <p className="mt-6 text-lg leading-relaxed text-zinc-500 md:text-2xl">{item.details}</p>
                <div className="mt-8">
                  <Button variant="orange" size="md" aria-label={`Learn more about ${item.name}`}>
                    Learn More
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
