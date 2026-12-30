import { useRef } from 'react'
import Icon from './Icon'
import ProjectArtwork from './ProjectArtwork'
import Reveal from './Reveal'

function ProjectCard({ project }) {
  const dialog = useRef(null)
  const { id, title, type, role, description, tags, contribution, check, link } = project

  function showDetails() {
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <Reveal as="article" className="project">
      <button className="project-open" onClick={showDetails} type="button" aria-haspopup="dialog">
        <span className="cover"><ProjectArtwork id={id} /></span>
        <span className="project-name">{title}<Icon name="diagonal" /></span>
        <span className="project-type">{type}</span>
      </button>
      <dialog ref={dialog} aria-labelledby={id + '-title'} onClick={event => {
        if (event.target === dialog.current) dialog.current.close()
      }}>
        <div className="dialog-inner">
          <button type="button" className="icon-btn dialog-close" onClick={() => dialog.current.close()} aria-label="Close project">
            <Icon name="close" />
          </button>
          <p className="eyebrow">{role}</p>
          <h2 id={id + '-title'}>{title}</h2>
          <p className="lead">{description}</p>
          <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <h3>My contribution</h3>
          <p>{contribution}</p>
          <h3>What I check</h3>
          <p>{check}</p>
          {link && <a className="text-link" href={link.href} target="_blank" rel="noreferrer">{link.label} <Icon name="diagonal" /></a>}
        </div>
      </dialog>
    </Reveal>
  )
}

export default ProjectCard
