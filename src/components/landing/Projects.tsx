"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  ImageOff,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Project = {
  name: string;
  category: string;
  overview: string;
  demoUrl: string;
  features: string[];
  cover: string;
  screenshots: string[];
};

const screenshotNames = [
  "cover.jpg",
  "screenshot-1.png",
  "screenshot-2.png",
  "screenshot-3.png",
];

function getProjectImages(folder: string) {
  return screenshotNames.map((fileName) => `/images/projects/${folder}/${fileName}`);
}

const projects: Project[] = [
  {
    name: "Bella Energy",
    category: "Solar Engineering & Energy Solutions",
    overview:
      "A professional website concept presenting Bella Energy's solar engineering, design, and technical support services.",
    demoUrl: "https://bella-solar-landing.vercel.app",
    features: [
      "Service showcase",
      "Company overview",
      "Project gallery",
      "Customer inquiry preview",
    ],
    cover: getProjectImages("bella-energy")[0],
    screenshots: getProjectImages("bella-energy"),
  },
  {
    name: "RTA Solar",
    category: "Solar Energy & Air Conditioning",
    overview:
      "A business website concept showcasing RTA's solar packages and air-conditioning services.",
    demoUrl: "https://rta-solar-landing.vercel.app",
    features: [
      "Solar package showcase",
      "Air-conditioning services",
      "Company information",
      "Installation process presentation",
    ],
    cover: getProjectImages("rta-solar")[0],
    screenshots: getProjectImages("rta-solar"),
  },
  {
    name: "Securedtek Solar PH",
    category: "Solar Energy Solutions",
    overview:
      "An unofficial website concept presenting residential and commercial solar services.",
    demoUrl: "https://securedtek-solar-landing.vercel.app",
    features: [
      "Solar service showcase",
      "Company information",
      "Contact details",
      "Inquiry preview",
    ],
    cover: getProjectImages("securedtek")[0],
    screenshots: getProjectImages("securedtek"),
  },
  {
    name: "AMGarcia Architectural Design Studio",
    category: "Architecture & Engineering",
    overview:
      "A studio website concept presenting architectural services, design capabilities, and a featured residential project.",
    demoUrl: "https://amgarcia-architectural.vercel.app/",
    features: [
      "Studio introduction",
      "Architecture and engineering services",
      "Featured project showcase",
      "Project status presentation",
    ],
    cover: getProjectImages("amgarcia")[0],
    screenshots: getProjectImages("amgarcia"),
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Lucide React",
];

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const [coverUnavailable, setCoverUnavailable] = useState(false);

  return (
    <li className="h-full">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => onOpen(project)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-light-border bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-prism-violet/30 hover:shadow-xl hover:shadow-midnight-navy/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-prism-violet"
      >
        <span className="relative block aspect-[16/10] w-full overflow-hidden bg-midnight-navy">
          {coverUnavailable ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-midnight-navy to-dark-surface text-white/65"
            >
              <ImageOff className="h-8 w-8 text-electric-cyan" />
              <span className="text-sm">Preview image unavailable</span>
            </span>
          ) : (
            <Image
              src={project.cover}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              onError={() => setCoverUnavailable(true)}
            />
          )}
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-midnight-navy/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Website Concept
          </span>
        </span>
        <span className="flex flex-1 flex-col p-5 sm:p-6">
          <span className="text-sm text-slate-gray-on-light">
            {project.category}
          </span>
          <span
            role="heading"
            aria-level={3}
            className="mt-2 font-heading text-xl font-semibold leading-snug text-midnight-navy"
          >
            {project.name}
          </span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-prism-violet-on-light transition-colors group-hover:text-midnight-navy">
            View project details
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </span>
      </button>
    </li>
  );
}

