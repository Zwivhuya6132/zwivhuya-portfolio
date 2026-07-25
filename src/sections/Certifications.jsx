import { Container, Reveal, SectionHeading } from '../components'
import { certifications, education } from '../data'

function Certifications() {
  return (
    <section id="education" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="05 / Education & certifications" title="A foundation in technology, quality, and business." description="Formal study and focused credentials give me context beyond the code—from software quality to how organisations create value." />
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="theme-subtle mb-5 font-mono text-xs uppercase tracking-[0.2em]">Education</p>
            <div className="space-y-4">
              {education.map((item, index) => (
                <Reveal key={item.qualification} delay={index * 70} className="card p-6 sm:p-7">
                  <p className="accent-text text-sm font-medium">{item.institution}</p>
                  <h3 className="theme-heading mt-2 text-lg font-semibold">{item.qualification}</h3>
                  <p className="theme-subtle mt-3 text-sm">{item.period}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <p className="theme-subtle mb-5 font-mono text-xs uppercase tracking-[0.2em]">Selected certifications</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {certifications.map((item, index) => (
                <Reveal key={item.title} delay={index * 60} className="credential-card">
                  <span className="credential-check">✓</span>
                  <p className="accent-text mt-5 text-sm font-medium">{item.issuer}</p>
                  <h3 className="theme-heading mt-2 font-semibold leading-6">{item.title}</h3>
                  <p className="theme-subtle mt-3 text-xs">{item.date}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Certifications
