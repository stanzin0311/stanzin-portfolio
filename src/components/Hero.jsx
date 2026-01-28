import React from 'react'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">

          {/* LEFT */}
          <div className="hero-text">
            <h1 className="hero-title">
              <em className="hero-greeting"> ༄༅།།  Jullay</em>
              <span className="hero-name-line">
                I'm <span className="accent">Stanzin Rabyang</span>
              </span>
            </h1>

            <p className="hero-subtitle">
              Developer from the <strong>Land of High Passes </strong>
            </p><p> Ladakh</p>

            {/* Founder Highlight */}
            <div className="hero-highlight">
              <strong>
                Co-founder at{' '}
                <a
                  href="https://onela.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-link"
                >
                  Onela
                </a>
              </strong>
              <span>
                {' '}— building real products, learning fast, and shipping ideas that matter.
              </span>
            </div>

            {/* CTA */}
            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById('projects')
                    .scrollIntoView({ behavior: 'smooth' })
                }
              >
                View Projects
              </button>

              <button
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById('contact')
                    .scrollIntoView({ behavior: 'smooth' })
                }
              >
                Get in Touch
              </button>

              <a
                href="/STANZIN RABYANG(1).docx"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                download="Stanzin_Rabyang_Resume.docx"
              >
                Download Resume
              </a>
            </div>

            {/* Note */}
            <div className="hero-note">
              <span className="emoji">⚡</span>
              <span className="note-text">
                Eager to learn, build, and contribute.
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img
                src="/profile.jpg"
                alt="Stanzin Rabyang"
                className="hero-photo"
              />
              <span className="hero-image-badge">Ladakh 🇮🇳</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
