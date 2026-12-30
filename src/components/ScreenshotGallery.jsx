import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

export function Screenshot({ screen, cover = false }) {
  return (
    <span className={`screenshot ${screen.file === 'mothokwa.webp' ? 'homepage-frame' : ''}`}>
      <img key={screen.file} src={import.meta.env.BASE_URL + 'images/projects/' + screen.file}
        onLoad={({ currentTarget: image }) => image.style.setProperty('--aspect', image.naturalWidth / image.naturalHeight)}
        alt={cover ? '' : screen.alt} loading={cover ? 'lazy' : 'eager'} decoding="async" />
    </span>
  )
}

function ScreenshotGallery({ project, dialog }) {
  const { screens, screenshotNote, title } = project
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const viewer = useRef(null)
  const touch = useRef(null)
  const viewport = useRef(null)
  const current = screens[index]
  const count = screens.length

  function step(direction) {
    viewport.current?.scrollTo(0, 0)
    setIndex(i => (i + direction + count) % count)
    setZoomed(false)
  }

  useEffect(() => {
    if (count < 2) return
    const container = dialog.current
    function move(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    container.addEventListener('keydown', move)
    return () => container.removeEventListener('keydown', move)
  }, [count, dialog])

  const swipe = {
    onTouchStart(event) {
      touch.current = event.touches.length === 1 && !zoomed ? event.touches[0] : null
    },
    onTouchCancel() { touch.current = null },
    onTouchEnd(event) {
      if (!touch.current || count < 2) return
      const dx = event.changedTouches[0].clientX - touch.current.clientX
      const dy = event.changedTouches[0].clientY - touch.current.clientY
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) step(dx < 0 ? 1 : -1)
      touch.current = null
    },
  }

  const controls = count > 1 && (
    <div className="stepper">
      <button type="button" className="icon-btn" aria-label="Previous screenshot" onClick={() => step(-1)}>
        <Icon name="previous" />
      </button>
      <span>{index + 1} / {count}</span>
      <button type="button" className="icon-btn" aria-label="Next screenshot" onClick={() => step(1)}>
        <Icon name="next" />
      </button>
    </div>
  )

  return (
    <div className={`gallery gallery-${project.id}`}>
      <button className="gallery-stage" type="button" aria-label="Enlarge screenshot" aria-description={current.alt} aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()} {...swipe}>
        <Screenshot screen={current} />
        <span className="expand-shot"><Icon name="expand" className="size-4" /></span>
      </button>
      <div className="gallery-bar">
        <div aria-live="polite">
          <strong>{current.label}</strong>
          {screenshotNote && <small>{screenshotNote}</small>}
        </div>
        {controls}
      </div>
      <dialog ref={viewer} className="viewer" aria-label={title + ' screenshots'} onClose={() => setZoomed(false)}>
        <div className="viewer-inner">
          <div className="viewer-toolbar">
            <span aria-live="polite">{title} · {current.label}</span>
            <button className="icon-btn" type="button" aria-label={zoomed ? 'Fit to screen' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}>
              <Icon name={zoomed ? 'minus' : 'plus'} />
            </button>
            <button className="icon-btn" type="button" aria-label="Close screenshots" onClick={() => viewer.current.close()}>
              <Icon name="close" />
            </button>
          </div>
          <div className={`viewer-stage${zoomed ? ' zoomed' : ''}`} ref={viewport} {...swipe}>
            <button type="button" aria-description={current.alt} aria-label={zoomed ? 'Reduce image' : 'Magnify image'} onClick={() => setZoomed(!zoomed)}>
              <Screenshot screen={current} />
            </button>
          </div>
          <div className="viewer-bottom">{controls}</div>
        </div>
      </dialog>
    </div>
  )
}

export default ScreenshotGallery
