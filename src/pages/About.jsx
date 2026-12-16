import aboutPhoto from '../assets/about-photo.jpg'
import SocialLinks, { SOCIAL_LINKS } from '../components/SocialLinks'

const TECH_STACK = [
  { label: 'JS', className: 'badge-js' },
  { label: 'Py', className: 'badge-python' },
  { label: '⚛', className: 'badge-react' },
  { label: 'SQL', className: 'badge-sql' },
  { label: 'HTML5', className: 'badge-html' },
]

const EQUIPMENT = [
  { label: 'Canva', className: 'badge-canva' },
  { label: 'Figma', className: 'badge-figma' },
  { label: 'Ai', className: 'badge-ai' },
  { label: 'Ps', className: 'badge-ps' },
  { label: '</>', className: 'badge-vscode' },
  { label: 'Pg', className: 'badge-postgres' },
]

const EXPERIENCE = [
  {
    role: 'Project Control (ZTE XL SMART PROJECT)',
    company: 'Putra Arga Binangun',
    period: 'Mei 2025 – Present',
    points: [
      'Prepare routine reports (daily, weekly, and monthly) for project management and stakeholders.',
      'Assist with the evaluation of changes to the scope of work (change orders).',
      'Monitor and evaluate work progress in the field, and compare actual results with plans.',
    ],
  },
  {
    role: 'Quality Assurance Engineer',
    company: 'Cakap (Cerdas Digital Nusantara)',
    period: 'Oct 2024 - March 2025',
    points: [
      'Create a suite of test cases and performing application testing and its interfaces',
      'Identify software failure points, analyze, and report them to the development team for resolution in all phases of the software development life-cycle.',
      'Design test cases (test conditions, test scripts, actions, input data and expected results) on Mobile (Android/IOS) / Web and development to ensure all information systems meet minimum company standards and end-user requirements.',
    ],
  },
  {
    role: 'Wordpress Developer',
    company: 'Cakap (Cerdas Digital Nusantara)',
    period: 'Sep 2024 - Oct 2024',
    points: [
      'Design, develop, and maintain responsive WordPress websites',
      'Optimize website performance and security',
      'Test and troubleshoot websites to ensuring adherence to standards',
    ],
  },
  {
    role: 'UI/UX Design Mastery',
    company: 'Impactbyte Teknologi Edukasi (Skilvul) — Remote',
    period: 'Aug 2022 - Dec 2022',
    points: [
      'Completed a UI/UX design course using the design system method',
      'Designing e-learning based projects, conducting user research, pain points, how might we and developing wireframes and making prototyping',
      'collaborate as a team to complete partner challenges, create components in system design, compile UI design and high-fidelity and perform usability testing for final stage testing',
    ],
  },
  {
    role: 'Front-End Engineering',
    company: 'Ruang Raya Indonesia (Ruangguru) — Remote',
    period: 'Feb 2022 - Jul 2022',
    points: [
      'Used jira to do project management tools',
      'Collaborate using git workflow and github',
      'Development of educational-based web applications to complete the final project with React JS',
    ],
  },
]

function BadgeGroup({ items }) {
  return (
    <div className="badge-group">
      {items.map((item) => (
        <span key={item.label} className={`badge ${item.className}`} title={item.label}>
          {item.label}
        </span>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section className="about container">
      <div className="about-intro">
        <div className="about-photo-wrap">
          <img src={aboutPhoto} alt="Muhammad Ilham Rasyid" className="about-photo" loading="lazy" />
        </div>
        <div className="about-text">
          <h1 className="section-title about-title">About</h1>
          <h2 className="about-name">Muhammad Ilham Rasyid</h2>
          <p className="about-bio">
            I am a graduate of Gunadarma University majoring in informatics. I have studied many
            modern technologies, especially in the field of web developer and QA Engineer. Have
            experience testing cases on Mobile platforms (Android / iOS) and Web to ensure quality
            in accordance with company standards and user needs. I am motivated to continue
            learning and digging deeper into the latest technology trends, especially in the realm
            of QA Engineer
          </p>
          <p className="about-bio">On this web, I will actively add collections to some of my projects.</p>
        </div>
      </div>

      <div className="about-tools">
        <div className="tool-column">
          <h2 className="tool-title">Let's Collaborate! 🔥</h2>
          <SocialLinks links={SOCIAL_LINKS.slice(0, 3)} size={46} />
        </div>
        <div className="tool-column">
          <h2 className="tool-title">Tech Stack ⚡</h2>
          <BadgeGroup items={TECH_STACK} />
        </div>
        <div className="tool-column">
          <h2 className="tool-title">Commonly used equipment</h2>
          <BadgeGroup items={EQUIPMENT} />
        </div>
      </div>

      <div className="experience">
        <h1 className="section-title experience-title">My Experience</h1>
        <div className="experience-list">
          {EXPERIENCE.map((job) => (
            <article key={job.role} className="experience-item">
              <h2 className="experience-role">{job.role}</h2>
              <p className="experience-company">{job.company}</p>
              <p className="experience-period">{job.period}</p>
              <ul className="experience-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
