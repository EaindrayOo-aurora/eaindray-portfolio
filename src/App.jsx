
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaArrowUp,
  FaExternalLinkAlt,
  FaBrain,
  FaBriefcase,
  FaCode,
  FaCss3Alt,
  FaEnvelope,
  FaGraduationCap,
  FaMicrochip,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaCloud,
  FaDatabase,
  FaServer,
  FaHeart,
  FaBars,
  FaTimes,
  FaLinkedin,
} from "react-icons/fa";

import {
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiPhp,
  SiMysql,
  SiSpringboot,
  SiDocker,
  SiKubernetes,
  SiLinux,
  SiGit,
  SiGithub,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiVite,
  SiArgo,
  SiRaspberrypi,
} from "react-icons/si";

import "./App.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const skills = [
  {
    title: "Programming",
    description: "Building logic and solving problems through code.",
    icon: <FaCode />,
    items: [
      { name: "Python", icon: <SiPython /> },
      { name: "Java", icon: <span className="text-icon">J</span> },
      { name: "PHP", icon: <SiPhp /> },
      { name: "JavaScript", icon: <SiJavascript /> },
    ],
  },
  {
    title: "Frontend Development",
    description: "Creating responsive and interactive web experiences.",
    icon: <FaLaptopCode />,
    items: [
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "React", icon: <SiReact /> },
      { name: "Vite", icon: <SiVite /> },
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Exploring intelligent systems and data-driven solutions.",
    icon: <FaBrain />,
    items: [
      { name: "Pandas", icon: <SiPandas /> },
      { name: "NumPy", icon: <SiNumpy /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "Machine Learning", icon: <FaBrain /> },
    ],
  },
  {
    title: "Backend & Database",
    description: "Working with application logic and data management.",
    icon: <FaDatabase />,
    items: [
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Prolog", icon: <FaCode /> },
    ],
  },
  {
    title: "DevOps & Cloud",
    description: "Learning modern infrastructure and deployment workflows.",
    icon: <FaCloud />,
    items: [
      { name: "Docker", icon: <SiDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "Linux", icon: <SiLinux /> },
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Argo CD", icon: <SiArgo /> },
    ],
  },
  {
    title: "Embedded Systems & Hardware",
    description: "Exploring hardware, microcontrollers and connected devices.",
    icon: <FaMicrochip />,
    items: [
      { name: "Raspberry Pi", icon: <SiRaspberrypi /> },
      { name: "Microcontrollers", icon: <FaMicrochip /> },
      { name: "Embedded Systems", icon: <FaServer /> },
    ],
  },
];

const educationItems = [
  {
    number: "01",
    institution: "University of Information Technology (UIT)",
    qualification: "Bachelor of Computer Science",
    detail: "Third-year student · Knowledge Engineering",
    location: "Myanmar",
    status: "CURRENT STUDY",
  },
  {
    number: "02",
    institution: "Liverpool John Moores University (LJMU)",
    qualification: "Bachelor of Computer Networks (Hons)",
    detail: "Graduated with First Class Honours",
    location: "United Kingdom",
    status: "FIRST CLASS HONOURS",
  },
  {
    number: "03",
    institution: "Auston University",
    qualification: "Higher Diploma in Infrastructure & Networks",
    detail: "Completed August 2026 · Distinctions in all subjects",
    location: "Singapore",
    status: "COMPLETED",
  },
];

