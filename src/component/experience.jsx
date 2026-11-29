import '../css/experience.css'

// =========================================================================
// EXPERIENCE DATA — 2 Work Experiences & 2 Organization Experiences
// =========================================================================
const workExperiences = [
  {
  
    role: 'Robotics Engineer',
    company: 'PT. Megah Alam Semesta',
    type: 'Intern',
    period: ' Sep. 2022 - Dec. 2022',
    location: 'Jakarta, Indonesia',
    responsibilities: [
    'Developed an obstacle avoidance robot car using distance sensors to detect and avoid nearby objects.',
    'Developed a line following robot car using infrared (IR) sensors to detect black line paths.',
    'Implemented and tested sensor-based robotic control systems.'
    ],
    skills: ['Arduino', 'C', 'Robotic', 'Sensor' ]
  },
  {
    role: 'FullStack Developer',
    company: 'Energon Bintang Mulia',
    type: 'Freelance',
    period: 'Aug. 2025 - Feb. 2026',
    location: 'Jakarta, Indonesia • Remote',
    description: 'Translated UI/UX concepts and designs into interactive web interfaces with a strong focus on smooth user experience.',
    responsibilities: [
     'Designed and developed a responsive company profile website with an integrated product catalog.',
      'Developed backend authentication system for admin login.',
      'Implemented admin dashboard functionality to manage and display products on the website.',
     'Integrated frontend and backend components to ensure seamless product management and presentation.'
    ],
    skills: ['React', 'JavaScript', 'Supabase', 'Figma', 'REST API', 'NodeJS']
  }
]

const orgExperiences = [
  {
    role: 'Creative',
    company: 'Himpunan Mahasiswa Informatika',
    type: 'Organization',
    period: '2025 - 2026',
    location: 'Universitas Multimedia Nusantara',
    responsibilities: [
       'Created and edited visual content, including promotional images and videos for social media.',
      'Assisted in planning and designing the organization website interface.',
      'Coordinated an organizational work program, overseeing team activities and execution.'
    ],
    skills: ['Leadership', 'Design', 'Figma', 'Project Management','Editing']
  },
  {
    role: 'Coordinator Documantation',
    company: 'UMN Programming Club',
    type: 'Organization',
    period: '2025 - 2026',
    location: 'Universitas Multimedia Nusantara',
      responsibilities: [
      ' Coordinated documentation team members and assigned tasks during organizational activities.',
      'Managed photo and video editing for organizational documentation.',
      'Oversaw documentation production to ensure consistent visual quality and timely delivery.'
    ],
    skills: ['Leadership', 'Project Management', 'Editing']
  }
]

const ExperienceBox = ({ title, items }) => (
  <div className="exp-box">
    <div className="exp-box-header">
      <h3 className="exp-box-title">{title}</h3>
    </div>

    <div className="exp-list">
      {items.map((exp) => (
        <article key={exp.id} className="exp-item">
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
          />
          <ExperienceBox
            title="Organization Experience"
            items={orgExperiences}
          />
        </div>

      </div>
    </section>
  )
}

export default Experience
