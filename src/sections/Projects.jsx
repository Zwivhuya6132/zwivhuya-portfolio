import { Container, Reveal, SectionHeading } from '../components'
import { projects } from '../data'

function Projects() {
  return (
    <section id="projects" className="section-space section-tint">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="04 / Projects" title="Practical work, grounded in real needs." description="A selection of products I have built, tested, or helped shape—each reflecting a different part of my development and quality journey." />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 70}>
              <article className="project-card group">
                <div className="project-visual" aria-hidden="true">
                  <span>{project.number}</span>
                  <div className="project-window"><i /><i /><i /></div>
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="section-kicker">{project.type}</p>
                    <span className="status-badge">{project.status}</span>
                  </div>
                  <h3 className="theme-heading mt-5 text-2xl font-semibold">{project.title}</h3>
                  <p className="theme-muted mt-4 leading-7">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="pill">{tag}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Projects
