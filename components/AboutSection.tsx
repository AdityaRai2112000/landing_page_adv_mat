import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";

const logos = ["labscoop", "idylle", "M", "idylle"];

export default function AboutSection() {
  return (
    <section id="who-we-are" className="bg-black py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#07070b] p-8 md:p-14">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Animated texture background"
        >
          <source src="/images/2_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/75 to-black/80" />

        <Image
          src="/figma/vector-2.svg"
          alt=""
          aria-hidden="true"
          width={10}
          height={1395}
          className="absolute left-[192px] top-[882px] h-[1395px] w-[10px]"
        />
        <Image
          src="/figma/vector-3.svg"
          alt=""
          aria-hidden="true"
          width={10}
          height={671}
          className="absolute left-[192px] top-[882px] h-[671px] w-[10px]"
        />
        <Image
          src="/figma/vector-7.svg"
          alt=""
          aria-hidden="true"
          width={4}
          height={668}
          className="absolute left-[182px] top-[881px] h-[668px] w-[4px]"
        />
        <Image
          src="/figma/vector-8.svg"
          alt=""
          aria-hidden="true"
          width={4}
          height={668}
          className="absolute left-[202px] top-[881px] h-[668px] w-[4px]"
        />

        <div className="relative z-10">
          <div className="mb-14 flex items-start gap-8">
            <div className="hidden min-h-[300px] w-[3px] rounded-full bg-gradient-to-b from-fuchsia-500 via-violet-500 to-orange-500 md:block" />
            <p className=" max-w-5xl left-97.75 top-271 text-4xl leading-tight text-zinc-300 md:text-7xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod sectetur adipiscing elit. Sed do eiusmod tempor incididunt
              ut labore et Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {logos.map((logo, index) => (
              <article
                key={`${logo}-${index}`}
                className="flex h-52 items-center justify-center rounded-3xl border border-white/5 bg-black/70 text-5xl font-semibold text-zinc-300"
              >
                <span className="font-[var(--font-space-grotesk)] text-4xl">
                  {logo}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-blue-700 to-fuchsia-700 px-6 py-24 md:px-20">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Brand journey animated background"
        >
          <source src="/images/2_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/35" />

        <Container className="relative z-10 px-0">
          <div className="mx-auto max-w-5xl rounded-3xl border border-white/20 bg-white/10 p-10 text-center backdrop-blur-xl md:p-20">
            <h2 className="font-[var(--font-space-grotesk)] text-4xl font-semibold text-white md:text-6xl">
              Our Journey Towards Innovation and Excellence
            </h2>
            <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-zinc-200 md:text-3xl">
              Brand is an advanced luminescent materials company, leveraging
              synergies of cutting-edge chemistries to deliver solutions, not
              just products.
            </p>
            <div className="mt-12">
              <Button variant="primary" size="md" aria-label="About Brand">
                About Brand
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
