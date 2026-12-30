import { Link } from '../lib/router'
import Container from './Container'
import Icon from './Icon'

function CtaBanner() {
  return (
    <section className="cta">
      <Container>
        <h2>Let’s work together<span className="accent">.</span></h2>
        <Link to="/contact" className="btn btn-ink">Get in touch <Icon name="diagonal" /></Link>
      </Container>
    </section>
  )
}

export default CtaBanner
