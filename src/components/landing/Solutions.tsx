import {
  RefreshCw,
  Settings2,
  UsersRound,
  Workflow,
} from "lucide-react";

const solutions = [
  {
    title: "Digital Transformation",
    description:
      "Helping businesses embrace modern digital technologies to improve operations, adapt to change, and create better ways of working.",
    icon: RefreshCw,
  },
  {
    title: "Business Process Optimization",
    description:
      "Identifying opportunities to simplify processes, reduce manual work, and improve overall business efficiency.",
    icon: Settings2,
  },
  {
    title: "Customer Experience Solutions",
    description:
      "Designing seamless digital experiences that make it easier for customers to interact with businesses and access their services.",
    icon: UsersRound,
  },
  {
    title: "Workflow & Productivity Solutions",
    description:
      "Developing practical digital tools that help teams organize tasks, manage workflows, and accomplish more efficiently.",
    icon: Workflow,
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-charcoal py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="solutions-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-warm-white sm:text-4xl lg:text-5xl"
          >
            Smarter Solutions for Modern Business Challenges.
          </h2>
          <p className="mt-5 text-base leading-7 text-warm-white/75 sm:text-lg sm:leading-8">
            We combine technology, thoughtful design, and practical innovation
            to help businesses solve everyday challenges and move forward with
            confidence.
          </p>
        </div>

        <ul className="mt-12 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {solutions.map(({ title, description, icon: Icon }) => (
            <li key={title} className="group h-full">
              <article className="flex h-full flex-col rounded-2xl border border-warm-white/10 bg-charcoal p-7 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-amber-gold/40 hover:shadow-xl hover:shadow-black/20 sm:p-8">
                <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-burnt-orange/15 text-amber-gold transition-colors duration-300 group-hover:bg-burnt-orange/25">
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6"
                    strokeWidth={1.7}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="mb-5 h-1 w-10 rounded-full bg-burnt-orange transition-[width] duration-300 group-hover:w-14"
                />
                <h3 className="font-heading text-xl font-semibold leading-snug text-warm-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-warm-white/70 sm:text-base sm:leading-7">
                  {description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
