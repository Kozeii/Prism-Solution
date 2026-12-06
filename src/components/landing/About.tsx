import {
  Compass,
  Handshake,
  Lightbulb,
  Palette,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

const missionAndVision = [
  {
    title: "Mission",
    description:
      "To create meaningful digital solutions through technology, thoughtful design, and innovation—helping businesses simplify processes, improve experiences, and achieve their goals.",
    icon: Target,
  },
  {
    title: "Vision",
    description:
      "To become a trusted digital solutions studio recognized for creating innovative, reliable, and impactful technology that empowers businesses to grow and adapt in a changing digital world.",
    icon: Compass,
  },
];

const coreValues = [
  {
    title: "Innovation",
    description:
      "Exploring better ideas and technologies to create practical solutions.",
    icon: Lightbulb,
  },
  {
    title: "Reliability",
    description:
      "Building solutions with consistency, quality, and attention to detail.",
    icon: ShieldCheck,
  },
  {
    title: "Thoughtful Design",
    description:
      "Creating intuitive and user-centered digital experiences.",
    icon: Palette,
  },
  {
    title: "Continuous Improvement",
    description:
      "Learning, adapting, and refining solutions as technology and business needs evolve.",
    icon: TrendingUp,
  },
  {
    title: "Client-Focused Approach",
    description:
      "Understanding business needs and prioritizing solutions that provide real value.",
    icon: Handshake,
  },
];

export default function About() {
  return (
    <>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-soft-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-prism-violet-on-light sm:text-sm">
              ABOUT PRISM SOLUTION
            </p>
            <h2
              id="about-heading"
              className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-midnight-navy sm:text-5xl"
            >
              Technology with Purpose. Solutions with Impact.
            </h2>
            <p className="mt-6 text-base leading-7 text-slate-gray-on-light sm:text-lg sm:leading-8">
              At Prism Solution, we believe technology should make work
              simpler, experiences better, and business opportunities greater.
              We bring together software development, thoughtful design, and
              practical innovation to create digital solutions that move
              businesses forward.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto aspect-square w-full max-w-md"
          >
            <span className="absolute inset-[16%] rotate-45 rounded-[2.5rem] border border-prism-violet/20 bg-prism-violet/[0.03]" />
            <span className="absolute inset-[20%] -rotate-12 rounded-[2.25rem] border border-electric-cyan/30 bg-white/70 shadow-xl shadow-midnight-navy/5" />
            <span className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rotate-45 overflow-hidden rounded-[1.75rem] border border-white/70 bg-gradient-to-br from-prism-violet via-prism-violet/90 to-electric-cyan shadow-2xl shadow-prism-violet/20 sm:h-44 sm:w-44">
              <span className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-midnight-navy/20" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-white/40" />
            </span>
            <span className="absolute left-[17%] top-[28%] h-3 w-3 rounded-full bg-electric-cyan shadow-[0_0_18px_2px_rgba(57,191,234,0.35)]" />
            <span className="absolute bottom-[23%] right-[17%] h-2.5 w-2.5 rounded-full bg-prism-violet" />
            <span className="absolute right-[20%] top-[18%] h-px w-12 rotate-45 bg-electric-cyan/70" />
          </div>
        </div>
      </section>

      <section
        aria-label="Mission and vision"
        className="bg-midnight-navy py-20 text-white sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:px-8 md:grid-cols-2 lg:gap-6 lg:px-12">
          {missionAndVision.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-dark-surface p-7 shadow-lg shadow-black/10 sm:p-9 lg:p-10"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-prism-violet/15 text-electric-cyan">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                  {title}
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="mt-6 block h-1 w-12 rounded-full bg-prism-violet"
              />
              <p className="mt-5 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="bg-soft-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="values-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-midnight-navy sm:text-4xl lg:text-5xl"
            >
              What Guides Everything We Create
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-gray-on-light sm:text-lg sm:leading-8">
              Every solution we build is guided by principles that shape how we
              think, design, and develop.
            </p>
          </div>

          <ul className="mt-12 grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {coreValues.map(({ title, description, icon: Icon }) => (
              <li key={title} className="group h-full">
                <article className="flex h-full flex-col rounded-2xl border border-light-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-prism-violet/30 hover:shadow-xl hover:shadow-midnight-navy/5 sm:p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-prism-violet/10 text-prism-violet transition-colors duration-300 group-hover:bg-prism-violet/15">
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="mb-5 mt-6 h-1 w-10 rounded-full bg-electric-cyan transition-[width] duration-300 group-hover:w-14"
                  />
                  <h3 className="font-heading text-xl font-semibold leading-snug text-midnight-navy">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-gray-on-light sm:text-base sm:leading-7">
                    {description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
