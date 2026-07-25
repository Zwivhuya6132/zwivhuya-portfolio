import { Container, Reveal, SectionHeading } from '../components'
import { experience } from '../data'

function Experience() {
  return (
    <section id="experience" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="03 / Experience" title="A career shaped by building, testing, and continuous learning." description="My journey has steadily connected technical development with the real-world discipline of software quality." />
        </Reveal>
        <div className="timeline mt-16">
          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delay={index * 80} className="timeline-item">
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
                <ul className="theme-muted mt-6 grid gap-3 text-sm leading-6 sm:grid-cols-2">
                  {item.points.map((point) => <li key={point} className="bullet-item">{point}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Experience