export default function Projects() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(
    null,
  );
  const [unavailableScreenshots, setUnavailableScreenshots] = useState<
    string[]
  >([]);

  const availableScreenshots =
    activeProject?.screenshots.filter(
      (screenshot) => !unavailableScreenshots.includes(screenshot),
    ) ?? [];
  const currentScreenshot =
    availableScreenshots.find(
      (screenshot) => screenshot === selectedScreenshot,
    ) ?? availableScreenshots[0];
  const currentScreenshotIndex = currentScreenshot
    ? availableScreenshots.indexOf(currentScreenshot)
    : -1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!activeProject && dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeProject]);

  const openProject = (project: Project) => {
    setUnavailableScreenshots([]);
    setSelectedScreenshot(project.screenshots[0]);
    setActiveProject(project);
  };

  const closeProject = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setActiveProject(null);
    }
  };

  const markScreenshotUnavailable = (screenshot: string) => {
    setUnavailableScreenshots((unavailable) =>
      unavailable.includes(screenshot)
        ? unavailable
        : [...unavailable, screenshot],
    );
  };

  const changeScreenshot = (direction: -1 | 1) => {
    if (availableScreenshots.length < 2 || !currentScreenshot) return;

    const nextIndex =
      (currentScreenshotIndex + direction + availableScreenshots.length) %
      availableScreenshots.length;
    setSelectedScreenshot(availableScreenshots[nextIndex]);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-soft-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="projects-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-midnight-navy sm:text-4xl lg:text-5xl"
          >
            Selected Website Concepts
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-gray-on-light sm:text-lg sm:leading-8">
            Explore selected website concepts developed to demonstrate how
            thoughtful design and modern web technologies can present
            businesses professionally online.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
              onOpen={openProject}
            />
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-overview"
        aria-modal="true"
        onClose={() => setActiveProject(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeProject();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeProject();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
        className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-6xl overflow-y-auto rounded-2xl border-0 bg-soft-white p-0 text-midnight-navy shadow-2xl backdrop:bg-midnight-navy/75 backdrop:backdrop-blur-sm"
      >
        {activeProject && (
          <>
            <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-light-border bg-soft-white/95 p-5 backdrop-blur sm:p-7">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-gray-on-light sm:text-sm">
                  {activeProject.category}
                  <span aria-hidden="true" className="px-2 text-electric-cyan">
                    /
                  </span>
                  Website Concept
                </p>
                <h2
                  id="project-dialog-title"
                  className="mt-2 font-heading text-2xl font-semibold leading-tight text-midnight-navy sm:text-3xl"
                >
                  {activeProject.name}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={closeProject}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-border bg-white text-midnight-navy transition-colors hover:border-prism-violet hover:text-prism-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prism-violet"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </header>

            <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:gap-10">
              <div
                role="group"
                aria-roledescription="carousel"
                aria-label={`${activeProject.name} screenshots`}
                className="min-w-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-midnight-navy">
                  {currentScreenshot ? (
                    <>
                      <Image
                        key={currentScreenshot}
                        src={currentScreenshot}
                        alt={`Screenshot ${currentScreenshotIndex + 1} of ${activeProject.name}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 65vw"
                        className="object-contain"
                        onError={() =>
                          markScreenshotUnavailable(currentScreenshot)
                        }
                      />
                      {availableScreenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            aria-label="Previous screenshot"
                            onClick={() => changeScreenshot(-1)}
                            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-midnight-navy/80 text-white backdrop-blur transition-colors hover:bg-prism-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <ArrowLeft
                              aria-hidden="true"
                              className="h-5 w-5"
                            />
                          </button>
                          <button
                            type="button"
                            aria-label="Next screenshot"
                            onClick={() => changeScreenshot(1)}
                            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-midnight-navy/80 text-white backdrop-blur transition-colors hover:bg-prism-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <ArrowRight
                              aria-hidden="true"
                              className="h-5 w-5"
                            />
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white/70">
                      <ImageOff
                        aria-hidden="true"
                        className="h-9 w-9 text-electric-cyan"
                      />
                      <p className="font-medium text-white">
                        Screenshots are unavailable
                      </p>
                      <p className="text-sm">
                        No project screenshots were found in the local assets.
                      </p>
                    </div>
                  )}
                </div>

                {currentScreenshot ? (
                  <>
                    <div
                      aria-live="polite"
                      aria-atomic="true"
                      className="mt-3 text-right text-sm font-medium text-slate-gray-on-light"
                    >
                      {currentScreenshotIndex + 1} /{" "}
                      {availableScreenshots.length}
                    </div>
                    <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
                      {availableScreenshots.map((screenshot, index) => (
                        <button
                          key={screenshot}
                          type="button"
                          aria-label={`Show screenshot ${index + 1}`}
                          aria-pressed={screenshot === currentScreenshot}
                          onClick={() => setSelectedScreenshot(screenshot)}
                          className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prism-violet sm:h-20 sm:w-32 ${
                            screenshot === currentScreenshot
                              ? "border-prism-violet"
                              : "border-light-border hover:border-electric-cyan"
                          }`}
                        >
                          <Image
                            src={screenshot}
                            alt=""
                            fill
                            sizes="128px"
                            className="object-cover"
                            onError={() =>
                              markScreenshotUnavailable(screenshot)
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-slate-gray-on-light">
                    Screenshot slideshow unavailable.
                  </p>
                )}
              </div>

              <div className="flex min-w-0 flex-col">
                <section aria-labelledby="project-overview-heading">
                  <h3
                    id="project-overview-heading"
                    className="font-heading text-lg font-semibold text-midnight-navy"
                  >
                    Project overview
                  </h3>
                  <p
                    id="project-dialog-overview"
                    className="mt-2 text-sm leading-6 text-slate-gray-on-light sm:text-base sm:leading-7"
                  >
                    {activeProject.overview}
                  </p>
                </section>

                <section
                  aria-labelledby="project-features-heading"
                  className="mt-7"
                >
                  <h3
                    id="project-features-heading"
                    className="font-heading text-lg font-semibold text-midnight-navy"
                  >
                    Key features
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-gray-on-light sm:text-base"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-prism-violet"
                          strokeWidth={2.2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  aria-labelledby="project-technologies-heading"
                  className="mt-7"
                >
                  <h3
                    id="project-technologies-heading"
                    className="font-heading text-lg font-semibold text-midnight-navy"
                  >
                    Technologies
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-midnight-navy sm:text-sm"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>

                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${activeProject.name} live demo (opens in a new tab)`}
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-md bg-prism-violet px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-prism-violet/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cyan"
                >
                  View Live Demo
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
