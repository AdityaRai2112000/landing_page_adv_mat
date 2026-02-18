import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { ScienceItem } from "@/lib/types";

const scienceItems: ScienceItem[] = [
  {
    title: "Synthesis",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    gradientClass: "from-indigo-700/20 via-blue-500/15 to-fuchsia-500/35",
  },
  {
    title: "Formulations",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    gradientClass: "from-orange-500/35 via-red-500/25 to-transparent",
  },
  {
    title: "Diverse Materials",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    gradientClass: "from-lime-400/30 via-teal-500/20 to-cyan-400/30",
  },
  {
    title: "Manipulation of Light",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    gradientClass: "from-pink-500/35 via-fuchsia-600/25 to-violet-500/30",
  },
];

export default function ScienceSection() {
  return (
    <section id="technology" className="bg-black pb-24 md:pb-32">
      <div className="relative min-h-[60vh] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Technology animated background"
        >
          <source src="/images/3_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <Container className="relative z-10 flex min-h-[60vh] items-center justify-center py-20 text-center">
          <h2 className="max-w-6xl font-[var(--font-space-grotesk)] text-5xl font-medium leading-tight text-zinc-200 md:text-8xl">
            Revolutionizing luminescence to power the next generation of
            technology
          </h2>
        </Container>
      </div>

      <Container className="pt-20">
        <SectionTitle
          title="The Science Behind Our Innovative Solutions"
          action={
            <Button
              variant="orange"
              size="md"
              aria-label="Learn more about science"
            >
              Learn More
            </Button>
          }
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {scienceItems.map((item) => (
            <Card
              key={item.title}
              className="group min-h-[320px] rounded-2xl border-white/10 p-8 hover:translate-y-2 hover:shadow-xl"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.gradientClass}`}
              />
              <div className="relative z-10">
                <h3 className="text-4xl font-medium text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-6 text-xl leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
