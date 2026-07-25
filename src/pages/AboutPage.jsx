import { Container, CtaBanner, PageHero, Reveal, SectionHeading, Seo, Timeline } from '../components'
import { experience, profile, strengths, values } from '../data'

function AboutPage() {
  return (
    <>
      <Seo title="About" description="Learn about Zwivhuya Davhana’s professional story, values, strengths, and journey across software development and test engineering." />
      <PageHero eyebrow="About me" title="I care about what we build—and whether people can rely on it." description="My perspective combines development curiosity, testing discipline, and an understanding of the business context around software." />
      <section className="section-space">
        <Container className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><div className="about-photo" role="img" aria-label="Professional photo placeholder for Zwivhuya Davhana"><span>{profile.initials}</span><small>Professional photo placeholder</small></div></Reveal>
          <Reveal delay={80}>
            <p className="section-kicker">My story</p>
            <h2 className="theme-heading mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">From business thinking to full-stack development and software quality.</h2>
            <div className="theme-muted mt-7 space-y-5 text-lg leading-8">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p>Today, I test gaming products against technical and regulatory requirements at Gaming Laboratories International, while continuing to grow as a software developer.</p></div>
          </Reveal>
        </Container>
      </section>
      <section className="section-space section-tint">
        <Container>
          <Reveal><SectionHeading eyebrow="Mission & values" title="Work that earns trust through clarity and care." description="These principles shape how I collaborate, make decisions, and measure good work." /></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">{values.map((value, index) => <Reveal key={value.title} delay={index * 60} className="value-card"><span>0{index + 1}</span><h3>{value.title}</h3><p>{value.copy}</p></Reveal>)}</div>
        </Container>
      </section>
      <section className="section-space">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal><SectionHeading eyebrow="Working style" title="Structured, collaborative, and grounded in the user." description="I like clear expectations, useful feedback, and enough curiosity to challenge the first answer." /></Reveal>
          <div className="grid gap-3">{strengths.map((strength, index) => <Reveal key={strength} delay={index * 50} className="strength-row"><span>✓</span>{strength}</Reveal>)}</div>
        </Container>
      </section>
      <section className="section-space section-tint">
        <Container><Reveal><SectionHeading eyebrow="Journey" title="The path so far." /></Reveal><div className="mt-14"><Timeline items={experience} /></div></Container>
      </section>
      <CtaBanner title="Looking for someone who sees both code and quality?" />
    </>
  )
}

export default AboutPage
