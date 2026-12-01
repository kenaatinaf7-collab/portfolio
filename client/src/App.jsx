import React, { useEffect, useState } from "react";
import "./App.css";

const roles = ["Web Developer", "Computer Science Student", "Problem Solver"];

function useTyping(words) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const atEnd = !deleting && text === word;

    const timer = setTimeout(
      () => {
        if (atEnd) {
          setDeleting(true);
          return;
        }
        if (deleting && text === "") {
          setDeleting(false);
          setIndex(index + 1);
          return;
        }
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      atEnd ? 1200 : deleting ? 40 : 90
    );

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

function App() {
  const skills = [
    { name: "HTML5", category: "Frontend Development", icon: "🌐", level: "Web Structure" },
    { name: "CSS3", category: "Frontend Development", icon: "🎨", level: "Web Styling" },
    { name: "JavaScript", category: "Programming", icon: "⚡", level: "Interactive Web" },
    { name: "Python", category: "Programming", icon: "🐍", level: "General Programming" },
    { name: "Java", category: "Programming", icon: "☕", level: "Object-Oriented Programming" },
    { name: "C++", category: "Programming", icon: "💻", level: "Object-Oriented Programming" },
    { name: "React", category: "Frontend Development", icon: "⚛️", level: "UI Development" },
    { name: "Node.js", category: "Backend Development", icon: "🟢", level: "Server-side Development" },
    { name: "MongoDB", category: "Database", icon: "🍃", level: "NoSQL Database" },
    { name: "PHP", category: "Backend Development", icon: "🐘", level: "Server-side Scripting" },
    { name: "MySQL", category: "Database", icon: "🗄️", level: "Relational Database" }
  ];

  const projects = [
    {
      title: "Online Job Portal",
      description: "A platform designed to connect job seekers with employers and simplify the job application process.",
      tech: "React • Node.js • MongoDB",
      number: "01"
    },
    {
      title: "E-Commerce Website",
      description: "An online shopping platform where customers can explore products and purchase items.",
      tech: "React • JavaScript • MongoDB",
      number: "02"
    },
    {
      title: "Agri-Business Social Enterprise",
      description: "A system connecting farmers, customers and investors through agricultural products and investment opportunities.",
      tech: "PHP • MySQL • JavaScript",
      number: "03"
    }
  ];

  const stats = [
    { value: "4th", label: "Year Student" },
    { value: `${projects.length}+`, label: "Projects" },
    { value: `${skills.length}`, label: "Technologies" }
  ];

  const typed = useTyping(roles);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  // Theme (dark / light)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // Scroll progress + sticky navbar + back-to-top
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 40);
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* SCROLL PROGRESS */}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="logo">
          ATINAF<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="blob blob-1" />
        <div className="blob blob-2" />

        <div className="hero-content">
          <div className="avatar">
            <img
              src="/profile.jpg"
              alt="Atinaf Kena"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="avatar-fallback">AK</span>
          </div>

          <span className="section-label">WELCOME TO MY PORTFOLIO</span>

          <h1>
            Hello, I'm <span>Atinaf Kena</span>
          </h1>

          <h2>
            <span className="typing">{typed}</span>
            <span className="cursor">|</span>
          </h2>

          <p>
            I am a fourth-year Computer Science and Engineering
            student at Bule Hora University, passionate about
            programming and building useful digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">Explore My Work</a>
            <a href="#contact" className="secondary-btn">Contact Me</a>
          </div>

          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about reveal" id="about">
        <span className="section-label">GET TO KNOW ME</span>

        <h2>About <span>Me</span></h2>

        <p>
          I am a fourth-year Computer Science and Engineering
          student at Bule Hora University with an interest in
          software development, web technologies and database
          development.
        </p>

        <p>
          My goal is to develop practical technology solutions,
          improve my programming skills and gain professional
          experience through a software development internship.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="section skills" id="skills">
        <div className="skills-heading reveal">
          <span className="section-label">MY EXPERTISE</span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and programming languages
            I use to build digital solutions.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              className="skill-card reveal"
              key={skill.name}
              style={{ transitionDelay: `${(index % 3) * 80}ms` }}
            >
              <div className="skill-icon">{skill.icon}</div>

              <div className="skill-info">
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </div>

              <div className="skill-level">{skill.level}</div>

              <div className="skill-arrow">↗</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section projects" id="projects">
        <div className="section-heading reveal">
          <span className="section-label">MY RECENT WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>Some projects I have worked on.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card reveal"
              key={project.number}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="project-number">{project.number}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span className="project-tech">{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact reveal" id="contact">
        <span className="section-label">GET IN TOUCH</span>

        <h2>Let's Work <span>Together</span></h2>

        <p>
          Interested in working together or discussing a project?
          Feel free to contact me.
        </p>

        <a href="mailto:YOUR_EMAIL@gmail.com" className="primary-btn">
          Send Me an Email
        </a>

        <div className="social-links">
          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <span>🐙</span> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <span>💼</span> LinkedIn
          </a>

          <a
            href="https://www.instagram.com/YOUR_INSTAGRAM_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <span>📸</span> Instagram
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Atinaf Kena. All Rights Reserved.</p>
      </footer>

      {/* BACK TO TOP */}
      <a
        href="#home"
        className={`back-to-top ${scrolled ? "show" : ""}`}
        aria-label="Back to top"
      >
        ↑
      </a>
    </main>
  );
}

export default App;