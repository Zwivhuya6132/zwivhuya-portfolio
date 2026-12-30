import { profile, socialLinks } from '../data'
import { Link } from '../lib/router'
import Icon from './Icon'

export function Brand() {
  return <Link to="/" className="brand" aria-label={'ZD. ' + profile.name + ' home'}>ZD<span>.</span></Link>
}

export function DownloadCV({ className = 'btn btn-line' }) {
  return <a className={className} href={import.meta.env.BASE_URL + profile.cv} download>
    Download CV <Icon name="download" />
  </a>
}

export function Socials() {
  return <div className="socials">
    {socialLinks.map(link => (
      <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
        <Icon name={link.icon} /> {link.label} <Icon name="diagonal" className="size-4" />
      </a>
    ))}
  </div>
}
