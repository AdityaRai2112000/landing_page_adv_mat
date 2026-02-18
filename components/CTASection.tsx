import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section id="careers" className="bg-black py-24 md:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-10">
          <video
            className="absolute inset-0 h-full w-full object-cover "
            autoPlay
            loop
            muted
            playsInline
            aria-label="Animated texture background"
          >
            <source src="/images/5_video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 grid gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-white/20 bg-white/10 p-10 backdrop-blur-xl md:p-14">
              <h2 className="font-[var(--font-space-grotesk)] text-5xl font-semibold leading-tight text-white md:text-7xl">
                Have Questions? Let&apos;s Talk!
              </h2>
              <p className="mt-8 max-w-xl text-xl leading-relaxed text-zinc-200 md:text-3xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                ipsum dolor sit amet, consectetur.
              </p>
              <div className="mt-10">
                <Button
                  variant="primary"
                  size="md"
                  aria-label="Get Started from call to action section"
                >
                  Get Started
                </Button>
              </div>
            </article>

            <div className="grid gap-8">
              {["Partnerships", "Careers"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex min-h-[180px] items-center justify-between rounded-3xl border border-white/20 bg-gradient-to-br from-sky-500/20 via-fuchsia-600/25 to-indigo-600/30 px-8 text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 md:px-12"
                  aria-label={item}
                >
                  <span className="font-[var(--font-space-grotesk)] text-5xl font-semibold md:text-7xl">
                    {item}
                  </span>
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/60 text-4xl">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
