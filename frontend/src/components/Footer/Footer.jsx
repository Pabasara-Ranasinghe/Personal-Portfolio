
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import './Footer.css'

function getFooterMessage() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    month: 'numeric',
    day: 'numeric',
    year: 'numeric'
  }).formatToParts(new Date())

  const month = Number(parts.find(p => p.type === 'month').value)
  const day = Number(parts.find(p => p.type === 'day').value)
  const year = Number(parts.find(p => p.type === 'year').value)

  if (month === 12 && day === 25) {
    return {
      first: 'Wishing you a Merry Christmas! 🎅🏻🤍',
      second: ''
    }
  }

  if (month === 1 && day === 1) {
    return {
      first: `Happy New Year ${year}! 🎉`,
      second: 'Wishing you all a wonderful year ahead!'
    }
  }

  return {
    first: '',
    second: ''
  }
}

function Footer() {
  const message = getFooterMessage()

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <h3>Pabasara Ranasinghe<span>.</span></h3>
            <p>
              Turning creative ideas into practical software solutions through technology.
            </p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-socials">

            <a
              href="mailto:rpabasara216@gmail.com"
              aria-label="Email"
            >
              <MdEmail />
            </a>

            <a
              href="https://www.linkedin.com/in/pabasara-ranasinghe-359523313"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://github.com/Pabasara-Ranasinghe"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

          </div>

        </div>

        {/* SEASONAL GREETING */}

        {(message.first || message.second) && (
          <div className="footer-christmas">
            <p>{message.first}</p>

            {message.second && <p>{message.second}</p>}
          </div>
        )}

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Pabasara Ranasinghe.
            All rights reserved.
          </p>

          <p className="footer-made">
            Thank you for visiting! 🤍
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
