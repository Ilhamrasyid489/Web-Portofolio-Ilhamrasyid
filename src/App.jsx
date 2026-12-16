import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'

const PAGES = ['home', 'projects', 'about']

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  return PAGES.includes(hash) ? hash : 'home'
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash)

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (next) => {
    if (next === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = next
  }

  return (
    <div className="app">
      <Navbar activePage={page} onNavigate={navigate} />
      <main key={page} className="page-transition">
        {page === 'home' && <Home />}
        {page === 'projects' && <Projects />}
        {page === 'about' && <About />}
      </main>
      <Footer />
    </div>
  )
}
