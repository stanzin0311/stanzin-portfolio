import React from 'react'

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">

        <h2 className="section-title">About</h2>

        <div className="about-layout">

          {/* LEFT : ABOUT CARD */}
          <div className="about-content card">
            <div className="about-text">
              <h3>Jullay, I’m Stanzin</h3>

              <p>
                I’m a computer science graduate from Ladakh, India. I see code as a
                tool for clarity — a way to take complex ideas and shape them into
                something simple, useful, and reliable.
              </p>

              <p>
                Growing up in Ladakh taught me patience. Meaningful work takes time,
                and strong foundations matter. I bring that mindset into software
                by thinking carefully, building thoughtfully, and improving
                continuously.
              </p>

              <p>
                I enjoy working at the intersection of logic and design, where
                clean structure meets human experience. Whether it’s a full-stack
                application, a data-driven feature, or a small interface detail,
                I focus on building things that feel intentional and easy to use.
              </p>

              <p className="quote">“Comparison is the thief of joy.”</p>
            </div>
          </div>

          {/* RIGHT : IMAGE */}
          <div className="about-image">
            <img
              src="/about.jpg"
              alt="Stanzin Rabyang"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
