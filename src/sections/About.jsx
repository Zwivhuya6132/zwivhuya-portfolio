import { Container, Reveal, SectionHeading } from '../components'

function About() {
  return (
    <section id="about" className="section-space">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="01 / About" title="Engineering with both sides of the product in mind." />
          </Reveal>
          <Reveal delay={120} className="lg:pt-10">
            <p className="text-pretty text-2xl leading-relaxed font-light text-slate-200 sm:text-3xl">
              I bring a developer&apos;s curiosity and a tester&apos;s discipline to every challenge.
            </p>
            <div className="mt-8 grid gap-6 text-base leading-8 text-slate-400 sm:grid-cols-2">
              <p>My work sits at the intersection of thoughtful implementation and dependable quality. I enjoy turning complex requirements into clear, maintainable software.</p>
              <p>I care about how a product feels, how it behaves under pressure, and how confidently a team can evolve it. That perspective helps me build with fewer surprises.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {['Curious thinker', 'Detail oriented', 'Quality driven', 'Team focused'].map((trait) => (
                <span key={trait} className="pill">{trait}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default About
