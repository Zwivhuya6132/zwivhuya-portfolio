import { Container, Reveal, SectionHeading } from '../components'
import { highlights, profile } from '../data'

function About() {
  return (
    <section id="about" className="section-space">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="01 / About" title="Development thinking, testing discipline, and a business-aware perspective." />
          </Reveal>
          <Reveal delay={100} className="lg:pt-9">
            <p className="theme-heading text-pretty text-2xl leading-relaxed font-medium sm:text-3xl">
              I care about building the right thing—and making sure it works the way people expect.
            </p>
            <div className="theme-muted mt-8 grid gap-6 text-base leading-8 sm:grid-cols-2">
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 80} className="stat-card">
              <strong>{item.value}</strong>
              <div><p>{item.label}</p><span>{item.detail}</span></div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default About
