import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function SustainabilitySection() {
  return (
    <section id="sustainability" className="bg-black py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-center gap-12 rounded-3xl border border-white/10 bg-[#07080c] p-8 md:flex-row md:p-14">
          <div className="w-full md:w-1/2">
            <h2 className="font-[var(--font-space-grotesk)] text-4xl font-semibold leading-tight text-zinc-100 md:text-7xl">
              Sustainability at the heart of Innovation
            </h2>
            <p className="mt-8 text-xl leading-relaxed text-zinc-400 md:text-3xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
              ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="mt-10">
              <Button variant="primary" size="md" aria-label="Get into details">
                Get into Details
              </Button>
            </div>
          </div>

          <div className="relative h-[320px] w-full overflow-hidden rounded-3xl md:h-[520px] md:w-1/2">
            <video
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Solutions animated background"
            >
              <source src="/images/4_video.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-l from-transparent" />
          </div>
        </div>
      </Container>
    </section>
  );
}
