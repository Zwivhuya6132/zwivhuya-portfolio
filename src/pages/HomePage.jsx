import { Container, CtaBanner, Icon, ProjectCard, Reveal, SectionHeading, Seo } from '../components'
import { certifications, highlights, profile, projects, skillGroups, socialLinks } from '../data'
import { Link } from '../lib/router'

function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <>
      <Seo />
      <section className="home-hero">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="hero-orb absolute -right-48 top-24 size-[32rem] rounded-full" />
        <Container className="relative z-10 grid min-h-[calc(100vh-5rem)] items-center gap-16 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal><p className="section-kicker">Based in {profile.location}</p></Reveal>
            <Reveal delay={60}>
              <h1 className="theme-heading mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                <span className="block text-[0.42em] font-medium tracking-[-0.02em]">Hi, I&apos;m</span>
                {profile.name}
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <div className="animated-roles mt-7" aria-label="Software Developer, Test Engineer, Problem Solver, Quality Engineer">
                {['Software Developer', 'Test Engineer', 'Problem Solver', 'Quality Engineer'].map((role, index) => <span key={role} style={{ '--role-index': index }}>{role}</span>)}
              </div>
            </Reveal>
            <Reveal delay={180}><p className="theme-muted mt-7 max-w-2xl text-lg leading-8 sm:text-xl">{profile.introduction}</p></Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
              <Link className="button-primary" to="/projects">View projects <Icon name="arrow" /></Link>
              <a className="button-secondary" href="Zwivhuya-Davhana-CV.txt" download>Download CV <Icon name="download" /></a>
              <Link className="button-ghost" to="/contact">Contact me</Link>
            </Reveal>
            <Reveal delay={300} className="mt-8 flex gap-3">
              {socialLinks.map((link) => <a key={link.label} className="social-button" href={link.href} target="_blank" rel="noreferrer" aria-label={`Visit ${link.label}`}><Icon name={link.icon} /></a>)}
            </Reveal>
          </div>
          <Reveal delay={150} className="relative mx-auto w-full max-w-sm lg:ml-auto">
            <div className="profile-placeholder">
              <img
                className="profile-image"
                src={`${import.meta.env.BASE_URL}${profile.image}`}
                alt="Zwivhuya Davhana standing in a professional studio setting"
                width="1086"
                height="1450"
                fetchPriority="high"
              />
            </div>
            <div className="availability-card"><span className="status-dot" /><div><strong>Software Developer &amp; Test Engineer</strong><small>{profile.currentRole} at {profile.currentCompany}</small></div></div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal><SectionHeading eyebrow="Career highlights" title="A practical career built across code, quality, and continuous learning." /></Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{highlights.map((item, index) => <Reveal key={item.label} delay={index * 60} className="metric-card"><strong>{item.value}</strong><p>{item.label}</p><span>{item.detail}</span></Reveal>)}</div>
        </Container>
      </section>

      <section className="section-space section-tint">
        <Container>
          <Reveal><SectionHeading eyebrow="Featured work" title="Products and quality work with a clear purpose." description="Three projects that show how I approach building, testing, and useful digital experiences." /></Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">{featuredProjects.map((project, index) => <ProjectCard key={project.title} project={project} delay={index * 70} />)}</div>
          <Reveal className="mt-10"><Link className="button-secondary" to="/projects">View all projects <Icon name="arrow" /></Link></Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal><SectionHeading eyebrow="Core capabilities" title="One perspective across development and quality." description="A focused preview of the skills I bring to product teams." /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.slice(0, 2).map((group, index) => <Reveal key={group.title} delay={index * 80} className="card p-7"><h3 className="theme-heading text-xl font-semibold">{group.title}</h3><p className="theme-muted mt-3 leading-7">{group.description}</p><div className="mt-6 flex flex-wrap gap-2">{group.skills.slice(0, 7).map((skill) => <span className="pill" key={skill}>{skill}</span>)}</div></Reveal>)}
          </div>
        </Container>
      </section>

      <section hidden aria-label="Testimonials will be added when available" />

      <section className="section-space section-tint">
        <Container>
          <Reveal className="latest-cert">
            <div className="credential-check">✓</div>
            <div><p className="section-kicker">Latest certification</p><h2 className="theme-heading mt-3 text-2xl font-semibold">{certifications[0].title}</h2><p className="theme-muted mt-2">{certifications[0].issuer} · {certifications[0].date}</p></div>
            <Link className="button-secondary ml-auto" to="/certifications">View credentials <Icon name="arrow" /></Link>
          </Reveal>
        </Container>
      </section>
      <CtaBanner />
    </>
  )
}

export default HomePage
