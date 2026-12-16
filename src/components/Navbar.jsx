import { useEffect, useState } from 'react'
import { MenuIcon, CloseIcon } from './Icons'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Project Page' },
  { id: 'about', label: 'About' },
]

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const go = (id) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="brand" onClick={() => go('home')} aria-label="Back to home">
          M Ilham Rasyid
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {LINKS.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${activePage === link.id ? 'active' : ''}`}
              onClick={() => go(link.id)}
              aria-current={activePage === link.id ? 'page' : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}
