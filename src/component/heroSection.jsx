import profile from '../assets/profile.png'
import ScrollScramble from './ScrollScramble'
import GradientASCII from '../../components/GradientASCII'
import '../css/heroSection.css'

const roleTexts = ['FULLSTACK', 'UI/UX ']
const devTexts = ['Developer','DESIGNER']
const heroColors = ['#0a3f82', '#1269cc', '#6d9ac7', '#51eefc']

const HeroSection = () => {
  return (
    <section id="heroSection" className="hero-section">
      {/* Interactive Gradient ASCII Background */}
      <GradientASCII
        colors={heroColors}
        shape="horizon"
        glyphOpacity={0.55}
        gradientOpacity={0.85}
        density={0.75}
        glow={0.15}
        speed={0.8}
        className="hero-ascii-bg"
        aria-hidden="true"
      />

      <div className="hero-layout">

        {/* 1. KIRI: ROLE FULLSTACK DEV (Vertikal di tengah) */}
        <div className="hero-col hero-col-left">
          <div className="hero-role-wrapper">
            <span className="code-comment-tag">&lt;!-- Role &amp; specialization --&gt;</span>
            <h1 className="role-title">
            <ScrollScramble texts={roleTexts} className="role-line role-accent" />
              {/* <span className="role-line">DEVELOPER</span> */}
              <ScrollScramble texts={devTexts} className="role-line" />

              
            </h1>
          </div>
        </div>

        {/* 2. TENGAH: FOTO PORTRAIT (Tegak di tengah tanpa kotak) */}
        <div className="hero-col hero-col-center">
          <div className="hero-photo-wrapper">
            <img 
              src={profile} 
              alt="Naufal Rabbani" 
              className="hero-photo"
            />
          </div>
        </div>

        {/* 3. KANAN: STACKED (Kanan Atas: Sosmed, Kanan Bawah: Hi blabla about) */}
        <div className="hero-col hero-col-right">

          {/* KANAN ATAS: SOSMED */}
          <div className="hero-social-section">
            <span className="code-comment-tag">&lt;!-- Social channels --&gt;</span>
            <span className="social-heading">FOLLOW ME</span>
            <div className="social-links">
              {/* GitHub */}
              <a href="https://github.com/nopalaal" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/naufal-rabbani-b33b30324/" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/nopalaal16/" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

            </div>
            <p className="social-subtext">
              LET'S CONNECT AND BUILD SOMETHING GREAT
            </p>
          </div>

          {/* KANAN BAWAH: HI BLABLA ABOUT */}
          <div className="hero-about-section">
            <span className="code-comment-tag">&lt;!-- Quick introduction --&gt;</span>
            <h2 className="about-greeting">HI, I AM NAUFAL</h2>
            <p className="about-paragraph">
              Computer Science student and aspiring Software Engineer with experience developing fullstack web and
Android applications. 
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default HeroSection
