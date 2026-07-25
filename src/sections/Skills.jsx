import { Container, Reveal, SectionHeading } from '../components'
import { skillGroups } from '../data'

function Skills() {
  return (
    <section id="skills" className="section-space section-tint">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="02 / Skills" title="A balanced toolkit for building and validating software." description="The practical capabilities I use to move work from an idea to a dependable release." />
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 90} className="card h-full p-7 sm:p-8">
              <span className="section-kicker">0{index + 1}</span>
              <h3 className="theme-heading mt-6 text-xl font-semibold">{group.title}</h3>
              <p className="theme-muted mt-3 leading-7">{group.description}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {group.skills.map((skill) => <li key={skill} className="pill">{skill}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Skills
