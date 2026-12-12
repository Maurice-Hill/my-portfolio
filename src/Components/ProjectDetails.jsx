function ProjectDetails({ project }) {
  if (!project) return null;

  const { caseStudy } = project;
  const sections = [
    { label: "01 / Problem", text: caseStudy.problem },
    { label: "02 / Approach", text: caseStudy.approach },
    { label: "03 / The hard part", text: caseStudy.hardPart },
    { label: "04 / Result", text: caseStudy.result },
  ];

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="w-full pb-16"
    >
      <div className="max-w-[75rem] mx-auto px-6">
        <div className=" border-neutral/15 pt-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h2
              id={`project-${project.slug}`}
              className="font-headline font-bold text-h4 text-neutral leading-tight"
            >
              <span className="tabular-nums text-neutral/50 mr-2">
                {project.index}
              </span>
              {project.name}
            </h2>

            {(project.live || project.github) && (
              <div className="flex items-center gap-5 shrink-0 font-body font-semibold text-body">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral underline underline-offset-4 hover:text-neutral/70 transition-colors"
                  >
                    Live
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral/75 hover:text-neutral transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4  py-4 font-body text-body">
            <div>
              <dt className="text-xs uppercase tracking-wide text-neutral/55">
                Type
              </dt>
              <dd className="font-semibold text-neutral mt-1">
                {project.type}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-neutral/55">
                Status
              </dt>
              <dd className="font-semibold text-neutral mt-1">
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-neutral/55">
                Stack
              </dt>
              <dd className="font-semibold text-neutral mt-1">
                {project.stack.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-neutral/55">
                Primary Challenge
              </dt>
              <dd className="font-semibold text-neutral mt-1">
                {project.constraint}
              </dd>
            </div>
          </dl>

          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral/15 bg-neutral/5">
            <img
              src={project.image}
              alt={project.alt}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {sections.map(({ label, text }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <h3 className="font-mono text-xs text-neutral/50 uppercase tracking-wider">
                  {label}
                </h3>
                <p className="font-body font-normal text-body text-neutral/80 leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectDetails;
