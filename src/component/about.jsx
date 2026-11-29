import ScrollScramble from './ScrollScramble'
import '../css/about.css'

const aboutTexts = ['Creative Core', 'Code & Design']

// Replace with your real education background
const educationList = [
  {
    id: 1,
    degree: 'Computer Science',
    institution: 'Universitas Multimedia Nusantara',
    period: '2024 - 2028',
    
  },
  {
    id: 2,
    degree: 'Software Engineer',
    institution: 'SMK Cinta Kasih Tzu Chi',
    period: '2021 - 2024',
    
  }
]

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* Comment Tag & Main Display Heading */}
        <div className="about-top-header">
          <span className="code-comment-tag">&lt;!-- About me section --&gt;</span>
          <h2 className="about-display-heading">
            Inside My<br />
            <ScrollScramble texts={aboutTexts} className="heading-sub" />
          </h2>
        </div>

        {/* 3-Column Layout */}
        <div className="about-layout-grid">

          {/* COLUMN 1: Main Paragraph & Download CV Button */}
          <div className="about-col about-col-primary">
            <p className="about-text-lead">
              I'm a <span className="text-highlight-pill">Fullstack Developer &amp; UI/UX Designer</span> with a passion for crafting visually appealing and highly functional digital experiences. With a strong foundation in modern engineering principles and an eye for detail, I create intuitive interfaces that are both user-friendly and performance-focused.
            </p>

          </div>

          {/* COLUMN 2: Secondary Paragraph */}
          <div className="about-col about-col-secondary">
            <p className="about-text-secondary">
              I enjoy collaborating with teams, solving real-world problems, and <span className="text-highlight-pill">turning complex ideas</span> into clean, engaging designs.
            </p>
          </div>

          {/* COLUMN 3: Education Card */}
          <div className="about-col about-col-education">
            <div className="about-education-card">
              <div className="edu-card-header">
                <h3 className="edu-card-title">Education</h3>
              </div>

              <div className="edu-list">
                {educationList.map((edu) => (
                  <div key={edu.id} className="edu-item">
                    <span className="edu-period">{edu.period}</span>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    <p className="edu-detail">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
