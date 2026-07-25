import { Container, CtaBanner, PageHero, Reveal, SectionHeading, Seo, Timeline } from '../components'
import { experience, skillGroups } from '../data'

function ExperiencePage() {
  return (
    <>
      <Seo title="Experience" description="Zwivhuya Davhana’s experience across test engineering, software testing, systems development, and full-stack web development." />
      <PageHero eyebrow="Experience" title="Building confidence through every stage of delivery." description="My experience connects structured quality engineering, hands-on development, and clear communication with clients and teams." />
      <section className="section-space">
        <Container><Timeline items={experience} detailed /></Container>
      </section>
      <section className="section-space section-tint">
        <Container>
          <Reveal><SectionHeading eyebrow="Technical environment" title="Tools and practices behind the work." /></Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">{skillGroups.map((group, index) => <Reveal key={group.title} delay={index * 70} className="card p-7"><h3 className="theme-heading text-xl font-semibold">{group.title}</h3><p className="theme-muted mt-3 leading-7">{group.description}</p><div className="mt-6 flex flex-wrap gap-2">{group.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}</div></Reveal>)}</div>
        </Container>
      </section>
      <CtaBanner title="Need an engineer who can investigate, communicate, and deliver?" />
    </>
  )
}

export default ExperiencePage
