import { Container, Icon, Reveal } from '../components'
import { contact, profile, socialLinks } from '../data'

function Contact() {
  return (
    <section id="contact" className="pb-12 pt-20 sm:pb-16 sm:pt-28">
      <Container>
        <Reveal className="contact-panel relative overflow-hidden px-6 py-14 sm:px-12 sm:py-20">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="relative z-10 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="section-kicker">06 / Let&apos;s connect</p>
              <h2 className="theme-heading mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">{contact.heading}</h2>
              <p className="theme-muted mt-6 max-w-2xl text-lg leading-8">{contact.copy}</p>
              <p className="theme-subtle mt-6 flex items-center gap-2 text-sm"><Icon name="location" className="size-4" /> {profile.location}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              {socialLinks.map((link, index) => (
                <a key={link.label} className={index === 0 ? 'button-secondary' : 'button-primary'} href={link.href} target="_blank" rel="noreferrer">
                  <Icon name={link.icon} /> {index === 0 ? 'View my GitHub' : 'Message on LinkedIn'}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default Contact
