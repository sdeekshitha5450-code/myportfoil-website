const skills = [
  "C Programming",
  "Python",
  "Java",
  "HTML",
  "CSS",
  "Data Structures",
  "SQL"
];

const projects = [
  {
    number: "01",
    title: "Smart Financial Literacy and Budget Planner",
    description:
      "A project designed to help people understand financial literacy, manage expenses and plan their budgets.",
    tags: ["Financial Literacy", "Budget Planning"]
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    description:
      "A personal website created with Next.js to showcase my education, skills and projects.",
    tags: ["Next.js", "Responsive Design"]
  }
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Deekshitha's Portfolio home">
          <span className="brand-mark">D</span>
          <span>Deekshitha<span className="brand-period">.</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> CSE (Data Science) Student</p>
            <h1>Curious mind.<br /><span>Thoughtful code.</span></h1>
            <p className="hero-intro">
              Hello, I&apos;m <strong>S Deekshitha</strong> — a Computer Science and
              Engineering student at GCEM, exploring the possibilities of data,
              technology and creative problem-solving.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">Explore my work <span aria-hidden="true">↗</span></a>
              <a href="#about" className="text-link">A little about me <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Always learning, always building.</span>
            </div>
          </div>

          <div className="hero-art" aria-label="S Deekshitha profile monogram" role="img">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait">
              <span className="portrait-initials">SD</span>
              <span className="portrait-caption">S. Deekshitha</span>
            </div>
            <div className="floating-card">
              <span className="floating-icon" aria-hidden="true">✳</span>
              <span>Learning<br />by building</span>
            </div>
            <span className="art-spark spark-one" aria-hidden="true">✳</span>
            <span className="art-spark spark-two" aria-hidden="true">✦</span>
          </div>
        </section>

        <div className="quick-facts" aria-label="At a glance">
          <div><span className="fact-label">Currently</span><strong>Undergraduate student</strong></div>
          <div><span className="fact-label">Specializing in</span><strong>Data Science</strong></div>
          <div><span className="fact-label">Based at</span><strong>GCEM</strong></div>
        </div>

        <section id="about" className="section page-width">
          <div className="section-heading">
            <p className="eyebrow">01 / A little introduction</p>
            <h2>About <span>me</span></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I enjoy turning curiosity into useful things — one new concept,
              one line of code, and one project at a time.
            </p>
            <div className="content">
              <p>
                I&apos;m S Deekshitha, a Computer Science and Engineering student
                specializing in Data Science at GCEM. I enjoy exploring new
                technologies, strengthening my programming skills and developing
                thoughtful solutions to everyday problems.
              </p>
              <p>
                My goal is to keep growing as a technologist and build a strong
                foundation for a future in software and data.
              </p>
              <div className="about-details">
                <div><span>College</span><strong>GCEM</strong></div>
                <div><span>Department</span><strong>CSE (Data Science)</strong></div>
                <div><span>Interests</span><strong>Programming · Data · Technology</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="page-width">
            <div className="section-heading centered">
              <p className="eyebrow">02 / Tools I&apos;m learning</p>
              <h2>My technical <span>toolkit</span></h2>
              <p className="section-intro">A growing set of skills I use to explore ideas and bring projects to life.</p>
            </div>
            <div className="skills">
              {skills.map((skill, index) => (
                <div className="skill" key={skill}>
                  <span className="skill-index">0{index + 1}</span>
                  <span>{skill}</span>
                  <span className="skill-arrow" aria-hidden="true">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section page-width">
          <div className="section-heading projects-heading">
            <div>
              <p className="eyebrow">03 / Selected work</p>
              <h2>Things I&apos;ve <span>worked on</span></h2>
            </div>
            <p className="section-intro">Small steps, practical ideas, and plenty of room to grow.</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-symbol" aria-hidden="true">↗</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="page-width contact-inner">
            <div>
              <p className="eyebrow">04 / Get in touch</p>
              <h2>Have an idea?<br /><span>Let&apos;s connect.</span></h2>
              <p className="contact-copy">I&apos;m always happy to connect, learn and talk about technology.</p>
            </div>
            <div className="contact-card">
              <p className="contact-label">Reach out</p>
              <a href="mailto:YOUR_EMAIL@gmail.com" className="contact-link">
                YOUR_EMAIL@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <div className="contact-divider" />
              <p className="contact-label">Find me on LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/YOUR-LINKEDIN-ID/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                Visit my profile <span aria-hidden="true">↗</span>
              </a>
              <p className="hint">Remember to replace the sample email and LinkedIn URL with your own.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">D</span>
          <span>Deekshitha<span className="brand-period">.</span></span>
        </a>
        <p>© 2026 S Deekshitha <span>·</span> Made with curiosity.</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
