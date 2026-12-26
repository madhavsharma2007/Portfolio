import { useEffect, useState } from "react"
import githubIcon from "../images/github logo.png"
import gmailIcon from "../images/google  gmail.png"
import leetCodeIcon from "../images/leetcode.png"
import linkedInIcon from "../images/linked in.png"
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"

const email = "mailto:madhavsharma28812@gmail.com"
const github = "https://github.com/madhavsharma2007"
const leetCode = "https://leetcode.com/in/MADHAVSHARMA_2007"

function projectArtwork(label: string, subtitle: string, background: string, accent: string, index: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480"><rect width="720" height="480" fill="${background}"/><path d="M-50 390 260 40l180 210 135-150 235 270" fill="none" stroke="${accent}" stroke-opacity=".62" stroke-width="2"/><circle cx="${160 + index * 64}" cy="${145 + index * 28}" r="${62 + index * 5}" fill="none" stroke="${accent}" stroke-opacity=".28" stroke-width="2"/><path d="M0 400h720M0 420h720" stroke="${accent}" stroke-opacity=".15"/><text x="42" y="340" fill="#f1f3eb" font-family="Arial,sans-serif" font-size="44" font-weight="700">${label}</text><text x="42" y="378" fill="${accent}" font-family="Arial,sans-serif" font-size="16" letter-spacing="2">${subtitle}</text><text x="42" y="445" fill="${accent}" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">PROJECT ${String(index + 1).padStart(2, "0")} · UPCOMING</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const helixProjects: HelixProject[] = [
  {
    src: projectArtwork("VIDHYA SARTHI", "STUDY NOTES · GEMINI AI · FIREBASE", "#202a24", "#c4f36b", 0),
    title: "Vidhya Sarthi · Upcoming",
    href: "https://vidhya-sarthi.vercel.app",
  },
  {
    src: projectArtwork("AGENTFORGE", "AI CHATBOTS · RAG · NEXT.JS", "#252431", "#b8a7ff", 1),
    title: "AgentForge · Upcoming",
    href: "https://agent-forge-navy-six.vercel.app",
  },
  ...Array.from({ length: 4 }, (_, offset) => {
    const index = offset + 2
    const palettes = [
      ["#1d2a35", "#79d7ff"],
      ["#30231f", "#ffb17a"],
      ["#242d2b", "#8ce0bb"],
      ["#2e252c", "#ff9fc9"],
    ]
    const [background, accent] = palettes[offset]
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480"><rect width="720" height="480" fill="${background}"/><path d="M-50 390 260 40l180 210 135-150 235 270" fill="none" stroke="${accent}" stroke-opacity=".62" stroke-width="2"/><circle cx="${160 + index * 64}" cy="${145 + index * 28}" r="${62 + index * 5}" fill="none" stroke="${accent}" stroke-opacity=".28" stroke-width="2"/><path d="M0 400h720M0 420h720" stroke="${accent}" stroke-opacity=".15"/><text x="42" y="445" fill="${accent}" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">PROJECT ${String(index + 1).padStart(2, "0")} · IN PROGRESS</text></svg>`
    return {
      src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
      title: `Project ${String(index + 1).padStart(2, "0")} · Coming soon`,
    }
  }),
]

type ProjectItem = {
  number: string
  status: string
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

const projects: ProjectItem[] = [
  {
    number: "01",
    status: "UPCOMING PROJECT",
    title: "Vidhya Sarthi",
    description:
      "A browser-based study notes app with local storage, folders, favorites, search, activity tracking, JSON backups, Gemini AI assistance, and optional Firebase Google sign-in.",
    tags: ["JavaScript", "Firebase", "Gemini AI"],
    liveUrl: "https://vidhya-sarthi.vercel.app",
    repoUrl: "https://github.com/madhavsharma2007/vidhya-sarthi",
  },
  {
    number: "02",
    status: "UPCOMING PROJECT",
    title: "AgentForge",
    description:
      "Build, train, and deploy custom AI chatbots with Master AI, private pgvector RAG knowledge bases, multilingual voice chat, lead capture, analytics, and one-click embedding via website widget, public link, or Telegram.",
    tags: ["Next.js 14", "TypeScript", "Firebase Auth", "Supabase pgvector", "Gemini AI"],
    liveUrl: "https://agent-forge-navy-six.vercel.app",
    repoUrl: "https://github.com/madhavsharma2007/AgentForge",
  },
  {
    number: "03",
    status: "CURRENTLY BUILDING",
    title: "Foundations in motion",
    description:
      "I’m working on foundational backend applications in Java and Python. More projects will appear here as they’re ready to share.",
    tags: ["Java", "Python", "Backend"],
  },
]

type LeetCodeStats = {
  total: number
  easy: number
  medium: number
  hard: number
}

function App() {
  const [leetCodeStats, setLeetCodeStats] = useState<LeetCodeStats | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const loadLeetCodeStats = async () => {
      try {
        const response = await fetch("https://leetcode-api-pied.vercel.app/user/MADHAVSHARMA_2007", {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        })

        if (!response.ok) return

        const result = await response.json()
        const submissions = result?.submitStats?.acSubmissionNum

        if (!Array.isArray(submissions)) return

        const counts = Object.fromEntries(
          submissions.map((item: { difficulty: string; count: number }) => [item.difficulty, item.count]),
        )

        setLeetCodeStats({
          total: counts.All ?? 0,
          easy: counts.Easy ?? 0,
          medium: counts.Medium ?? 0,
          hard: counts.Hard ?? 0,
        })
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.warn("Could not load live LeetCode stats.", error)
        }
      }
    }

    void loadLeetCodeStats()
    return () => controller.abort()
  }, [])

  return (
    <>
      <HelixRibbonHero
        brand="Madhav Sharma"
        greeting="Hey, I'm"
        name="Madhav Sharma"
        count="( 2 upcoming · 4 more soon )"
        projects={helixProjects}
        bio="B.Tech CSE student learning by building, solving problems, and sharing the journey."
        links={[
          { label: "About", href: "#about" },
          { label: "Skills", href: "#skills" },
          { label: "Projects", href: "#projects" },
          { label: "Contact", href: "#contact" },
        ]}
        cta={{ label: "Say hello", href: email }}
        background="#101412"
        foreground="#f1f3eb"
      />

      <main>
        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container section-grid">
            <div className="section-heading">
              <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
              <h2 id="about-title">
                Curiosity in.
                <br />
                <span>Good software out.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p className="large-copy">
                I’m passionate about software product engineering and building useful, production-minded applications
                from day one.
              </p>
              <p>
                Right now, I’m strengthening my foundations in data structures, algorithms, and clean architecture. I
                believe the best way to learn is to keep shipping, stay curious, and build alongside great people.
              </p>
              <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
                Follow my journey on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <div className="section-heading section-heading-wide">
              <div>
                <p className="eyebrow">02 / WHAT I’M WORKING WITH</p>
                <h2 id="skills-title">
                  Tools of the <span>trade.</span>
                </h2>
              </div>
              <p className="section-aside">Learning by doing, improving with every project.</p>
            </div>
            <div className="skills-grid">
              <article className="skill-card">
                <span className="card-index">01</span>
                <div className="skill-icon" aria-hidden="true">⌘</div>
                <h3>Core tech</h3>
                <p>Languages and fundamentals I use to turn ideas into working software.</p>
                <div className="tag-list">
                  <span>Java</span>
                  <span>Python</span>
                  <span>OOP</span>
                </div>
              </article>
              <article className="skill-card">
                <span className="card-index">02</span>
                <div className="skill-icon" aria-hidden="true">↗</div>
                <h3>Developer toolkit</h3>
                <p>A practical setup for writing, managing, and shipping code.</p>
                <div className="tag-list">
                  <span>Git &amp; GitHub</span>
                  <span>VS Code</span>
                  <span>Terminal</span>
                </div>
              </article>
              <article className="skill-card">
                <span className="card-index">03</span>
                <div className="skill-icon" aria-hidden="true">✳</div>
                <h3>Growing every day</h3>
                <p>Building stronger engineering foundations while learning mobile app development.</p>
                <div className="tag-list">
                  <span>Data structures</span>
                  <span>Algorithms</span>
                  <span>Flutter</span>
                  <span>Swift</span>
                  <span>Kotlin</span>
                  <span>Clean code</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="practice-section" aria-labelledby="practice-title">
          <div className="container practice-card">
            <div className="practice-mark" aria-hidden="true">↗</div>
            <div className="practice-copy">
              <p className="eyebrow">03 / SHOWING UP, EVERY DAY</p>
              <h2 id="practice-title">
                Practice. Progress.
                <br />
                <span>Repeat.</span>
              </h2>
              <p>
                Arrays, recursion, algorithms, and lots of little lessons. I’m building consistency through daily
                practice and shipping Java and Python experiments as I learn.
              </p>
              <a className="button button-light" href={leetCode} target="_blank" rel="noopener noreferrer">
                Find me on LeetCode <span aria-hidden="true">↗</span>
              </a>
            </div>
            <a
              className="leetcode-card"
              href={leetCode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Madhav Sharma's LeetCode profile"
            >
              <span className="leetcode-card-label">QUESTIONS SOLVED</span>
              <strong className="leetcode-total">
                {leetCodeStats ? leetCodeStats.total : "—"}
              </strong>
              <div className="leetcode-breakdown" aria-label="LeetCode questions solved by difficulty">
                <span><b>{leetCodeStats ? leetCodeStats.easy : "—"}</b> Easy</span>
                <span><b>{leetCodeStats ? leetCodeStats.medium : "—"}</b> Medium</span>
                <span><b>{leetCodeStats ? leetCodeStats.hard : "—"}</b> Hard</span>
              </div>
              <span className="leetcode-live">
                <i aria-hidden="true" />
                LIVE PROFILE
              </span>
            </a>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading section-heading-wide">
              <div>
                <p className="eyebrow">04 / SELECTED WORK</p>
                <h2 id="projects-title">
                  Projects in <span>progress.</span>
                </h2>
              </div>
              <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
                View GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="projects-list">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-content">
                    <p className="eyebrow">{project.status}</p>
                    <h3>
                      {project.liveUrl ? (
                        <a
                          className="project-card-link"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {(project.liveUrl || project.repoUrl) && (
                      <div className="project-links">
                        {project.liveUrl && (
                          <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            Live preview <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a className="text-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                            Source code <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  {project.liveUrl || project.repoUrl ? (
                    <a
                      className="project-arrow"
                      href={project.liveUrl ?? project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                    >
                      ↗
                    </a>
                  ) : (
                    <div className="project-arrow" aria-hidden="true">↗</div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">HAVE AN IDEA? LET’S TALK</p>
              <h2 id="contact-title">
                Let’s build something
                <br />
                <span>together.</span>
              </h2>
            </div>
            <a className="button button-primary" href={email}>
              Say hello <span aria-hidden="true">↗</span>
            </a>
            <div className="social-links" aria-label="Social profiles">
              <a href={email} target="_blank" rel="noopener noreferrer" aria-label="Email">
                <img src={gmailIcon} alt="" />
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <img src={githubIcon} alt="" />
              </a>
              <a
                href="https://www.linkedin.com/in/madhav-sharma-61468b39b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <img src={linkedInIcon} alt="" />
              </a>
              <a href={leetCode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                <img src={leetCodeIcon} alt="" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            MS<span>.</span>
          </a>
          <p>Designed with curiosity. Built by Madhav Sharma.</p>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="container footer-email-row" aria-label="Email addresses">
          <a href="mailto:madhavsharma28812@gmail.com">madhavsharma28812@gmail.com</a>
          <a href="mailto:madhavsharma22una@gmail.com">madhavsharma22una@gmail.com</a>
        </div>
      </footer>
    </>
  )
}

export default App
