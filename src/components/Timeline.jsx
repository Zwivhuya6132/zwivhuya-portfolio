import Reveal from './Reveal'

function Timeline({ items, detailed = false }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <Reveal key={`${item.company}-${item.role}`} delay={index * 70} className="timeline-item">
          <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
          <article className="card p-7 sm:p-9">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="theme-heading text-xl font-semibold sm:text-2xl">{item.role}</h3>
                  {item.current && <span className="current-badge">Current</span>}
                </div>
                <p className="accent-text mt-2 font-medium">{item.company}</p>
              </div>
              <time className="theme-subtle shrink-0 font-mono text-xs uppercase tracking-wider">{item.period}</time>
            </div>
            <p className="theme-muted mt-5 max-w-3xl leading-7">{item.summary}</p>
            {detailed && <ul className="theme-muted mt-6 grid gap-3 text-sm leading-6 sm:grid-cols-2">{item.points.map((point) => <li key={point} className="bullet-item">{point}</li>)}</ul>}
            {detailed && <div className="mt-6 flex flex-wrap gap-2">{(item.technologies || ['Collaboration', 'Quality', 'Delivery']).map((tech) => <span key={tech} className="pill">{tech}</span>)}</div>}
          </article>
        </Reveal>
      ))}
    </div>
  )
}

export default Timeline
