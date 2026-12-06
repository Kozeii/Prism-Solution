import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-midnight-navy text-white"
    >
      <Image
        src="/images/backgrounds/hero-background.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-midnight-navy/95 via-midnight-navy/80 to-midnight-navy/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-midnight-navy/50 via-transparent to-midnight-navy/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:px-12 lg:pb-28 lg:pt-40">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-white/90 sm:text-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-electric-cyan shadow-[0_0_16px_2px_rgba(57,191,234,0.6)]"
            />
            SOFTWARE &amp; DIGITAL SOLUTIONS
          </p>

          <h1
            id="hero-heading"
            className="mt-6 max-w-3xl font-heading text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl"
          >
            Building Digital Solutions That Move Businesses Forward.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            We help businesses transform ideas into functional, modern, and
            scalable digital experiences.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-prism-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-prism-violet/20 transition-colors hover:bg-prism-violet/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
