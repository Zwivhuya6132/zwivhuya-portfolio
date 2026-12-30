function Timeline({ items, detailed }) {
  return <div className="timeline">
    {items.map(item => (
      <article key={item.company}>
        <span className="eyebrow">{item.period || 'Training'}</span>
        <div>
          <h3>{item.role}</h3>
          <p className="company">{item.company}</p>
        </div>
        <div className="prose">
          <p>{item.summary}</p>
          {detailed && <>
            {item.points && <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>}
            <div className="tags">{item.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>
          </>}
        </div>
      </article>
    ))}
  </div>
}

export default Timeline
