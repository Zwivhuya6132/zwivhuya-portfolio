import Container from './Container'
import Reveal from './Reveal'

function PageHero({ eyebrow, title, description, aside }) {
  return (
    <header className="page-hero">
      <div className="page-hero-grid" />
      <Container className="relative z-10 grid items-end gap-10 py-20 lg:grid-cols-[1fr_auto] lg:py-28">
        <Reveal className="max-w-4xl">
          <p className="section-kicker">{eyebrow}</p>
          <h1 className="theme-heading mt-5 text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="theme-muted mt-7 max-w-2xl text-lg leading-8 sm:text-xl">{description}</p>
        </Reveal>
        {aside && <Reveal delay={100}>{aside}</Reveal>}
      </Container>
    </header>
  )
}

export default PageHero
