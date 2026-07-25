import { useMemo, useState } from 'react'
import { Container, CtaBanner, Icon, PageHero, Reveal, Seo } from '../components'
import { projects } from '../data'

const filters = ['All', 'Web', 'Testing', 'Java', 'React', 'PHP']

function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesFilter = filter === 'All' || project.categories.includes(filter)
    const haystack = `${project.title} ${project.description} ${project.tags.join(' ')}`.toLowerCase()
    return matchesFilter && haystack.includes(query.toLowerCase().trim())
  }), [filter, query])

  return (
    <>
      <Seo title="Projects" description="Explore software development and quality engineering projects by Zwivhuya Davhana." />
      <PageHero eyebrow="Selected work" title="Projects shaped by practical problems." description="A growing collection of products I have built, tested, or helped improve—with honest context about my contribution." aside={<div className="page-count"><strong>{projects.length}</strong><span>documented projects</span></div>} />
      <section className="pb-28">
        <Container>
          <div className="project-toolbar">
            <label className="project-search"><span className="sr-only">Search projects</span><Icon name="search" className="size-4" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technology" /></label>
            <div className="filter-list" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 60} className="project-detail-card">
                <div className="project-visual" aria-hidden="true"><span>{project.number}</span><div className="project-window"><i /><i /><i /></div></div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3"><p className="section-kicker">{project.type}</p><span className="status-badge">{project.status}</span></div>
                  <h2 className="theme-heading mt-5 text-2xl font-semibold">{project.title}</h2>
                  <p className="theme-muted mt-4 leading-7">{project.description}</p>
                  <div className="mt-6"><h3 className="detail-label">Key features</h3><ul className="theme-muted mt-3 grid gap-2 text-sm">{project.features.map((feature) => <li key={feature} className="bullet-item">{feature}</li>)}</ul></div>
                  <div className="mt-6"><h3 className="detail-label">What I learned</h3><p className="theme-muted mt-3 text-sm leading-7">{project.lessons}</p></div>
                  <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span className="pill" key={tag}>{tag}</span>)}</div>
                  <div className="mt-7 flex gap-3"><span className="project-link is-disabled" aria-label="GitHub repository not publicly available"><Icon name="github" />GitHub unavailable</span><span className="project-link is-disabled" aria-label="Live demo not currently available"><Icon name="external" />Demo unavailable</span></div>
                </div>
              </Reveal>
            ))}
          </div>
          {visibleProjects.length === 0 && <div className="empty-state"><h2>No matching projects</h2><p>Try a different search term or filter.</p></div>}
        </Container>
      </section>
      <CtaBanner title="Have a project that needs both building and quality thinking?" />
    </>
  )
}

export default ProjectsPage
