import { Container, Reveal, SectionHeading } from '../components'
import { experience } from '../data'

function Experience() {
  return (
    <section id="experience" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="03 / Experience" title="How I contribute across the delivery lifecycle." description="My experience combines implementation, validation, and the communication needed to keep software work moving." />
        </Reveal>
        <div className="relative mt-16">
          <div className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-gradient-to-b from-cyan-300/50 via-white/10 to-transparent lg:left-1/2" />
          {experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 100} className={`relative mb-10 grid gap-8 pl-14 last:mb-0 lg:grid-cols-2 lg:pl-0 ${index % 2 ? 'lg:text-left' : 'lg:text-right'}`}>
              <span className="absolute left-3 top-8 z-10 size-4 rounded-full border-4 border-[#070a10] bg-cyan-300 lg:left-1/2 lg:-translate-x-1/2" />
              <div className={`${index % 2 ? 'lg:col-start-2 lg:pl-14' : 'lg:pr-14'}`}>
                <article className="card p-7 sm:p-8">
                  <p className="section-kicker">{item.eyebrow}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{item.description}</p>
                  <ul className={`mt-6 flex flex-wrap gap-2 ${index % 2 ? '' : 'lg:justify-end'}`}>
                    {item.points.map((point) => <li key={point} className="pill">{point}</li>)}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Experience
