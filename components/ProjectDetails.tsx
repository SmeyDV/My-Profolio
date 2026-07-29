import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

interface ProjectLink {
  label: string;
  href: string;
  type: "github" | "external";
}

interface ProjectDetailsProps {
  number: number;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  overview: string;
  techStack: string[];
  demoText: string;
  highlights: string[];
  links: ProjectLink[];
}

const ProjectDetails = ({
  number,
  title,
  category,
  image,
  imageAlt,
  overview,
  techStack,
  demoText,
  highlights,
  links,
}: ProjectDetailsProps) => {
  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <Link
        href="/#projects"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#ADB7BE] transition-colors hover:text-white"
      >
        <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-400">
          Project {String(number).padStart(2, "0")}
        </p>
        <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {number}) {title}
        </h1>
        <p className="mt-4 text-base italic text-[#ADB7BE] sm:text-lg">
          {category}
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-[#33353F] bg-[#181818] shadow-2xl shadow-black/30">
        <Image
          src={image}
          alt={imageAlt}
          width={1920}
          height={837}
          priority
          className="h-auto w-full"
        />
      </div>

      <div className="mt-10 max-w-4xl space-y-8 text-base leading-8 text-[#ADB7BE] sm:text-lg">
        <section>
          <h2 className="inline font-semibold text-white">Overview: </h2>
          <p className="inline">{overview}</p>
        </section>

        <section>
          <h2 className="mb-3 font-semibold text-white">Key features:</h2>
          <ul className="ml-6 list-disc space-y-2 marker:text-cyan-400">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="inline font-semibold text-white">Tech stack: </h2>
          <p className="inline">{techStack.join(", ")}</p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-white">Demo:</h2>
          <p>{demoText}</p>
        </section>

        <section>
          <h2 className="mb-3 font-semibold text-white">Links:</h2>
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-medium text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-300"
                >
                  {link.type === "github" ? (
                    <CodeBracketIcon className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ArrowTopRightOnSquareIcon
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
};

export default ProjectDetails;
