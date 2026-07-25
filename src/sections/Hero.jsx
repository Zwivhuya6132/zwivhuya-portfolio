import { Container, Icon, Reveal } from '../components'
import { profile, socialLinks } from '../data'

function Hero() {
  return (
    <section id="home" className="hero-section relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="hero-orb absolute -right-48 top-24 size-[32rem] rounded-full" />
      <Container className="relative z-10 py-20 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <p className="section-kicker">Hi, I&apos;m Zwivhuya.</p>
            </Reveal>
            <Reveal delay={70}>
              <h1 className="theme-heading mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                I turn ideas into <span className="gradient-text">reliable experiences.</span>
              </h1>
            </Reveal>
            <Reveal delay={130}>
              <div className="role-lockup mt-7" aria-label={profile.title}>
                <span>Software Developer</span>
                <i aria-hidden="true">|</i>
                <span>Test Engineer</span>
              </div>
            </Reveal>
            <Reveal delay={190}>
              <p className="theme-muted mt-7 max-w-2xl text-lg leading-8 sm:text-xl">{profile.introduction}</p>
            </Reveal>
            <Reveal delay={250} className="mt-9 flex flex-wrap gap-3">
              <a className="button-primary" href="#projects">View my work <Icon name="arrow" /></a>
              <a className="button-secondary" href="Zwivhuya-Davhana-CV.txt" download>
                Download CV <Icon name="download" />
              </a>
              <a className="button-ghost" href="#contact">Contact me</a>
            </Reveal>
            <Reveal delay={310} className="mt-8 flex items-center gap-3">
              {socialLinks.map((link) => (
                <a key={link.label} className="social-button" href={link.href} target="_blank" rel="noreferrer" aria-label={`Visit ${link.label}`}>
                  <Icon name={link.icon} />
                </a>
              ))}
              <span className="theme-subtle ml-2 flex items-center gap-2 text-sm">
                <Icon name="location" className="size-4" /> {profile.location}
              </span>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative mx-auto w-full max-w-sm lg:ml-auto">
            <div className="profile-placeholder" role="img" aria-label="Profile image placeholder for Zwivhuya Davhana">
              <div className="profile-rings" />
              <span>{profile.initials}</span>
              <p>Profile photo<br />coming soon</p>
            </div>
            <div className="availability-card">
              <span className="status-dot" />
              <div className="min-w-0">
                <strong>Software Developer &amp; Test Engineer</strong>
                <small>{profile.currentRole} at {profile.currentCompany}</small>
                <div className="profile-badges">
                  <span>Software Developer</span>
                  <span>Test Engineer</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default Hero
