import React from 'react'

const Skills = () => {
  const tech = [
    { name: 'React', emoji: '⚛️' },
    { name: 'JavaScript', emoji: '✨' },
    { name: 'HTML', emoji: '🧱' },
    { name: 'CSS', emoji: '🎨' },
    { name: 'Node.js', emoji: '🌿' },
    { name: 'MongoDB', emoji: '🍃' },
    { name: 'Firebase', emoji: '🔥' },
    { name: 'SQL', emoji: '🧠' },
    { name: 'Git', emoji: '🔧' },
    { name: 'Vite', emoji: '⚡' },
    { name: 'Figma', emoji: '🖌️' },
    { name: 'VS Code', emoji: '🧩' }
  ]

  const extras = [
    'Debugging at 2am',
    'Breaking things (then fixing them)',
    'Clean UI > fancy UI',
    'Learning by building',
    'Explaining tech in simple words',
    'Chai-powered focus ☕'
  ]

  return (
    <section id="skills" className="section skills">
      <div className="container">
         <h2 className="section-title">Things I Work With</h2>
        {/* Header */}
        <div className="skills-head">
          <p className="skills-sub">
            A mix of tools, habits, and mild chaos — all under control.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="skills-genz-grid">
          {tech.map((item, index) => (
            <div key={index} className="skill-genz-card">
              <span className="skill-emoji">{item.emoji}</span>
              <span className="skill-text">{item.name}</span>
            </div>
          ))}
        </div>

        {/* Fun extras */}
        <div className="skills-extras">
          {extras.map((item, index) => (
            <span key={index} className="extra-pill">
              {item}
            </span>
          ))}
        </div>

        <p className="skills-foot">
          Currently exploring <strong>Three.js</strong> & <strong>Go</strong>.
        </p>

      </div>
    </section>
  )
}

export default Skills
