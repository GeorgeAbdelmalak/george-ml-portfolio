import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Github, Linkedin,
  Mail, Menu, X, Code2, Database, Layers3, Cpu, Sparkles, ExternalLink
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'Breast Cancer Detection',
    category: 'MACHINE LEARNING · DEEP LEARNING',
    description: 'A classification project for breast tumor diagnosis. I developed the DNN, compared full and selected feature sets, and evaluated model performance using stratified cross-validation.',
    stack: ['Python', 'TensorFlow / Keras', 'Scikit-learn', 'Streamlit'],
    href: 'https://github.com/GeorgeAbdelmalak/breast-cancer-detection',
    featured: true,
  },
  {
    number: '02',
    name: 'El-3awatleya',
    category: 'MACHINE LEARNING · WEB APPLICATION',
    description: 'An ML-powered job seekers platform supporting CV feedback, job recommendations, salary estimation, and job matching. Contributed to the Salary Estimation model using LightGBM.',
    stack: ['Python', 'LightGBM', 'Machine Learning'],
    href: 'https://github.com/GeorgeAbdelmalak/El-3awatleya',
    featured: false,
  },
  {
    number: '03',
    name: 'Medical Pattern Discovery',
    category: 'DATA MINING · ASSOCIATION RULES',
    description: 'A data mining project applying the Apriori algorithm to discover frequent itemsets and association rules in medical data, using Support, Confidence, and Lift.',
    stack: ['Python', 'Pandas', 'Apriori', 'Streamlit'],
    href: 'https://github.com/GeorgeAbdelmalak/Medical_Pattern_Discovery',
    featured: false,
  },
  {
    number: '04',
    name: 'TicketWay',
    category: 'ANDROID DEVELOPMENT',
    description: 'An Android football ticketing application that lets users browse matches, book tickets, and follow match updates and scores.',
    stack: ['Kotlin', 'Java', 'Jetpack Compose', 'Firebase'],
    href: 'https://github.com/GeorgeAbdelmalak/TicketWay',
    featured: false,
  },
]

