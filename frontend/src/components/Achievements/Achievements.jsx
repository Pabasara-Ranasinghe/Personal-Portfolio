import useScrollReveal from '../../hooks/useScrollReveal'
import aithonCertificate from '../../assets/images/certificates/aithon.png'
import pixelPeakCertificate from '../../assets/images/certificates/pixel-peak.png'
import './Achievements.css'

function Achievements() {
  const achievementsRef = useScrollReveal()

  return (
    <section
      className="achievements scroll-reveal"
      id="achievements"
      ref={achievementsRef}
    >
      <div className="achievements-container">

        <div className="achievements-heading">
          <p className="section-label">ACHIEVEMENTS</p>

          <h2>
            Milestones that shaped
            <span> my journey.</span>
          </h2>

          <p>
            A few milestones and experiences that reflect my growth,
            creativity, technical skills, and involvement beyond
            academic work.
          </p>
        </div>

        <div className="achievements-grid">

          {/* =========================
              ACHIEVEMENT 01 - CRYPTX
          ========================= */}

          <div className="achievement-card">

            <div className="achievement-top">
              <span className="achievement-number">01</span>
              <span className="achievement-icon">🏆</span>
            </div>

            <div className="achievement-content">

              <h3>8th Place – Pool 1</h3>

              <h4>CryptX 2.0</h4>

              <p className="achievement-category">
                Cybersecurity Competition
              </p>

              <p>
                Competed in CryptX 2.0 – Round 1 as part of Team
                ByteHunters, securing 8th place among 64 teams
                in Pool 1. The competition provided an opportunity
                to strengthen technical problem-solving skills,
                teamwork, and cybersecurity knowledge.
              </p>

            </div>


          </div>


          {/* =========================
              ACHIEVEMENT 02 - AITHON
          ========================= */}

          <div className="achievement-card">

            <div className="achievement-top">
              <span className="achievement-number">02</span>
              <span className="achievement-icon">🚀</span>
            </div>

            <div className="achievement-content">

              <h3>Top 30 Strategic Selection</h3>

              <h4>AITHON 2026</h4>

              <p className="achievement-category">
                Enterprise AI Competition
              </p>

              <p>
                Recognized among the Top 30 Strategic Selections
                at AITHON 2026, hosted by the Hemas Technology
                and Transformation Department at Hemas Holdings PLC.
                Competing among 75+ teams and 300+ students,
                Team Byte Hunters successfully completed the
                Strategic Roadmap by submitting a strategic
                blueprint for developing a functional Minimum
                Viable Product (MVP).
              </p>

            </div>

            <div className="achievement-footer">

              <a
                href={aithonCertificate}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-certificate"
              >
                View Certificate ↗
              </a>

            </div>

          </div>


          {/* =========================
              ACHIEVEMENT 03 - PIXEL PEAK
          ========================= */}

          <div className="achievement-card">

            <div className="achievement-top">
              <span className="achievement-number">03</span>
              <span className="achievement-icon">🥇</span>
            </div>

            <div className="achievement-content">

              <h3>1st Place</h3>

              <h4>Pixel Peak</h4>

              <p className="achievement-category">
                Multimedia Competition
              </p>

              <p>
                Secured 1st place in a multimedia competition after
                completing a three-day bootcamp focused on design,
                creativity, and practical multimedia skills.
              </p>

            </div>

            <div className="achievement-footer">

              <a
                href={pixelPeakCertificate}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-certificate"
              >
                View Certificate ↗
              </a>

            </div>

          </div>


          {/* =========================
              ACHIEVEMENT 04 - ROOTX
          ========================= */}

          <div className="achievement-card">

            <div className="achievement-top">
              <span className="achievement-number">04</span>
              <span className="achievement-icon">🎤</span>
            </div>

            <div className="achievement-content">

              <h3>Event Vice Chair</h3>

              <h4>RootX Linux Workshop</h4>

              <p className="achievement-category">
                IEEE Student Branch of NIBM
              </p>

              <p>
                Served as Event Vice Chair for the RootX Workshop,
                contributing to the successful planning,
                coordination, and execution of a technical
                Linux-focused event.
              </p>

            </div>

            <div className="achievement-footer">

            

              <a
                href="YOUR_ROOTX_CERTIFICATE_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-certificate"
              >
                View Certificate ↗
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Achievements
