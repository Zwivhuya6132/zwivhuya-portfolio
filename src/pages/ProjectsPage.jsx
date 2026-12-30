import { useState } from 'react'
import { Container, CtaBanner, Icon, PageHero, ProjectCard, Seo } from '../components'
import { projects } from '../data'

const filters = ['All', ...new Set(projects.flatMap(item => item.categories))]

function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const visible = projects.filter(project => {
    const matches = filter === 'All' || project.categories.includes(filter)
    const text = [project.title, project.type, project.role, project.description, project.contribution, ...project.tags].join(' ')
    return matches && text.toLowerCase().includes(query.toLowerCase().trim())
  })

  return (
    <>
      <Seo title="Projects" description="Explore my work on online stores, rental apps, business tools and candidate assessments." />
      <PageHero title="Projects" description="Explore the screens, see what I built and find out how I test it." />
      <Container className="project-index">
        <div className="project-toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <label className="search">
            <span className="sr-only">Search projects or technologies</span>
            <Icon name="search" />
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects or technologies" />
          </label>
        </div>
        <p className="sr-only" role="status">{visible.length} matching projects</p>
        <div className="project-grid">
          {visible.map(project => <ProjectCard key={project.id} project={project} showScreenshot />)}
        </div>
        {!visible.length && (
          <div className="empty">
            <h2>No matching projects</h2>
            <button type="button" className="btn btn-line" onClick={() => { setFilter('All'); setQuery('') }}>Clear filters</button>
          </div>
        )}
      </Container>
      <CtaBanner />
    </>
  )
}

export default ProjectsPage
