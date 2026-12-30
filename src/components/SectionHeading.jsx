import { Link } from '../lib/router'
import Icon from './Icon'

function SectionHeading({ title, link, action }) {
  return <div className="section-head">
    <h2>{title}<span className="accent">.</span></h2>
    {link && <Link to={link} className="text-link">{action} <Icon name="arrow" /></Link>}
  </div>
}

export default SectionHeading