const projects = [
  {
    number: "01",
    title: "Siloura",
    category: "AI · Machine Learning · Web Application",
    description:
      "A fashion recommendation platform that uses body measurements and machine learning to classify body shapes and provide personalised outfit recommendations.",
    technologies: ["Python", "Random Forest", "PHP", "MySQL", "Prolog"],
    link: "https://github.com/EaindrayOo-aurora/siloura-final-project-LJMU-",
    accent: "project-pink",
    icon: <FaHeart />,
  },
  {
    number: "02",
    title: "AI Face Recognition System",
    category: "Artificial Intelligence · Embedded Systems",
    description:
      "An AI-based face recognition project designed around Raspberry Pi 4, combining computer vision with embedded hardware.",
    technologies: ["AI", "Computer Vision", "Raspberry Pi 4", "Python"],
    link: "https://github.com/EaindrayOo-aurora",
    accent: "project-purple",
    icon: <FaBrain />,
  },
  {
    number: "03",
    title: "Body Shape Classification",
    category: "Machine Learning · Data Science",
    description:
      "A machine learning project that analyses body measurements and predicts body-shape categories using a Random Forest classifier.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    link: "https://github.com/EaindrayOo-aurora/siloura-final-project-LJMU-Machine-Learning-",
    accent: "project-peach",
    icon: <FaDatabase />,
  },
  {
    number: "04",
    title: "Logistics Website",
    category: "Web Development",
    description:
      "A logistics website project focused on frontend presentation and web functionality, developed with a traditional web technology stack.",
    technologies: ["HTML", "PHP", "JavaScript"],
    link: "https://github.com/EaindrayOo-aurora",
    accent: "project-rose",
    icon: <FaLaptopCode />,
  },
  {
    number: "05",
    title: "Pin Your Paradise",
    category: "Frontend Development",
    description:
      "A frontend project centred on an engaging interface and an enjoyable user experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/EaindrayOo-aurora/Pin-Your-Paradise.git",
    accent: "project-lavender",
    icon: <FaMapMarkerAlt />,
  },
  {
    number: "06",
    title: "Spring PetClinic",
    category: "Java · Backend Development",
    description:
      "A Java web application project built with Spring Boot, exploring backend application structure and development.",
    technologies: ["Java", "Spring Boot"],
    link: "https://github.com/EaindrayOo-aurora/spring-petclinic-",
    accent: "project-pink",
    icon: <FaServer />,
  },
  {
    number: "07",
    title: "Spring PetClinic GitOps",
    category: "DevOps · Kubernetes · GitOps",
    description:
      "A containerised Spring PetClinic deployment project exploring Kubernetes orchestration and GitOps practices with Argo CD.",
    technologies: ["Docker", "Kubernetes", "Argo CD", "Git"],
    link: "https://github.com/EaindrayOo-aurora/spring-petclinic-gitops-K8s",
    accent: "project-purple",
    icon: <FaCloud />,
  },
  {
    number: "08",
    title: "Blood Donation Card Management",
    category: "Collaborative Software Development",
    description:
      "A collaborative application project developed using Jakarta EE, focused on blood donation card management.",
    technologies: ["Java", "Jakarta EE"],
    link: "https://github.com/EaindrayOo-aurora/BloodDonation_Card_Management_System",
    accent: "project-peach",
    icon: <FaHeart />,
  },
  {
    number: "09",
    title: "Personal Portfolio",
    category: "Frontend Development",
    description:
      "This portfolio website, designed and developed to present my background, technical interests and software projects.",
    technologies: ["React", "Vite", "CSS", "JavaScript"],
    link: "https://github.com/EaindrayOo-aurora",
    accent: "project-rose",
    icon: <FaLaptopCode />,
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Education", "#education"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="nav-logo">
        eaindray<span>.</span>
      </a>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="https://github.com/EaindrayOo-aurora"
          target="_blank"
          rel="noreferrer"
          className="nav-github"
        >
          GitHub <FaExternalLinkAlt />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />

      <motion.div
        className="hero-content"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.16 } },
        }}
      >
        <motion.div className="availability" variants={fadeUp}>
          <span className="availability-dot" />
          SOFTWARE DEVELOPMENT · AI · DEVOPS
        </motion.div>

        <motion.p className="hero-intro" variants={fadeUp}>
          Hello, I'm
        </motion.p>

        <motion.h1 variants={fadeUp}>
          Eaindray
          <br />
          <span>Oo.</span>
        </motion.h1>

        <motion.h2 variants={fadeUp}>
          Computer Science Student
          <span className="hero-divider"> / </span>
          Developer in Progress
        </motion.h2>

        <motion.p className="hero-description" variants={fadeUp}>
          I enjoy building software, exploring artificial intelligence and
          learning how applications move from code to real-world deployment.
          Always curious, always creating.
        </motion.p>

        <motion.div className="hero-actions" variants={fadeUp}>
          <a href="#projects" className="button-primary">
            Explore my work <FaArrowRight />
          </a>
          <a href="#contact" className="button-secondary">
            Let's connect
          </a>
        </motion.div>

        <motion.div className="hero-social" variants={fadeUp}>
          <a
            href="https://github.com/EaindrayOo-aurora"
            target="_blank"
            rel="noreferrer"
          >
            <SiGithub /> GitHub
          </a>
          <span>·</span>
          <span>Based in Myanmar</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="hero-card-back" />
        <div className="hero-profile-card">
          <div className="profile-card-top">
            <span>MY CREATIVE SPACE</span>
            <span className="profile-sparkle">✳</span>
          </div>

          <div className="profile-illustration">
            <div className="profile-circle">
              <FaLaptopCode />
            </div>
            <span className="floating-symbol symbol-code">{"</>"}</span>
            <span className="floating-symbol symbol-star">✦</span>
            <span className="floating-symbol symbol-heart">♡</span>
          </div>

          <div className="profile-card-bottom">
            <div>
              <span className="profile-caption">CURIOUS MIND</span>
              <h3>Ideas into code.</h3>
            </div>
            <span className="profile-number">01 / 09</span>
          </div>
        </div>

        <div className="floating-note note-top">
          <span>✦</span> AI & Innovation
        </div>
        <div className="floating-note note-bottom">
          <span>♡</span> Building with purpose
        </div>
      </motion.div>

      <a href="#about" className="scroll-cue">
        SCROLL TO EXPLORE <span>↓</span>
      </a>
    </section>
  );
}

