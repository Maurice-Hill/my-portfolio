import { useState } from "react";
import Header from "./Components/Header.jsx";
import ProjectTrack from "./Components/ProjectTrack.jsx";
import ProjectDetails from "./Components/ProjectDetails.jsx";
import projects from "./Data/projects.js";

function App() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selectedProject =
    projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  return (
    <div id="top" className="min-h-screen bg-bg text-neutral">
      <Header onReset={() => setSelectedSlug(projects[0].slug)} />

      <main>
        <section className="max-w-[75rem] mx-auto px-6 pt-10">
          <h1 className="font-headline font-bold text-h4 text-neutral max-w-[26ch] leading-snug">
            Front-end sites for local service businesses.
          </h1>
        </section>

        <ProjectTrack
          projects={projects}
          selectedSlug={selectedSlug}
          onSelect={setSelectedSlug}
        />

        <ProjectDetails project={selectedProject} />
      </main>

      <footer className="border-t border-neutral/15 py-10">
        <div className="max-w-[75rem] mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-body text-body">
          <p className="font-semibold text-neutral/80 max-w-[48ch]">
            Have a web project in mind? Tell me what you are building and I will reply within 24 hours with an honest take on scope, timeline, and a fixed price.
          </p>
          <a
            href="mailto:tomarionhill@gmail.com"
            className="font-headline font-bold text-neutral underline underline-offset-4 shrink-0"
          >
            tomarionhill@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
