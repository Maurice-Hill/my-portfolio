function ProjectTrack({ projects, selectedSlug, onSelect }) {
  return (
    <section aria-label="Selected work" className="w-full py-12">
      <div className="max-w-[75rem] mx-auto px-6">
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4">
          {projects.map((project) => {
            const active = project.slug === selectedSlug;

            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => onSelect(project.slug)}
                aria-pressed={active}
                className={`group shrink-0 snap-start w-[82vw] sm:w-[24rem] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral rounded-2xl transition-opacity ${
                  selectedSlug && !active ? "opacity-60 hover:opacity-100" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 mb-2">
                    <span className="font-mono font-bold text-md text-neutral tabular-nums">
                    {project.index} — {project.name}
                  </span>
                  <span className="font-body font-mono text-xs text-neutral/60 shrink-0">
                    {project.status}
                  </span>
                </div>

                <div
                  className={`aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-neutral/5 ${
                    active ? "border-neutral" : "border-neutral/15 group-hover:border-neutral/40"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProjectTrack;
