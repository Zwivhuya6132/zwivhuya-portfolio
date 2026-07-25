import { Container, Reveal, SectionHeading } from '../components'
import { certifications } from '../data'

function Certifications() {
  return (
    <section id="certifications" className="section-space">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="05 / Certifications" title="Always learning. Always sharpening the craft." description="Verified credentials can be added here as they are completed, keeping this portfolio accurate and current." />
          </Reveal>
          <div className="space-y-4">
            {certifications.map((item, index) => (
              <Reveal key={item.title} delay={index * 100} className="card flex gap-5 p-6 sm:p-8">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-violet-300/20 bg-violet-300/10 text-lg text-violet-200">✓</span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-slate-500">{item.label}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Certifications
