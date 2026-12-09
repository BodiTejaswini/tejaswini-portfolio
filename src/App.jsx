
import "./App.css";

const skills = [
  { name: "Python", category: "Programming", icon: "Py" },
  { name: "JavaScript", category: "Programming", icon: "JS" },
  { name: "SQL / MySQL", category: "Database", icon: "DB" },
  { name: "HTML & CSS", category: "Frontend", icon: "HT" },
  { name: "React.js", category: "Frontend", icon: "Re" },
  { name: "Django", category: "Backend Development", icon: "Dj" },
  { name: "Machine Learning", category: "AI / ML Fundamentals", icon: "AI" },
  { name: "Git & GitHub", category: "Tools", icon: "Gi" },
  { name: "Microsoft Excel", category: "Tools", icon: "Ex" },
];

const projects = [
  {
    title: "Daily Fit – Personal Fitness Tracker",
    category: "Full-Stack Django Web Application",
    description:
      "Developed and deployed a personal fitness tracking web application with user registration and authentication, complete fitness record management (add, view, edit and delete), weekly progress analytics, BMI calculation and estimated calorie calculation. Integrated PostgreSQL for database management.",
    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "PostgreSQL",
      "Neon",
      "Render",
      "Git",
      "GitHub",
    ],
    github: "https://github.com/BodiTejaswini/fitnesstracker",
    live: "https://fitnesstracker-29j1.onrender.com",
  },
  {
    title: "Cross-Platform Food Catalog",
    category: "Mobile Application",
    description:
      "A cross-platform food catalog featuring category-based navigation, food browsing and shared cart state management.",
    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "Context API",
    ],
    github:
      "https://github.com/BodiTejaswini/cross-platform-food-catalog",
    live: "https://snack.expo.dev/@b-tejaswini/d7f5aa",
  },
];

const certificates = [
  {
    name: "CCBP 4.0 Intensive",
    issuer: "FutureSkills Prime",
    link: "https://fsp-assessment-certificates.s3.ap-southeast-1.amazonaws.com/%27/s3/buckets/fsp-assessment-certificates%27/Bodi%2BTejaswini_167511877.pdf",
  },
  {
    name: "Introduction to Python",
    issuer: "Coursera",
    link: "https://www.coursera.org/account/accomplishments/records/7X2F8D58G2XH",
  },
  {
    name: "Intermediate Relational Database and SQL",
    issuer: "Coursera",
    link: "https://www.coursera.org/account/accomplishments/records/2CJ77XUN4CQM",
  },
  {
    name: "JavaScript",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/16WAn5wjU124Wu3cbpUw60xGiqqddfOqn/view?usp=sharing",
  },
  {
    name: "AI: Transformative Learning with TechSaksham",
    issuer: "TechSaksham",
    link: "https://drive.google.com/file/d/1zjzhbxPkwi649K5IdXf0gUUGJ-QHVYs1/view?usp=sharing",
  },
  {
    name: "AI Foundations: How Artificial Intelligence Works",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/records/WZKVV6JZDEN3",
  },
  {
    name: "Introduction to AI",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1DFqHFzxBP0WxY7K6mvCOGisMVlygKmrh/view?usp=sharing",
  },
];

function App() {
  const githubProfile = "https://github.com/BodiTejaswini";
  const linkedInProfile =
    "https://www.linkedin.com/in/bodi-tejaswini-8a6a5b294/";

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          Tejaswini<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Me</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="mailto:tejuteja088@gmail.com" className="nav-contact">
          Let's Talk ↗
        </a>
      </header>

      <main>
        {/* HOME */}
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              I'm <span>Bodi Tejaswini</span>
            </h1>

            <h2>Python Full-Stack Developer & AI/ML Graduate</h2>

            <p className="hero-description">
              A B.Tech graduate specializing in Artificial Intelligence
              and Machine Learning, passionate about Python development,
              building web applications and exploring intelligent technologies.
            </p>

            <div className="hero-tags">
              <span>Python</span>
              <span>Django</span>
              <span>React</span>
              <span>SQL</span>
              <span>AI / ML</span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                Explore Projects ↗
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href={githubProfile}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={linkedInProfile}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image-area">
            <div className="image-decoration"></div>

            <img
              src="/profile.png"
              alt="Bodi Tejaswini"
              className="profile-image"
            />

            <div className="image-caption">
              <span className="online-dot"></span>
              Learning • Building • Growing
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-content">
            <p>
              I am an Artificial Intelligence and Machine Learning
              graduate from Malla Reddy Engineering College for Women.
              I enjoy learning new technologies and turning ideas into
              practical applications. My interests include Python
              development, Django, web technologies and AI/ML fundamentals.
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <strong>8.96</strong>
                <span>B.Tech CGPA / 10</span>
              </div>

              <div className="stat-card">
                <strong>02</strong>
                <span>Featured Projects</span>
              </div>

              <div className="stat-card">
                <strong>2026</strong>
                <span>Graduation Year</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-wrap" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>My <span>Skills</span></h2>
            <p className="section-subtitle">
              Technologies and tools I have learned and worked with.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-icon">{skill.icon}</div>
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.category}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="learning-note">
            Currently strengthening Django and full-stack development skills.
          </p>
        </section>

        {/* EDUCATION */}
        <section className="section-wrap" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
            <h2>Education <span>Journey</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-year">2023 – 2026</span>
              <h3>B.Tech – Artificial Intelligence and Machine Learning</h3>
              <p>Malla Reddy Engineering College for Women</p>
              <strong>CGPA: 8.96 / 10</strong>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">2020 – 2023</span>
              <h3>Diploma – Electronics and Communication Engineering</h3>
              <p>Government Polytechnic College for Women</p>
              <strong>CGPA: 8.63 / 10</strong>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">2020</span>
              <h3>SSC</h3>
              <p>Vikas High School</p>
              <strong>CGPA: 10.0 / 10</strong>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">WHAT I'VE BUILT</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-subtitle">
              A selection of my development work.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">0{index + 1}</div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERNSHIP */}
        <section className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
            <h2>Internship</h2>
          </div>

          <div className="experience-card">
            <div>
              <p className="project-category">
                FEBRUARY 2025 – MARCH 2025
              </p>
              <h3>AICTE Virtual Internship – TechSaksham</h3>
              <p>AI-focused internship</p>
              <p>
                Worked on a Personal Fitness Tracker using Python,
                HTML, CSS and JavaScript.
              </p>
            </div>

            <span className="experience-label">Virtual Internship</span>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="section-wrap" id="certifications">
          <div className="section-heading">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>Certifications</h2>
          </div>

          <div className="certification-list">
            {certificates.map((certificate) => (
              <div className="certificate-card" key={certificate.name}>
                <div>
                  <h3>{certificate.name}</h3>
                  <p>{certificate.issuer}</p>
                </div>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Certificate ↗
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-wrap contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>Get In <span>Touch</span></h2>
            <p className="section-subtitle">
              Open to entry-level opportunities in Python Development,
              AI/ML and Software Engineering.
            </p>
          </div>

          <div className="contact-card">
            <a href="mailto:tejuteja088@gmail.com">
              <span>Email</span>
              <strong>tejuteja088@gmail.com ↗</strong>
            </a>

            <a
              href={linkedInProfile}
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <strong>Connect with me ↗</strong>
            </a>

            <a
              href={githubProfile}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <strong>Explore my repositories ↗</strong>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Designed & built by Bodi Tejaswini</p>
        <p>© 2026 All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
