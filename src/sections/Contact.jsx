import { ArrowIcon, Container, Reveal } from '../components'
import { socialLinks } from '../data'

function Contact() {
  return (
    <section id="contact" className="pb-10 pt-16 sm:pb-16 sm:pt-24">
      <Container>
        <Reveal className="contact-panel relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="section-kicker">06 / Contact</p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">Let&apos;s build something dependable.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-400">I&apos;m open to software development and test engineering opportunities where quality, collaboration, and meaningful problem-solving matter.</p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              {socialLinks.map((link) => (
                <a key={link.label} className="button-primary" href={link.href} target="_blank" rel="noreferrer">
                  Connect on {link.label}
                  <ArrowIcon className="size-5 -rotate-45" />
                </a>
              ))}
              <a className="button-ghost" href="#home">Back to the top</a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default Contact
