import { useRef, useState } from 'react'
import Icon from './Icon'
import ProjectArtwork from './ProjectArtwork'
import Reveal from './Reveal'
import ScreenshotGallery, { Screenshot } from './ScreenshotGallery'

function ProjectCard({ project, showScreenshot = false }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)
  const { id, title, type, role, description, tags, contribution, check, link, screens } = project

  function showDetails() {
    setOpen(true)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <Reveal as="article" className="project">
      <button className="project-open" onClick={showDetails} type="button" aria-haspopup="dialog">
        {showScreenshot
          ? <span className={`cover shot-cover cover-${id}`}><Screenshot screen={screens[0]} cover /></span>
          : <span className="cover"><ProjectArtwork id={id} /></span>}
        <span className="project-name">{title}<Icon name="diagonal" /></span>
        <span className="project-type">{type}
          <span className="shot-count"><Icon name="gallery" className="size-4" />
            {screens.length}<span className="sr-only">{screens.length === 1 ? ' screenshot' : ' screenshots'}</span>
          </span>
        </span>
      </button>
      <dialog ref={dialog} className="project-dialog" aria-labelledby={id + '-title'}
        onClose={event => { if (event.target === dialog.current) setOpen(false) }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="dialog-inner">
          <button type="button" className="icon-btn dialog-close" onClick={() => dialog.current.close()} aria-label="Close project">
            <Icon name="close" />
          </button>
          <p className="eyebrow">{role}</p>
          <h2 id={id + '-title'}>{title}</h2>
          <div className="project-detail">
            {open && <ScreenshotGallery project={project} dialog={dialog} />}
            <div className="project-copy">
              <p>{description}</p>
              <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <h3>My contribution</h3>
              <p>{contribution}</p>
              <h3>What I check</h3>
              <p>{check}</p>
              {link && <a className="text-link" href={link.href} target="_blank" rel="noreferrer">{link.label} <Icon name="diagonal" /></a>}
            </div>
          </div>
        </div>
      </dialog>
    </Reveal>
  )
}

export default ProjectCard
