import { useState } from 'react'
import './App.css'

const skills = [
  {
    title: 'Programming',
    icon: '{ }',
    description: 'Languages for building software and solving problems.',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++'],
  },
  {
    title: 'Frontend',
    icon: 'UI',
    description: 'The building blocks of responsive web interfaces.',
    items: ['HTML5', 'CSS3', 'React'],
  },
  {
    title: 'Backend & APIs',
    icon: 'API',
    description: 'Server-side development and application services.',
    items: ['Node.js', 'Express.js', 'Flask'],
  },
  {
    title: 'Data & Tools',
    icon: 'DB',
    description: 'Databases and tools for developing reliable systems.',
    items: ['PostgreSQL', 'MySQL', 'Prisma', 'Docker'],
  },
]

type WorkItem = {
  id: string
  title: string
  technologies: string[]
}

const workItems: WorkItem[] = [
  {
    id: 'blood-project',
    title: 'City Blood Management System',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Docker'],
  },
  {
    id: 'cafe-project',
    title: 'Delicious Cafe Management System',
    technologies: ['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'competition',
    title: 'Competitive Programming',
    technologies: ['C++'],
  },
]

const bloodFeatures = [
  'Blood bank inventory',
  'Hospital & clinic requests',
  'Reservations & allocation',
  'Donor coordination',
  'Blood group compatibility',
  'Expiry tracking',
  'Role-based permissions',
  'Organization management',
]

const cafeFeatures = [
  'Student & manager accounts',
  'Manager approval workflow',
  'Contracts & payments',
  'Meal plans & food orders',
  'Daily business summaries',
  'Activity & audit records',
]

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function ThemeIcon({ light }: { light: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {light ? (
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      )}
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightMode, setLightMode] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const relatedWork = selectedSkill
    ? workItems.filter((item) => item.technologies.includes(selectedSkill))
    : []

  return (
    <div className={`portfolio${lightMode ? ' theme-light' : ''}`}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Abinet Amdissa home">
          <span className="wordmark-mark">&lt;/&gt;</span>
          <span>Abinet Amdissa</span>
        </a>
        <nav id="primary-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            title={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
            aria-pressed={lightMode}
            onClick={() => setLightMode((current) => !current)}
          >
            <ThemeIcon light={lightMode} />
          </button>
          <a className="header-cta" href="mailto:tsegayeabinet379@gmail.com">
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEERING STUDENT</p>
            <h1>
              Building software.
              <br />
              <span>Solving problems.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Abinet — a software engineering student and full-stack
              developer creating thoughtful digital solutions for real-world
              challenges.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-outline" href="/Abinet-Tsegaye-Amdissa-CV.pdf" download>
                Download CV <ArrowIcon diagonal />
              </a>
              <a className="text-link" href="#contact">
                Get in touch <ArrowIcon />
              </a>
            </div>
            <nav className="hero-socials" aria-label="Connect with Abinet">
              <a href="https://github.com/Abinet-Tsegaye" target="_blank" rel="noreferrer">
                <span className="social-icon" aria-hidden="true">GH</span> GitHub
              </a>
              <a href="https://linkedin.com/in/abinet-tsegaye-31baa4440" target="_blank" rel="noreferrer">
                <span className="social-icon social-linkedin" aria-hidden="true">in</span> LinkedIn
              </a>
              <a href="https://t.me/ATSH07" target="_blank" rel="noreferrer">
                <span className="social-icon" aria-hidden="true">TG</span> Telegram
              </a>
              <a href="mailto:tsegayeabinet379@gmail.com">
                <span className="social-icon social-email" aria-hidden="true">@</span> Email
              </a>
            </nav>
            <div className="hero-location">
              <span className="location-pin" aria-hidden="true">⌖</span>
              Adama, Ethiopia <span className="location-divider">/</span> ASTU
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Portrait of Abinet Tsegaye Amdissa surrounded by technology labels">
            <div className="art-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <span className="orbit-chip chip-react">REACT</span>
            <span className="orbit-chip chip-node">NODE.JS</span>
            <span className="orbit-chip chip-python">PYTHON</span>
            <span className="orbit-chip chip-sql">SQL</span>
            <div className="portrait-card">
              <img className="portrait-image" src="/Abinet-Tsegaye-portrait.png" alt="" />
            </div>
            <div className="art-sticker">
              <span>200<span>+</span></span>
              <small>problems<br />solved</small>
            </div>
            <div className="art-note"><span className="status-dot" /> Open to opportunities</div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="intro-band" aria-label="Portfolio highlights">
          <div className="intro-band-inner">
            <span>FULL-STACK DEVELOPMENT</span>
            <i aria-hidden="true">✳</i>
            <span>PROBLEM SOLVING</span>
            <i aria-hidden="true">✳</i>
            <span>SOFTWARE ENGINEERING</span>
            <i aria-hidden="true">✳</i>
            <span>BUILDING FOR IMPACT</span>
          </div>
        </section>

        <section className="content-section section-wrap about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Ideas are only<br />the <em>beginning.</em></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m a Software Engineering student at Adama Science and
              Technology University, graduating in 2029.
            </p>
            <p>
              My interest in technology has grown into a passion for building
              practical software. I enjoy turning ideas into reliable systems,
              exploring new tools, and continuously sharpening my craft.
            </p>
            <p>
              From full-stack applications and API design to databases and
              competitive programming, I&apos;m motivated by the challenge of
              making useful things work well.
            </p>
            <a className="text-link about-link" href="#journey">
              More about my journey <ArrowIcon diagonal />
            </a>
          </div>
        </section>

        <section className="skills-section">
          <div className="section-wrap">
            <div className="section-topline">
              <p className="eyebrow">MY TOOLKIT</p>
              <p className="section-aside">Tools I use to bring ideas to life.</p>
            </div>
            <div className="skills-grid">
              {skills.map((group) => (
                <article
                  className={`skill-card${group.items.includes(selectedSkill ?? '') ? ' has-selected-skill' : ''}`}
                  key={group.title}
                >
                  <span className="skill-icon" aria-hidden="true">{group.icon}</span>
                  <h3>{group.title}</h3>
                  <p className="skill-description">{group.description}</p>
                  <div className="skill-tags" aria-label={`${group.title} technologies`}>
                    {group.items.map((skill) => (
                      <button
                        className={`skill-tag${selectedSkill === skill ? ' is-selected' : ''}`}
                        key={skill}
                        type="button"
                        aria-pressed={selectedSkill === skill}
                        onClick={() => setSelectedSkill((current) => current === skill ? null : skill)}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="skill-insight" aria-live="polite">
              <span className="insight-mark" aria-hidden="true">✳</span>
              {selectedSkill ? (
                <p>
                  <strong>{selectedSkill}</strong>
                  {relatedWork.length > 0 ? (
                    <> is featured in {relatedWork.map((item, index) => (
                      <span key={item.id}>
                        {index > 0 && (index === relatedWork.length - 1 ? ' and ' : ', ')}
                        <a href={`#${item.id}`}>{item.title}</a>
                      </span>
                    ))}.</>
                  ) : ' is part of my toolkit; no featured project is currently tagged with it.'}
                </p>
              ) : (
                <p>Select a technology to explore where it appears in my work.</p>
              )}
              {selectedSkill && (
                <button className="clear-skill" type="button" onClick={() => setSelectedSkill(null)}>
                  Clear selection
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap projects-section" id="work">
          <div className="section-topline projects-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Making things<br /><em>that matter.</em></h2>
            </div>
            <p className="section-aside">A couple of projects built around real needs.</p>
          </div>

          <article className={`project-card blood-project${selectedSkill && workItems[0].technologies.includes(selectedSkill) ? ' project-card-match' : ''}`} id="blood-project">
            <div className="project-visual blood-visual" aria-hidden="true">
              <div className="visual-top"><span>CBMS / 01</span><span>IN DEVELOPMENT</span></div>
              <div className="blood-symbol">+</div>
              <div className="inventory-card">
                <span className="inventory-label">BLOOD INVENTORY</span>
                <div className="inventory-row"><span className="blood-type">A+</span><span className="inventory-bar"><i /></span><b>82%</b></div>
                <div className="inventory-row"><span className="blood-type">O−</span><span className="inventory-bar"><i className="bar-short" /></span><b>46%</b></div>
                <div className="inventory-row"><span className="blood-type">B+</span><span className="inventory-bar"><i className="bar-mid" /></span><b>68%</b></div>
              </div>
              <span className="visual-caption">Care, connected.</span>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>HEALTHCARE TECHNOLOGY</span><span>ONGOING</span></div>
              <h3>City Blood<br />Management System</h3>
              <p>
                A healthcare coordination platform designed to connect blood
                banks, hospitals, clinics, and donors—and make blood supply
                management more organized.
              </p>
              <ul className="feature-list">
                {bloodFeatures.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="project-stack"><span>React</span><span>TypeScript</span><span>Node.js</span><span>Express.js</span><span>PostgreSQL</span><span>Prisma</span><span>Docker</span></div>
              <a className="project-source" href="https://github.com/Abinet-Tsegaye/CBMS" target="_blank" rel="noreferrer">
                View source code <ArrowIcon diagonal />
              </a>
            </div>
          </article>

          <article className={`project-card cafe-project${selectedSkill && workItems[1].technologies.includes(selectedSkill) ? ' project-card-match' : ''}`} id="cafe-project">
            <div className="project-info">
              <div className="project-meta"><span>BUSINESS MANAGEMENT</span><span>FULL-STACK</span></div>
              <h3>Delicious Cafe<br />Management System</h3>
              <p>
                A full-stack application that brings everyday cafe operations
                together—from student accounts and meal plans to payments,
                ordering, and reporting.
              </p>
              <ul className="feature-list">
                {cafeFeatures.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="project-stack"><span>Python</span><span>Flask</span><span>MySQL</span><span>JavaScript</span></div>
              <a className="project-source" href="https://github.com/Abinet-Tsegaye/Webproject" target="_blank" rel="noreferrer">
                View source code <ArrowIcon diagonal />
              </a>
            </div>
            <div className="project-visual cafe-visual" aria-hidden="true">
              <div className="visual-top"><span>DELICIOUS / 02</span><span>CAFE DASHBOARD</span></div>
              <div className="cafe-window">
                <div className="window-head"><span className="window-mark">d.</span><span>Good morning, manager</span><span className="window-avatar">M</span></div>
                <div className="window-title">Today at a glance</div>
                <div className="dashboard-stats"><div><small>ORDERS</small><b>128</b><i>+12% this week</i></div><div><small>REVENUE</small><b>4,280</b><i>Today's total</i></div></div>
                <div className="orders-line"><span>Recent orders</span><span>View all ↗</span></div>
                <div className="order-entry"><span className="order-icon">01</span><span>Student meal plan</span><b>Ready</b></div>
                <div className="order-entry"><span className="order-icon">02</span><span>Lunch order</span><b>Preparing</b></div>
              </div>
              <span className="visual-caption">The details, in order.</span>
            </div>
          </article>
        </section>

        <section className={`competitive-section${selectedSkill && workItems[2].technologies.includes(selectedSkill) ? ' competition-match' : ''}`} id="competition">
          <div className="section-wrap competitive-inner">
            <div className="competitive-copy">
              <p className="eyebrow">THINKING IN ALGORITHMS</p>
              <h2>Good code.<br /><em>Better thinking.</em></h2>
              <p>
                Competitive programming keeps me curious and pushes me to
                approach problems with clarity, creativity, and efficiency.
              </p>
              <p>
                At ETCPC 2026, I represented Adama Science and Technology
                University and placed 16th.
              </p>
              <a className="text-link light-link" href="#contact">Let&apos;s solve something <ArrowIcon diagonal /></a>
            </div>
            <div className="achievement-panel">
              <div className="achievement">
                <span className="achievement-value">200<span>+</span></span>
                <span className="achievement-label">PROBLEMS SOLVED</span>
                <span className="achievement-detail">A steady practice of logic and persistence.</span>
              </div>
              <div className="achievement">
                <span className="achievement-value">16<span>th</span></span>
                <span className="achievement-label">ETCPC 2026</span>
                <span className="achievement-detail">Ethiopian Collegiate Programming Contest.</span>
              </div>
              <div className="achievement-foot"><span>ADAMA SCIENCE & TECHNOLOGY UNIVERSITY</span><span>ETHIOPIA</span></div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap journey-section" id="journey">
          <div className="section-topline">
            <div>
              <p className="eyebrow">WHERE I&apos;VE LEARNED</p>
              <h2>Curiosity in<br /><em>practice.</em></h2>
            </div>
            <p className="section-aside">Learning by building, competing, and showing up.</p>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <span className="timeline-marker" />
              <div className="timeline-date">2024 — 2029</div>
              <div className="timeline-description">
                <h3>Adama Science and Technology University</h3>
                <p>Software Engineering · Expected graduation 2029</p>
                <span className="timeline-note">Strong academic standing across semesters</span>
              </div>
            </article>
            <article className="timeline-item">
              <span className="timeline-marker" />
              <div className="timeline-date">HIGH SCHOOL</div>
              <div className="timeline-description">
                <h3>FOKA STEM Power Robotics Program</h3>
                <p>Practical exposure to robotics, hardware programming, and STEM-based learning.</p>
              </div>
            </article>
            <article className="timeline-item">
              <span className="timeline-marker" />
              <div className="timeline-date">HIGH SCHOOL</div>
              <div className="timeline-description">
                <h3>ODA-SBS ICT Club</h3>
                <p>Member of the Information and Communication Technology Club.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="academic-band">
          <div className="section-wrap academic-inner">
            <span className="academic-star" aria-hidden="true">✳</span>
            <div><p className="eyebrow">A COMMITMENT TO GROWTH</p><h2>Strong foundations.<br /><em>Always learning.</em></h2></div>
            <p>Maintaining strong academic standing while growing as an engineer—one semester, project, and problem at a time.</p>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-main">
            <p className="eyebrow">YOUR TURN</p>
            <h2>Let&apos;s build<br /><em>something great.</em></h2>
            <p>
              Open to connecting with fellow developers, collaborating on
              interesting projects, and exploring software engineering
              opportunities.
            </p>
            <a className="button button-lime" href="mailto:tsegayeabinet379@gmail.com">
              Say hello <ArrowIcon diagonal />
            </a>
          </div>
          <div className="contact-details">
            <a className="contact-link" href="mailto:tsegayeabinet379@gmail.com">
              <span className="contact-label">EMAIL</span>
              <span className="contact-value">tsegayeabinet379@gmail.com</span>
              <ArrowIcon diagonal />
            </a>
            <a className="contact-link" href="https://t.me/ATSH07" target="_blank" rel="noreferrer">
              <span className="contact-label">TELEGRAM</span>
              <span className="contact-value">@ATSH07</span>
              <ArrowIcon diagonal />
            </a>
            <a className="contact-link" href="tel:+251988184557">
              <span className="contact-label">PHONE</span>
              <span className="contact-value">+251 988 184 557</span>
              <ArrowIcon diagonal />
            </a>
            <a className="contact-link" href="https://github.com/Abinet-Tsegaye" target="_blank" rel="noreferrer">
              <span className="contact-label">GITHUB</span>
              <span className="contact-value">Abinet-Tsegaye</span>
              <ArrowIcon diagonal />
            </a>
            <a className="contact-link" href="https://linkedin.com/in/abinet-tsegaye-31baa4440" target="_blank" rel="noreferrer">
              <span className="contact-label">LINKEDIN</span>
              <span className="contact-value">Abinet Tsegaye</span>
              <ArrowIcon diagonal />
            </a>
            <p className="contact-location">BASED IN ADAMA, ETHIOPIA<br />AVAILABLE WORLDWIDE</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">&lt;/&gt;</span>
          <span>Abinet Amdissa</span>
        </a>
        <span className="footer-role">SOFTWARE ENGINEER · FULL-STACK DEVELOPER</span>
        <span className="footer-copyright">© 2026 ABINET TSEGAYE AMDISSA</span>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App
