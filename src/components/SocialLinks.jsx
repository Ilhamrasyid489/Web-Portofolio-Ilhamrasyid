import { MailIcon, GithubIcon, LinkedinIcon, InstagramIcon } from './Icons'

export const SOCIAL_LINKS = [
  {
    name: 'Email',
    href: 'mailto:ilhamrasyid489@gmail.com',
    Icon: MailIcon,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Ilhamrasyid489',
    Icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammadilhamrasyid',
    Icon: LinkedinIcon,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ilhmrasyd',
    Icon: InstagramIcon,
  },
]

export default function SocialLinks({ className = '', size = 42, links = SOCIAL_LINKS }) {
  return (
    <div className={`social-links ${className}`}>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          aria-label={name}
          title={name}
          className="social-link"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  )
}
