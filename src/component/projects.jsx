import { useState } from 'react'
import ScrollScramble from './ScrollScramble'
import '../css/projects.css'

const projectTexts = ['PROJECTS', 'CASE STUDIES']

// Replace with your real project data
const myProjects = [
  {
    id: 1,
    title: 'LeafOver',
    category: 'Full Stack',
    year: '2024',
    description: 'An online storefront with payment gateway integration, cart management, product catalog, and a real-time admin dashboard.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1000&auto=format&fit=crop&q=80',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    url: 'https://example.com'
  },
  {
    id: 2,
    title: 'Energon Bintang Mulia',
    category: 'Web App',
    year: '2024',
    description: 'A team collaboration app featuring a drag-and-drop kanban board, deadline tracker, and real-time notifications.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000&auto=format&fit=crop&q=80',
    tech: ['Next.js', 'TypeScript', 'Prisma'],
    url: 'https://example.com'
  },
  {
    id: 3,
    title: 'Mudjarap',
    category: 'Frontend',
    year: '2023',
    description: 'A financial analytics dashboard with interactive charts, transaction summaries, and full dark mode support.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80',
    tech: ['React', 'Chart.js', 'REST API'],
    url: 'https://example.com'
  },
  {
    id: 4,
    title: 'Forgotten Chronicle',
    category: 'Full Stack',
    year: '2023',
    description: 'A private cloud file storage service with multi-file upload, file encryption, and secure shareable link generation.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80',
    tech: ['Node.js', 'AWS S3', 'MongoDB'],
    url: 'https://example.com'
  },
  {
    id: 5,
    title: 'Travel Planner Platform',
    category: 'Full Stack',
    year: '2023',
    description: 'A trip planning platform with route recommendations, daily budget estimation, and an API-powered interactive destination map.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000&auto=format&fit=crop&q=80',
    tech: ['React', 'Mapbox', 'OpenAI API'],
    url: 'https://example.com'
  }
]

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = myProjects.length

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      handlePrev()
    } else if (e.key === 'ArrowRight') {
      handleNext()
    }
  }

  return (
    <section id="works" className="projects-section">
      <div className="projects-container">

        {/* Asymmetric header: title left, counter & subtitle right */}
        <div className="projects-header">
          <div className="projects-header-left">
            <span className="code-comment-tag">&lt;!-- Selected works --&gt;</span>
            <h2 className="projects-title">
              SELECTED<br />
              <ScrollScramble texts={projectTexts} className="highlight-text" />
            </h2>
          </div>

          <div className="projects-header-right">
            <p className="projects-subtitle">
              Selected web applications and interfaces. Browse with the arrows and open any project to view it live.
            </p>
          </div>
        </div>

        {/* Stage: prev button + 1 focused project + next button */}
        <div
          className="projects-stage"
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
        >
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-prev"
            onClick={handlePrev}
            aria-label="Previous project"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="projects-viewport">
            <div
              className="projects-slider-track"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {myProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="project-slide"
                  aria-hidden={idx !== activeIndex}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-spotlight-card"
                    tabIndex={idx === activeIndex ? 0 : -1}
                    aria-label={`Open project ${project.title}`}
                  >
                    {/* Thumbnail Left */}
                    <div className="project-thumb">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-img"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>

                    {/* Details Right */}
                    <div className="project-body">
                      <div className="project-body-top">
                        <div className="project-meta">
                          <span className="project-category">{project.category}</span>
                          <span className="project-year">{project.year}</span>
                        </div>

                        <h3 className="project-name">{project.title}</h3>
                        <p className="project-desc">{project.description}</p>
                      </div>

                      <div className="project-body-footer">
                        <div className="project-stack">
                          {project.tech.map((t) => (
                            <span key={t} className="stack-item">{t}</span>
                          ))}
                        </div>

                        <span className="project-visit-label">
                          <span>Open Live Site</span>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="7" y1="17" x2="17" y2="7" />
                            <polyline points="7 7 17 7 17 17" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-nav-btn carousel-nav-next"
            onClick={handleNext}
            aria-label="Next project"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Position dots */}
        <div className="projects-controls-bottom">
          <div className="projects-dots" role="tablist" aria-label="Choose project">
            {myProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${project.title}`}
                className={`project-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Projects
