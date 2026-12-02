import './Hero.css'
import profileLight from '../../assets/images/profile-light.jpeg'
import profileDark from '../../assets/images/profile-dark.jpeg'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>Pabasara Ranasinghe</h1>

          <h2>Computer Science with Applied AI Undergraduate</h2>

          <p className="hero-description">
            I enjoy building modern, user-friendly and meaningful digital
            experiences using technology and creativity.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>

            <a
              href="/Pabasara-Ranasinghe-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View CV 
            </a>

          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">

            <div className="hero-card-circle">
              <div className="hero-image">
                <img
                  src={profileLight}
                  alt="Pabasara Ranasinghe"
                  className="profile-light"
                />

                <img
                  src={profileDark}
                  alt="Pabasara Ranasinghe"
                  className="profile-dark"
                />
              </div>
            </div>

            <div className="hero-card-content">
              <span>COMPUTER SCIENCE WITH APPLIED AI</span>
              <strong>UNDERGRADUATE</strong>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero