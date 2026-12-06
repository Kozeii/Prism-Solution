import Image from "next/image";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Business Automation",
  "UI/UX Design",
];

const businessEmail = "prismsolutions0@gmail.com";

const linkClasses =
  "w-fit rounded-sm text-sm leading-6 text-slate-gray-on-dark transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan";

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="border-t border-white/10 bg-midnight-navy text-soft-white"
    >
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,1.1fr)] lg:gap-x-10">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label="Prism Solution home"
              className="inline-flex max-w-full items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
            >
              <Image
                src="/images/branding/prism-logo.png"
                alt="Prism Solution"
                width={180}
                height={60}
                className="h-[60px] w-auto max-w-full shrink-0"
              />
            </a>
            <p className="mt-6 font-heading text-lg font-medium text-white">
              We turn ideas into digital solutions.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-gray-on-dark">
              A Digital Solutions Studio focused on technology, thoughtful
              design, and practical innovation.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="font-heading text-sm font-semibold text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClasses}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our services">
            <h2 className="font-heading text-sm font-semibold text-white">
              Our Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className={linkClasses}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-sm font-semibold text-white">
              Contact
            </h2>
            <a
              href={`mailto:${businessEmail}`}
              className="mt-5 inline-flex max-w-full items-start gap-2 break-all rounded-sm text-sm leading-6 text-slate-gray-on-dark transition-colors duration-200 hover:text-electric-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
            >
              <Mail
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-electric-cyan"
              />
              {businessEmail}
            </a>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-prism-violet px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-prism-violet/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
            >
              Start a Project
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-gray-on-dark">
            © 2026 Prism Solution. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-white/80 transition-colors duration-200 hover:text-electric-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
          >
            Back to Top
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
