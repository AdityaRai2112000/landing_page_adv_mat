import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        aria-label="Animated advanced materials background"
      >
        <source src="/images/1_video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/45" />

      <Container className="relative z-10 py-36 text-center">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 transition-all duration-300 ease-in-out">
          <h1 className="font-[var(--font-space-grotesk)] text-8xl font-bold leading-tight text-white md:text-7xl">
            Future of Advanced Materials
          </h1>
          <p className="max-w-3xl text-6xl leading-relaxed text-zinc-300 md:text-4xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et.
          </p>
          <Button
            variant="primary"
            size="md"
            aria-label="Get Started from hero section"
          >
            Get Started
          </Button>
        </div>
      </Container>
    </section>
  );
}
