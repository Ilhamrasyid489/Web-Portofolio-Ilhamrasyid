import SocialLinks from '../components/SocialLinks'

export default function Home() {
  return (
    <section className="home container">
      <div className="hero">
        <h1 className="hero-title">
          Hi!
          <br />
          i'm Ilham Rasyid
        </h1>
        <p className="hero-subtitle">
          I am a Front-end Developer. Enjoy collaborating and developing products together.🙌
        </p>
      </div>

      <div className="collaborate">
        <h2 className="collaborate-title">Let's Collaborate! 🔥</h2>
        <SocialLinks className="home-socials" />
      </div>

      <p className="location">Indonesia.</p>
    </section>
  )
}
