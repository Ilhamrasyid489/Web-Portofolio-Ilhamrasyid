import amartha from '../assets/amartha.jpg'
import belajarSenang from '../assets/belajar-senang.jpg'
import bukadonasi from '../assets/bukadonasi.jpg'
import cpns from '../assets/cpns.jpg'
import carseken from '../assets/carseken.jpg'
import { ArrowUpRightIcon } from '../components/Icons'

const PROJECTS = [
  {
    title: 'UX Case Study Amartha : Fitur Investment Gold',
    description:
      'Pembuatan tampilan aplikasi mobile untuk layanan Gold Investment di aplikasi Amartha',
    image: amartha,
    href: 'https://medium.com/@hfzrzky489/ux-case-study-amartha-fitur-investment-gold-b8f02fceca1e',
  },
  {
    title: 'Making Online Course Applications Belajar Senang',
    description:
      'Introducing my name Muhammad Ilham Rasyid, I am currently making a first case study, which is to design an online course application in the...',
    image: belajarSenang,
    href: 'https://medium.com/@hfzrzky489/ux-case-study-amartha-fitur-investment-gold-b8f02fceca1e',
  },
  {
    title: 'Redesign Website Bukadonasi.com',
    description:
      'Redesign website bukadonasi.com dengan tampilan yang lebih segar, modern, dan responsif.',
    image: bukadonasi,
    href: 'https://www.figma.com/design/A9CXwr2FaO8Fds6tLLNqDs/Redesign-BukaDonasi?node-id=11-64&p=f&t=lUNnQhZSFMkfnr4I-0',
  },
  {
    title: 'Landing Page Pembahasan-soal-cpns',
    description:
      'Landing page pembahasan soal CPNS lengkap dengan video tutorial dan tips dari Cakap.',
    image: cpns,
    href: 'https://cakap.com/pembahasan-soal-cpns/',
  },
  {
    title: 'Desain Web Carseken.id',
    description: 'Carseken.id second-hand car buying and selling platform',
    image: carseken,
    href: 'https://carseken-react.vercel.app/',
  },
]

export default function Projects() {
  return (
    <section className="projects container">
      <header className="section-header">
        <h1 className="section-title">Project</h1>
        <p className="section-subtitle">Some of my projects</p>
      </header>

      <div className="project-grid">
        {PROJECTS.map((project) => (
          <a
            key={project.title}
            className="project-card"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
          >
            <div className="project-thumb">
              <img src={project.image} alt={project.title} loading="lazy" />
              <span className="project-open" aria-hidden="true">
                <ArrowUpRightIcon size={22} />
              </span>
            </div>
            <div className="project-body">
              <h2 className="project-name">{project.title}</h2>
              <p className="project-desc">{project.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