function Marquee() {
  const words = [
    "SOFTWARE DEVELOPMENT",
    "ARTIFICIAL INTELLIGENCE",
    "DEVOPS & CLOUD",
    "EMBEDDED SYSTEMS",
    "CREATIVE THINKING",
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...words, ...words].map((word, index) => (
          <span key={index}>
            {word} <b>✳</b>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function About() {
  return (
    <section className="about-section section-wrap" id="about">
      <SectionHeading
        eyebrow="A LITTLE ABOUT ME"
        title="Curiosity is where"
        highlight="it begins."
        description="A student, a developer and a lifelong learner — interested in the ideas and technology shaping tomorrow."
      />

      <div className="about-grid">
        <motion.div
          className="about-main-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="card-label">01 — THE PERSON BEHIND THE CODE</span>
          <h3>
            More than just
            <br />
            <span>writing code.</span>
          </h3>
          <p>
            I'm a third-year Knowledge Engineering student at the University
            of Information Technology in Myanmar. Alongside my studies, I've
            completed a Bachelor of Computer Networks (Hons) at Liverpool John
            Moores University, graduating with First Class Honours, as well as
            a Higher Diploma in Infrastructure & Networks from Auston
            University, Singapore.
          </p>
          <p>
            My interests include software development, artificial intelligence,
            machine learning, DevOps, cloud infrastructure and embedded
            systems. I enjoy learning through hands-on projects and exploring
            how different technologies work together to create practical
            solutions.
          </p>
          <a href="#projects" className="text-link">
            See what I've been building <FaArrowRight />
          </a>
          <span className="about-decoration">✳</span>
        </motion.div>

        <motion.div
          className="about-side-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <div className="about-side-icon">
            <FaBrain />
          </div>
          <span className="card-label">WHAT I'M EXPLORING</span>
          <h3>Connecting ideas across technology.</h3>
          <div className="interest-tags">
            <span>AI & ML</span>
            <span>Software</span>
            <span>DevOps</span>
            <span>Cloud</span>
            <span>Embedded Systems</span>
          </div>
          <div className="about-side-footer">
            <span>LEARN · BUILD · IMPROVE</span>
            <span>♡</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-wrap" id="skills">
      <SectionHeading
        eyebrow="MY TOOLKIT"
        title="Skills &"
        highlight="technologies."
        description="The tools and technologies I've been learning and using across my projects."
      />

      <div className="skills-grid">
        {skills.map((group, index) => (
          <motion.article
            className="skill-card"
            key={group.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: (index % 3) * 0.1 }}
            whileHover={{ y: -7 }}
          >
            <div className="skill-card-heading">
              <div className="skill-category-icon">{group.icon}</div>
              <span className="skill-index">0{index + 1}</span>
            </div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="skill-items">
              {group.items.map((item) => (
                <div className="skill-item" key={item.name}>
                  <span className="skill-item-icon">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-wrap" id="education">
      <SectionHeading
        eyebrow="MY ACADEMIC BACKGROUND"
        title="Education &"
        highlight="learning."
        description="Different learning environments, one continuous journey in technology."
      />

      <div className="education-list">
        {educationItems.map((item, index) => (
          <motion.article
            className="education-card"
            key={item.number}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <div className="education-number">{item.number}</div>
            <div className="education-icon">
              <FaGraduationCap />
            </div>
            <div className="education-info">
              <span className="education-highlight">{item.status}</span>
              <h3>{item.institution}</h3>
              <h4>{item.qualification}</h4>
              <p>{item.detail}</p>
            </div>
            <div className="education-location">
              <FaMapMarkerAlt />
              {item.location}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects-section section-wrap" id="projects">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title="Things I've"
        highlight="created."
        description="A collection of academic, personal and hands-on projects across software, AI, web development and DevOps."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className={`project-card ${project.accent}`}
            key={project.number}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: (index % 2) * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-open">
                <FaExternalLinkAlt />
              </span>
            </div>

            <div className="project-icon">{project.icon}</div>

            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-link-label">
              VIEW PROJECT <FaArrowRight />
            </div>
          </motion.a>
        ))}
      </div>

      <a
        href="https://github.com/EaindrayOo-aurora"
        target="_blank"
        rel="noreferrer"
        className="all-projects-link"
      >
        Explore more on GitHub <FaArrowRight />
      </a>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section-wrap" id="experience">
      <SectionHeading
        eyebrow="PROFESSIONAL EXPERIENCE"
        title="Learning in the"
        highlight="real world."
        description="Growing through professional exposure, practical learning and new challenges."
      />

      <motion.div
        className="experience-card"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="experience-icon">
          <FaBriefcase />
        </div>

        <div className="experience-content">
          <div className="experience-topline">
            <span className="experience-type">INTERNSHIP</span>
            <span className="experience-duration">3-MONTH INTERNSHIP</span>
          </div>
          <h3>DevOps Intern</h3>
          <h4>A Bank</h4>
          <p>
            Gained professional exposure to the DevOps environment and the
            practices involved in modern software and infrastructure workflows.
            This experience strengthened my interest in automation, deployment
            and cloud technologies.
          </p>
          <div className="experience-tags">
            <span>DevOps</span>
            <span>Infrastructure</span>
            <span>Learning & Development</span>
          </div>
        </div>

        <div className="experience-decoration">✳</div>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-wrap" id="contact">
      <motion.div
        className="contact-card"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
        <h2>
          Let's create
          <br />
          something <span>meaningful.</span>
        </h2>
        <p>
          I'm always interested in connecting with people, exploring ideas and
          learning about new opportunities.
        </p>

        <div className="contact-actions">
          <a href="mailto:YOUR_EMAIL_ADDRESS" className="button-light">
            <FaEnvelope /> Get in touch
          </a>
          <a
            href="https://github.com/EaindrayOo-aurora"
            target="_blank"
            rel="noreferrer"
            className="contact-github"
          >
            <SiGithub /> GitHub
          </a>
        </div>

        <span className="contact-decoration contact-decoration-one">✳</span>
        <span className="contact-decoration contact-decoration-two">♡</span>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a href="#home" className="footer-logo">
        eaindray<span>.</span>
      </a>
      <p>Designed & built with curiosity and a little bit of pink. ♡</p>
      <a href="#home" className="back-to-top">
        BACK TO TOP <FaArrowUp />
      </a>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
