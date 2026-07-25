import Reveal from './Reveal'

function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal delay={delay} className="project-card group">
      <div className="project-visual" aria-hidden="true">
        <span>{project.number}</span>
        <div className="project-window"><i /><i /><i /></div>
      </div>
      <div className="p-7 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <p className="section-kicker">{project.type}</p>
          <span className="status-badge">{project.status}</span>
        </div>
        <h3 className="theme-heading mt-5 text-2xl font-semibold">{project.title}</h3>
        <p className="theme-muted mt-4 leading-7">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="pill">{tag}</span>)}</div>
      </div>
    </Reveal>
  )
}

export default ProjectCard
