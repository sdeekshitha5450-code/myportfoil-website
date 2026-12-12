const skills = [
  "C Programming",
  "Python",
  "Java",
  "HTML",
  "CSS",
  "Data Structures",
  "SQL"
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <h2>Deekshitha&apos;s Portfolio</h2>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="eyebrow">Hello, welcome to my portfolio!</p>
            <h1>I&apos;m S Deekshitha</h1>
            <h3>CSE (Data Science) Student</h3>
            <p>
              I am pursuing Computer Science and Engineering (Data Science) at
              GCEM. I am interested in programming, data science, technology
              and learning new skills.
            </p>
            <a href="#contact" className="button">Contact Me</a>
          </div>
          <div className="profile-placeholder" role="img" aria-label="Profile photo placeholder">
            SD
            <span>Add your photo</span>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About Me</h2>
          <div className="content">
            <p>
              Hello! I am S Deekshitha, a Computer Science and Engineering
              student specializing in Data Science at GCEM. I enjoy exploring
              new technologies, improving my programming knowledge and
              developing creative solutions to problems. My goal is to build
              my technical skills and grow as a software professional.
            </p>
            <p><strong>College:</strong> GCEM</p>
            <p><strong>Department:</strong> CSE (Data Science)</p>
            <p><strong>Interests:</strong> Programming, Data Science and Technology</p>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>My Technical Skills</h2>
          <div className="skills">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>My Projects</h2>
          <article className="project">
            <h3>Smart Financial Literacy and Budget Planner</h3>
            <p>
              A project designed to help people understand financial literacy,
              manage expenses and plan their budgets.
            </p>
          </article>
          <article className="project">
            <h3>Personal Portfolio Website</h3>
            <p>
              A personal website created using Next.js to showcase my
              education, skills and projects.
            </p>
          </article>
        </section>

        <section id="contact" className="section">
          <h2>Contact Me</h2>
          <div className="content contact">
            <p>
              Email: <a href="mailto:YOUR_EMAIL@gmail.com">YOUR_EMAIL@gmail.com</a>
            </p>
            <p>
              LinkedIn:{" "}
              <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-ID/" target="_blank" rel="noreferrer">
                Visit My LinkedIn Profile
              </a>
            </p>
            <p className="hint">
              Update the email address and LinkedIn URL in <code>app/page.js</code>
              with your real details.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 S Deekshitha | Personal Portfolio</p>
        <p>Built with Next.js</p>
      </footer>
    </>
  );
}
