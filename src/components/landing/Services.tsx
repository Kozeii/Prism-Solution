import {
  Code2,
  Globe,
  PanelsTopLeft,
  PenTool,
  Workflow,
} from "lucide-react";

const services = [
  {
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed to address specific business needs, streamline operations, and support growth.",
    icon: Code2,
    desktopPosition: "lg:col-start-1",
  },
  {
    title: "Website Development",
    description:
      "Modern, responsive websites that establish a strong online presence and help businesses connect with their audience.",
    icon: Globe,
    desktopPosition: "lg:col-start-3",
  },
  {
    title: "Web Application Development",
    description:
      "Functional, scalable web applications built to simplify workflows and deliver useful digital experiences.",
    icon: PanelsTopLeft,
    desktopPosition: "lg:col-start-5",
  },
  {
    title: "Business Automation",
    description:
      "Smart digital workflows that reduce repetitive tasks, improve efficiency, and help businesses save time.",
    icon: Workflow,
    desktopPosition: "lg:col-start-2",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interfaces and thoughtful experiences that make digital products intuitive, accessible, and visually engaging.",
    icon: PenTool,
    desktopPosition: "lg:col-start-4",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-soft-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="services-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-midnight-navy sm:text-4xl lg:text-5xl"
          >
            Digital Solutions Designed Around Your Business.
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-gray-on-light sm:text-lg sm:leading-8">
            From custom software to intuitive digital experiences, we build
            solutions that help businesses work smarter and grow with
            confidence.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {services.map(({ title, description, icon: Icon, desktopPosition }) => (
            <li
              key={title}
              className={`group h-full lg:col-span-2 ${desktopPosition}`}
            >
              <article className="flex h-full flex-col rounded-2xl border border-light-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-prism-violet/30 hover:shadow-xl hover:shadow-midnight-navy/5 sm:p-8">
                <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-prism-violet/10 text-prism-violet transition-colors duration-300 group-hover:bg-prism-violet/15">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <span
                  aria-hidden="true"
                  className="mb-5 h-1 w-10 rounded-full bg-electric-cyan transition-[width] duration-300 group-hover:w-14"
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
  );
}
