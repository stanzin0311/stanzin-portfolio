import React from 'react'

const Education = () => {
  const education = [
    {
      tag: 'collage',
      title: 'B.Tech — Computer Science',
      place: 'Cochin University of Science and Technology (CUSAT)',
      time: '2021 — 2025',
      vibe: 'Where curiosity turned into code.',
      desc:
        'Learned core CS fundamentals, explored web development, and slowly moved from “just studying” to actually building things.',
    },
    {
      tag: 'THEN',
      title: 'Class XII — Science Stream',
      place: 'Lamdon Model Higher Secondary School,Leh Ladakh',
      time: '2020 — 2021',
      vibe: 'Pressure, discipline, and late-night revisions.',
      desc:
        'Physics, Chemistry, Maths — this phase taught consistency, patience, and how to survive academic pressure.',
    },
    {
      tag: 'FOUNDATION',
      title: 'Till Class X',
      place: 'Mahabodhi Residential School, MIMC Choglamsar, Ladakh',
      time: 'Till 2019',
      vibe: 'Where habits were built.',
      desc:
        'Residential school life shaped my discipline, independence, and learning mindset early on.',
    }
  ]

  return (
    <section id="education" className="section education-genz">
      <div className="container">
        <h2 className="section-title">Learning Journey</h2>

        <div className="edu-cards">
          {education.map((item, index) => (
            <div key={index} className="edu-card">
              <span className="edu-tag">{item.tag}</span>

              <h3 className="edu-title">{item.title}</h3>
              <p className="edu-place">{item.place}</p>
              <span className="edu-time">{item.time}</span>

              <p className="edu-vibe">{item.vibe}</p>
              <p className="edu-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
