import { Link } from '../lib/router'
import Container from './Container'
import Icon from './Icon'
import Reveal from './Reveal'

function CtaBanner({ title = 'Let’s build something dependable.', copy = 'I’m open to conversations about software development, test engineering, and meaningful digital work.' }) {
  return (
    <section className="pb-20 pt-8 sm:pb-28">
      <Container>
        <Reveal className="cta-banner">
          <div>
            <p className="section-kicker">Start a conversation</p>
            <h2 className="theme-heading mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h2>
            <p className="theme-muted mt-4 max-w-xl leading-7">{copy}</p>
          </div>
          <Link className="button-primary shrink-0" to="/contact">Contact me <Icon name="arrow" /></Link>
        </Reveal>
      </Container>
    </section>
  )
}

export default CtaBanner
