import { useEffect, useState } from "react"
import githubIcon from "../images/github logo.png"
import gmailIcon from "../images/google  gmail.png"
import leetCodeIcon from "../images/leetcode.png"
import linkedInIcon from "../images/linked in.png"
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"

const email = "mailto:madhavsharma28812@gmail.com"
const github = "https://github.com/madhavsharma2007"
const leetCode = "https://leetcode.com/in/MADHAVSHARMA_2007"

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
        count="( 6 projects coming soon )"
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
            <article className="project-card">
              <div className="project-number">01</div>
              <div className="project-content">
                <p className="eyebrow">CURRENTLY BUILDING</p>
                <h3>Foundations in motion</h3>
                <p>
                  I’m working on foundational backend applications in Java and Python. More projects will appear here
                  as they’re ready to share.
                </p>
                <div className="tag-list">
                  <span>Java</span>
                  <span>Python</span>
                  <span>Backend</span>
                </div>
              </div>
              <div className="project-arrow" aria-hidden="true">↗</div>
            </article>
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
