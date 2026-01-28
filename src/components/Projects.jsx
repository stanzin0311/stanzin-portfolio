import React from 'react'

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      status: "Live",
      description:
        "My personal portfolio website built to learn React properly, structure components cleanly, and design a calm, readable interface instead of a flashy one.",
      tech: ["React", "CSS", "Vite"],
      note: "Built slowly, redesigned often. You’re browsing it right now.",
      link: "https://your-portfolio-link.com"
    },
    {
      title: "Social Funding DApp",
      status: "Academic · Group",
      description:
        "A decentralized social funding application developed as a college group project. Contributed mainly to the React frontend and assisted with Solidity smart contracts.",
      tech: ["React", "Solidity", "Blockchain"],
      note: "Group project — learned collaboration, version control, and patience.",
      link: "https://github.com/yourusername/social-funding-dapp"
    },
    {
      title: "AI Resume Analyzer",
      status: "Academic · Group",
      description:
        "A resume parsing and analysis system that matches resumes with job descriptions using basic NLP and machine learning techniques.",
      tech: ["Python", "Scikit-learn", "TF-IDF"],
      note: "Group project — focused on understanding ML concepts beyond tutorials.",
      link: "https://github.com/yourusername/ai-resume-analyzer"
    },
    {
      title: "Auto & HELOC Loan Portfolio Analysis",
      status: "Analytical",
      description:
        "Simulated analysis of Auto Loan and HELOC portfolios using SQL and Excel to identify trends, risk segments, and performance patterns.",
      tech: ["SQL", "DbVisualizer", "Excel"],
      note: "No UI here — just queries, pivot tables, and careful analysis.",
      link: "https://github.com/yourusername/loan-portfolio-analysis"
    }
  ]

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid squares">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card square card reveal project-link-wrapper"
            >
              <div className="project-top">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-status">{project.status}</span>
              </div>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>

              <p className="project-note">{project.note}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
