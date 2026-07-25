import { ArrowIcon, Container, Reveal, SectionHeading } from '../components'
import { projects } from '../data'

function Projects() {
  return (
    <section id="projects" className="section-space border-y border-white/6 bg-white/[0.015]">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="04 / Projects" title="Selected work and active explorations." description="A growing record of projects that demonstrate how I think, build, test, and improve." />
        </Reveal>
        <div className="mt-14 space-y-4">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <article className="project-row group">
                <div className="flex items-start gap-5 sm:gap-8">
                  <span className="font-mono text-xs text-cyan-300">{project.number}</span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">{project.type}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white transition-colors group-hover:text-cyan-200 sm:text-3xl">{project.title}</h3>
                  </div>
                </div>
                <div className="mt-7 lg:mt-0">
                  <p className="max-w-2xl leading-7 text-slate-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="pill">{tag}</span>)}
                  </div>
                </div>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="mt-7 grid size-12 place-items-center rounded-full border border-white/10 text-slate-300 transition-all group-hover:border-cyan-200/40 group-hover:bg-cyan-300/10 group-hover:text-cyan-200 lg:mt-0">
                    <ArrowIcon className="size-5 -rotate-45" />
                  </a>
                ) : <span className="mt-7 font-mono text-xs uppercase tracking-widest text-slate-600 lg:mt-0">Soon</span>}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Projects
