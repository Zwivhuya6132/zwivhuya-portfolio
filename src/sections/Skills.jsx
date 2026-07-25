import { Container, Reveal, SectionHeading } from '../components'
import { skillGroups } from '../data'

function Skills() {
  return (
    <section id="skills" className="section-space border-y border-white/6 bg-white/[0.015]">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="02 / Skills" title="A balanced toolkit for building and validating software." description="The practical capabilities I use to move work from an idea to a dependable release." />
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 90} className="card h-full p-7 sm:p-8">
              <span className="font-mono text-xs text-cyan-300">0{index + 1}</span>
              <h3 className="mt-6 text-xl font-semibold text-white">{group.title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{group.description}</p>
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
