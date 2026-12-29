import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import './Footer.css'

function Footer() {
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


        {/*
        NEW YEAR MESSAGE
          <div className="footer-christmas">
            <p>Happy New Year 2027!🎉</p>
            <p>Wishing you all a wonderful year ahead!</p>
          </div>
        */}


        {/*
        CHRISTMAS MESSAGE
          <div className="footer-christmas">
            <p>Wishing you a Merry Christmas! 🎅🏻🤍</p>
          </div>
        */}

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