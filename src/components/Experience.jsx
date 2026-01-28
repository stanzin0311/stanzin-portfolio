import React from 'react'

const Experience = () => {
  const experiences = [
    {
      role: "Co-Founder",
      org: "Onela.in",
      time: "2025 — Present",
      description:
        "Co-building a digital platform that blends Ladakhi cultural identity with modern web solutions. Involved in shaping the product vision, frontend structure, and early technical decisions.",
      highlight:
        "Learning startup building, product thinking, and real-world decision making alongside development."
    },
    {
      role: "Software Developer Intern",
      org: "National Informatics Centre (NIC), Leh",
      time: "June 2025",
      description:
        "Worked on government web projects for the Ladakh Pollution Control Committee. Assisted with frontend development using HTML and CSS and gained exposure to real-world government IT systems.",
      highlight:
        "First experience working with production-level systems."
    },
    {
      role: "Computer Teacher (Inclusive Education)",
      org: "PM SHRI Government High School, Chuchot Yokma",
      time: "Oct 2025 – Nov 2025",
      description:
        "Taught basic computer concepts and digital literacy in an inclusive (CWSN) classroom environment, focusing on hands-on computer usage.",
      highlight:
        "Teaching strengthened my fundamentals and communication skills."
    },
    {
      role: "Personal Assistant & Social Media Support",
      org: "Independent / Freelance",
      time: "2024",
      description:
        "Designed simple promotional posters, wrote captions, and supported content scheduling and audience engagement.",
      highlight:
        "Balanced creative work alongside technical learning."
    }
  ]

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>

        <div className="experience-interactive">
          {experiences.map((exp, index) => (
            <div key={index} className="exp-block">
              
              <div className="exp-accent"></div>

              <div className="exp-content">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-org">{exp.org}</p>
                  </div>
                  <span className="exp-time">{exp.time}</span>
                </div>

                <p className="exp-desc">{exp.description}</p>
                <p className="exp-highlight">{exp.highlight}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
