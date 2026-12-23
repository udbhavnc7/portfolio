import BackLink from "../components/BackLink";
import {
  ProjectFilters,
  ProjectsGrid,
  useProjectFilters,
} from "../components/Projects";

export default function ProjectsPage() {
  const { categories, active, setActive, filtered } = useProjectFilters();

  return (
    <main className="px-6 pb-10 pt-32 md:px-16">
      <div className="mx-auto max-w-7xl">
        <BackLink />

        <div className="mt-10">
          <span className="eyebrow">Selected Work</span>
          <h1 className="section-title mt-3 text-4xl md:text-5xl">Featured Projects</h1>
          <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[var(--t-muted)]">
            AI-powered applications, assistive technology and full-stack products — built
            end-to-end and deployed.
          </p>
        </div>

        <div className="mt-8">
          <ProjectFilters value={active} onChange={setActive} options={categories} />
        </div>

        <div className="mt-14">
          <ProjectsGrid items={filtered} />
        </div>
      </div>
    </main>
  );
}