const skills = [
  { icon: BrainCircuit, title: 'Machine Learning', items: 'Scikit-learn · Model evaluation · Feature engineering · Classification · Regression' },
  { icon: Cpu, title: 'Deep Learning & AI', items: 'Neural networks · DNN · CNN · TensorFlow / Keras · NLP fundamentals' },
  { icon: Database, title: 'Data & Analysis', items: 'Python · Pandas · NumPy · EDA · Data preprocessing · SQL' },
  { icon: Code2, title: 'Development', items: 'C++ · Java · Kotlin · Android · Streamlit · Git & GitHub' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact'],
  ]

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">G.</span><span>GEORGE ABDELMAK</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building useful things<br />with <span className="gradient-text">machine learning.</span></h1>
            <p className="hero-lead">I’m George, an engineering student focused on Machine Learning, Deep Learning, and turning data into practical solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/GeorgeAbdelmalak" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/george-abd-elmalak" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href="mailto:Georgeabdelmalak338@gmail.com"><Mail size={17} /> Email</a>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="core-card">
              <div className="core-top"><span>FIELD / 01</span><span className="live-indicator">● ONLINE</span></div>
              <div className="brain-icon"><BrainCircuit size={70} strokeWidth={1.15} /></div>
              <div className="core-title">MACHINE<br /><b>LEARNING</b></div>
              <div className="core-bottom"><span>DATA → MODEL</span><span>MODEL → IMPACT</span></div>
            </div>
            <div className="float-chip chip-one"><Sparkles size={15} /> Applied AI</div>
            <div className="float-chip chip-two"><span className="chip-square" /> Python</div>
            <div className="visual-caption">CURIOUS BY NATURE. BUILT THROUGH PRACTICE.</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span className="strip-label">CURRENT FOCUS</span><p>Machine Learning <i>✳</i> Deep Learning <i>✳</i> Data-driven applications <i>✳</i> Continuous learning</p></div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Curiosity into<br /><span className="muted-heading">working solutions.</span></h2></div>
          <div className="about-content">
            <p className="about-main">I’m a Communications and Computer Engineering student with a software engineering foundation and hands-on experience across machine learning, deep learning, and AI model evaluation.</p>
            <div className="about-side"><p>I enjoy working through the full model development process — from understanding and preparing data to training, evaluating, and presenting results. I’m continuously strengthening my fundamentals through practical projects.</p><div className="about-note"><span className="note-line" /> OPEN TO INTERNSHIPS, COLLABORATIONS & JUNIOR OPPORTUNITIES</div></div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <div className="section-heading heading-row"><div><span className="section-index">02 / TOOLKIT</span><h2>Skills & <span className="muted-heading">tools.</span></h2></div><p className="heading-description">A growing toolkit shaped by coursework, hands-on projects, and continuous practice.</p></div>
          <div className="skills-grid">
            {skills.map((skill, i) => { const Icon = skill.icon; return <motion.article className="skill-card" key={skill.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="skill-card-top"><span>0{i + 1}</span><Icon size={22} /></div><h3>{skill.title}</h3><p>{skill.items}</p></motion.article> })}
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading heading-row"><div><span className="section-index">03 / SELECTED WORK</span><h2>Projects with<br /><span className="muted-heading">a purpose.</span></h2></div><p className="heading-description">A selection of academic and practical projects where I’ve applied what I’ve been learning.</p></div>
            <div className="project-list">
              {projects.map((project, i) => <motion.article className={`project-card ${project.featured ? 'project-featured' : ''}`} key={project.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
                <div className="project-number">{project.number}</div>
                <div className="project-info"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} repository`}><ArrowUpRight size={22} /></a>
              </motion.article>)}
            </div>
            <div className="all-projects"><a href="https://github.com/GeorgeAbdelmalak?tab=repositories" target="_blank" rel="noreferrer">Explore all repositories <ExternalLink size={15} /></a></div>
          </div>
        </section>

        <section className="content-section section-wrap experience-section">
          <div className="section-heading"><span className="section-index">04 / EXPERIENCE</span><h2>Learning by <span className="muted-heading">doing.</span></h2></div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-date">JUN 2026 — PRESENT</span><div><h3>AI Model Evaluator <span>· Outlier (Freelance)</span></h3><p>Evaluate AI-generated responses, review transcription quality, and compare model outputs through prompt-based tasks.</p></div></div>
            <div className="timeline-item"><span className="timeline-date">JUL 2026 — DEC 2026</span><div><h3>Machine Learning Intern</h3><p>Worked on machine learning and deep learning projects involving data preprocessing, model training, and evaluation.</p></div></div>
            <div className="timeline-item"><span className="timeline-date">JUN 2025 — DEC 2025</span><div><h3>Android App Development Trainee <span>· DEPI</span></h3><p>Completed practical Android application development training using Android Studio, Kotlin, and Java.</p></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner"><span className="section-index">05 / CONTACT</span><h2>Have an idea?<br /><span className="gradient-text">Let’s build something.</span></h2><p>I’m always open to discussing machine learning, interesting projects, and opportunities to learn and contribute.</p><a className="button button-primary contact-button" href="mailto:Georgeabdelmalak338@gmail.com">Say hello <ArrowUpRight size={17} /></a><div className="contact-links"><a href="mailto:Georgeabdelmalak338@gmail.com"><Mail size={16} /> Georgeabdelmalak338@gmail.com</a><a href="https://www.linkedin.com/in/george-abd-elmalak" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href="https://github.com/GeorgeAbdelmalak" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a></div></div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">G.</span><span>GEORGE ABDELMAK</span></a><span>DESIGNED & BUILT WITH CURIOSITY © {new Date().getFullYear()}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
