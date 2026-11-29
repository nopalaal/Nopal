import '../css/experience.css'

// =========================================================================
// EXPERIENCE DATA — 2 Work Experiences & 2 Organization Experiences
// =========================================================================
const workExperiences = [
  {
    id: 1,
    initials: 'TS',
    role: 'Fullstack Web Developer',
    company: 'Tech Solutions Inc.',
    type: 'Full-time',
    period: '2023 - Present',
    location: 'Jakarta, Indonesia • Remote',
    isCurrent: true,
    description: 'Led the architecture and development of large-scale web applications, integrating modern frontends with resilient backend services.',
    responsibilities: [
      'Built REST APIs and microservices using Node.js, Express, and PostgreSQL.',
      'Developed responsive, interactive user interfaces with React and Next.js.',
      'Optimized web performance, improving Core Web Vitals scores by 35%.'
    ],
    skills: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker']
  },
  {
    id: 2,
    initials: 'DC',
    role: 'Frontend Developer',
    company: 'Digital Creative Studio',
    type: 'Contract',
    period: '2022 - 2023',
    location: 'Bandung, Indonesia • Hybrid',
    isCurrent: false,
    description: 'Translated UI/UX concepts and designs into interactive web interfaces with a strong focus on smooth user experience.',
    responsibilities: [
      'Converted Figma designs into pixel-perfect, reusable React components.',
      'Integrated third-party APIs and managed application state with Redux Toolkit.',
      'Improved client web accessibility (a11y) and SEO scores to 95+.'
    ],
    skills: ['React', 'JavaScript', 'Redux', 'Figma', 'REST API']
  }
]

const orgExperiences = [
  {
    id: 1,
    initials: 'BM',
    role: 'Head of Technology Division',
    company: 'BEM Faculty of Computer Science',
    type: 'Organization',
    period: '2022 - 2023',
    location: 'XYZ University • On-site',
    isCurrent: false,
    description: 'Led the technology division in managing and developing campus digital platforms and student organization initiatives.',
    responsibilities: [
      'Developed the official BEM website featuring event schedules, news, and online forms.',
      'Mentored division members in modern design tools and web development workflows.',
      'Coordinated across divisions to deliver technical support for events and digital media.'
    ],
    skills: ['Leadership', 'Web Development', 'Figma', 'Project Management']
  },
  {
    id: 2,
    initials: 'GD',
    role: 'Active Member',
    company: 'Google Developer Student Club',
    type: 'Community',
    period: '2021 - 2022',
    location: 'XYZ University • Hybrid',
    isCurrent: false,
    description: 'Actively contributed to the campus developer community through workshops, hackathons, and cross-major collaborative projects.',
    responsibilities: [
      'Attended and facilitated workshops on React, Firebase, and Cloud fundamentals.',
      'Participated in internal hackathons and built working application prototypes.',
      'Supported event documentation and community outreach across social platforms.'
    ],
    skills: ['React', 'Firebase', 'Teamwork', 'Public Speaking']
  }
]

const ExperienceBox = ({ title, items, variant }) => (
  <div className="exp-box">
    <div className="exp-box-header">
      <h3 className="exp-box-title">{title}</h3>
      <span className="exp-box-count">{items.length}</span>
    </div>

    <div className="exp-list">
      {items.map((exp) => (
        <article key={exp.id} className="exp-item">
          <div className={`exp-emblem exp-emblem--${variant}`} aria-hidden="true">
            {exp.initials}
          </div>

          <div className="exp-item-content">
            <div className="exp-item-top">
              <h4 className="exp-role">{exp.role}</h4>
              {exp.isCurrent && <span className="exp-current-tag">Present</span>}
            </div>

            <p className="exp-company-line">
              {exp.company} <span className="exp-dot">·</span> {exp.type}
            </p>

            <p className="exp-meta-line">
              {exp.period} <span className="exp-dot">·</span> {exp.location}
            </p>

            <p className="exp-description">{exp.description}</p>

            <ul className="exp-responsibilities">
              {exp.responsibilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="exp-skills-list">
              {exp.skills.map((skill) => (
                <span key={skill} className="exp-skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
)

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        <div className="experience-header">
          <span className="code-comment-tag">&lt;!-- Career &amp; Experience section --&gt;</span>
          <h2 className="experience-title">
            WORK <span className="highlight-text">EXPERIENCE</span>
          </h2>
          <p className="experience-subtitle">
            A summary of my professional work experience and organizational involvement that shaped how I build products.
          </p>
        </div>

        <div className="experience-boxes-grid">
          <ExperienceBox
            title="Work Experience"
            items={workExperiences}
            variant="work"
          />
          <ExperienceBox
            title="Organization Experience"
            items={orgExperiences}
            variant="org"
          />
        </div>

      </div>
    </section>
  )
}

export default Experience
