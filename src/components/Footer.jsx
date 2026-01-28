import React from 'react'
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="container">

        <div className="footer-grid">

          {/* LEFT */}
          <div className="footer-brand">
            <h4>Stanzin Rabyang</h4>
            <p>
              Developer from Ladakh, learning by building — one project,
              one bug, and a lot of chai at a time.
            </p>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="footer-resume"
            >
              View Resume →
            </a>
          </div>

          {/* CENTER */}
          <div className="footer-nav">
            <span className="footer-label">Navigate</span>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          {/* RIGHT */}
          <div className="footer-meta">
            <span className="footer-label">Reach out</span>

            <div className="footer-contact">
              <FaEnvelope />
              <a href="mailto:stanzinrabyang@gmail.com">
                stanzinwork0311@gmail.com
              </a>
            </div>

            <p className="footer-location">Leh, Ladakh 🇮🇳</p>

            <div className="footer-socials">
              <a
                href="https://github.com/stanzin0311"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="www.linkedin.com/in/stanzinrabyang"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com/rab_yang_03"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.youtube.com/@life.with.stanzin"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>

              <a
                href="https://wa.me/917006407397"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Stanzin Rabyang</span>
          <span className="footer-dot">•</span>
          <span>Built with care in Ladakh ☕</span>
        </div>

      </div>
    </footer>
  )
}

export default Footer
