import heroImage from '../assets/hero.png'
import '../css/about.css'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Comment Tag & Main Display Heading */}
        <div className="about-top-header">
          <span className="code-comment-tag">&lt;!-- About me section --&gt;</span>
          <h2 className="about-display-heading">
            Inside My<br />
            <span className="heading-sub">Creative Core</span>
          </h2>
        </div>

        {/* 3-Column Layout Matching the Reference Screenshot */}
        <div className="about-layout-grid">
          
          {/* KOLOM 1: Paragraf Utama & Tombol Download CV */}
          <div className="about-col about-col-primary">
            <p className="about-text-lead">
              I'm a <span className="text-highlight-pill">Fullstack Developer &amp; UI/UX Designer</span> with a passion for crafting visually appealing and highly functional digital experiences. With a strong foundation in modern engineering principles and an eye for detail, I create intuitive interfaces that are both user-friendly and performance-focused.
            </p>

            <div className="about-cv-wrapper">
              <a href="#contact" className="btn-download-cv">
                <span>Download CV</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* KOLOM 2: Paragraf Sekunder (Kolaborasi & Problem Solving) */}
          <div className="about-col about-col-secondary">
            <p className="about-text-secondary">
              I enjoy collaborating with teams, solving real-world problems, and <span className="text-highlight-pill">turning complex ideas</span> into clean, engaging designs.
            </p>
          </div>

          {/* KOLOM 3: Foto Portrait Card dengan 'Follow me:' di Bawah */}
          <div className="about-col about-col-photo">
            <div className="about-portrait-card">
              <div className="portrait-img-box">
                <img 
                  src={heroImage} 
                  alt="Naufal Rabbani" 
                  className="portrait-photo" 
                />
              </div>

              <div className="portrait-footer-bar">
                <span className="follow-label">Follow me:</span>
                <div className="follow-social-icons">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X Twitter">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
