import { useEffect, useState } from 'react'
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiBookOpen,
  FiBox,
  FiCloud,
  FiCode,
  FiDownload,
  FiCpu,
  FiCreditCard,
  FiDatabase,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiPhone,
  FiTool,
  FiX,
} from 'react-icons/fi'
import RobotGuide from './components/RobotGuide.jsx'
import ThemeSwitch from './components/ThemeSwitch.jsx'
import {
  credentials,
  experience,
  profile,
  results,
  skills,
  systemCategories,
  systems,
  toolkit,
  ventures,
} from './data/profile.js'

const icons = {
  cpu: FiCpu,
  code: FiCode,
  card: FiCreditCard,
  cloud: FiCloud,
  db: FiDatabase,
  tool: FiTool,
  grad: FiBookOpen,
  k8s: FiBox,
  award: FiAward,
  globe: FiGlobe,
}

/* ---------- Hero: typing C++ cell ---------- */

const asset = (file) => `${import.meta.env.BASE_URL}${file}`

const consumerCode = `#include <sw/redis++/redis++.h>
// Every message counts. None get lost.
auto redis = Redis("tcp://127.0.0.1:6379");

while (running) {
  auto batch = consume("txn:stream", group, 50);
  for (auto& [id, fields] : batch) {
    auto msg = iso8583::parse(fields["raw"]);
    pool.submit(route, std::move(msg));
    redis.xack("txn:stream", group, id);
  }
}`

const cppKeywords = /^(#include|auto|while|for|const|return|std|using|namespace)$/

function CodeCell() {
  const [visible, setVisible] = useState(0)
  const [run, setRun] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(Boolean(preference?.matches))
    update()
    preference?.addEventListener('change', update)
    return () => preference?.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setVisible((count) => {
        const next = Math.min(count + 3, consumerCode.length)
        if (next === consumerCode.length) window.clearInterval(timer)
        return next
      })
    }, 30)
    return () => window.clearInterval(timer)
  }, [run, reducedMotion])

  const complete = reducedMotion || visible === consumerCode.length
  const code = reducedMotion ? consumerCode : consumerCode.slice(0, visible)
  const tokens = code.split(
    /(\/\/[^\n]*|"[^"\n]*"|#include|\b(?:auto|while|for|const|return|std|using|namespace)\b|\b\d+\b)/g
  )
  return (
    <div className="notebook">
      <div className="notebook-toolbar">
        <span>
          <span className="notebook-logo">◌</span> txn_consumer.cpp
        </span>
        <button
          type="button"
          onClick={() => {
            setVisible(0)
            setRun((value) => value + 1)
          }}
          aria-label="Replay code typing animation"
        >
          ↻ Replay
        </button>
      </div>
      <div className="notebook-cell">
        <span className="cell-prompt" aria-hidden="true">
          [{complete ? '✓' : ' '}]
        </span>
        <div className="cell-code">
          <pre aria-hidden="true">
            <code>
              {tokens.map((token, index) => (
                <span
                  key={index}
                  className={
                    token.startsWith('//')
                      ? 'syntax-comment'
                      : token.startsWith('"')
                        ? 'syntax-string'
                        : cppKeywords.test(token)
                          ? 'syntax-keyword'
                          : /^\d+$/.test(token)
                            ? 'syntax-number'
                            : undefined
                  }
                >
                  {token}
                </span>
              ))}
              {!complete && <span className="typing-cursor">▏</span>}
            </code>
          </pre>
          <pre className="sr-only">
            <code>{consumerCode}</code>
          </pre>
        </div>
      </div>
      <div className="notebook-status">
        <span className={complete ? 'kernel-ready' : ''}>●</span>{' '}
        {complete ? 'Build succeeded · 0 warnings' : 'Compiling…'}
        <span>Illustrative code · C++20</span>
      </div>
    </div>
  )
}

/* ---------- Hero: ISO 8583 decoder ---------- */

const requestFields = [
  { de: 'MTI', value: '0200', meaning: 'Financial request' },
  { de: 'DE 2', value: '4111 11•• •••• 1111', meaning: 'Primary account no.', bit: 2 },
  { de: 'DE 3', value: '000000', meaning: 'Processing code · purchase', bit: 3 },
  { de: 'DE 4', value: '000000150000', meaning: 'Amount · 1,500.00', bit: 4 },
  { de: 'DE 7', value: '1109143052', meaning: 'Transmission date/time', bit: 7 },
  { de: 'DE 11', value: '004217', meaning: 'System trace audit no.', bit: 11 },
  { de: 'DE 41', value: 'TERM0042', meaning: 'Terminal ID', bit: 41 },
  { de: 'DE 49', value: '586', meaning: 'Currency · PKR', bit: 49 },
]

const responseFields = [
  { de: 'MTI', value: '0210', meaning: 'Financial response', changed: true },
  ...requestFields.slice(1, 6),
  { de: 'DE 38', value: 'A7K29Q', meaning: 'Authorisation code', bit: 38, changed: true },
  { de: 'DE 39', value: '00', meaning: 'Response · approved', bit: 39, changed: true },
  ...requestFields.slice(6),
]

function bitmapHex(fields) {
  const bits = new Set(fields.map((field) => field.bit).filter(Boolean))
  let binary = ''
  for (let i = 1; i <= 64; i += 1) binary += bits.has(i) ? '1' : '0'
  return binary
    .match(/.{4}/g)
    .map((nibble) => parseInt(nibble, 2).toString(16).toUpperCase())
    .join('')
}

function MessageDecoder() {
  const [direction, setDirection] = useState('request')
  const fields = direction === 'request' ? requestFields : responseFields
  const present = new Set(fields.map((field) => field.bit).filter(Boolean))
  const changedBits = new Set(fields.filter((f) => f.changed && f.bit).map((f) => f.bit))

  return (
    <div className="analysis-workspace">
      <div className="workspace-title">
        <span>
          <i /> TXN LOG / 001
        </span>
        <span>Following one card payment through the switch</span>
        <span>C++20</span>
      </div>
      <div className="workspace-body">
        <div className="workspace-input">
          <p className="cell-label">01 — CONSUME. PARSE. ROUTE.</p>
          <CodeCell />
          <p className="workspace-caption">
            A dozen lines of C++. Behind them: acknowledgements, retries, and a promise that nothing is lost.
          </p>
        </div>
        <div className="workspace-output">
          <div className="output-heading">
            <p className="cell-label">02 — DECODE THE MESSAGE.</p>
            <span>stdout</span>
          </div>
          <div className="chart-heading">
            <h3>Inside an ISO 8583 message.</h3>
            <span>FIG. 01</span>
          </div>
          <div className="iso-bitmap" aria-hidden="true">
            {Array.from({ length: 64 }, (_, i) => (
              <span
                key={i}
                className={present.has(i + 1) ? (changedBits.has(i + 1) ? 'on changed' : 'on') : ''}
              />
            ))}
          </div>
          <p className="iso-bitmap-label">
            PRIMARY BITMAP <span>{bitmapHex(fields)}</span>
          </p>
          <table className="iso-table">
            <caption className="sr-only">
              Decoded fields of a synthetic ISO 8583 {direction === 'request' ? '0200 request' : '0210 response'}
            </caption>
            <tbody>
              {fields.map((field) => (
                <tr key={field.de} className={field.changed ? 'changed' : undefined}>
                  <th scope="row">{field.de}</th>
                  <td className="iso-value">{field.value}</td>
                  <td className="iso-meaning">{field.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="plot-controls">
            <button aria-pressed={direction === 'request'} onClick={() => setDirection('request')}>
              <span className="legend-line" /> 0200 Request
            </button>
            <button aria-pressed={direction === 'response'} onClick={() => setDirection('response')}>
              <span className="legend-residual" /> 0210 Response
            </button>
          </div>
          <div className="output-summary">
            <span>fields = {fields.length - 1}</span>
            <span>ISO 8583:1987</span>
            <span>Synthetic message · interactive illustration</span>
          </div>
        </div>
      </div>
      <div className="workspace-footer">
        <span className="kernel-dot" /> A working mindset: receive → validate → route → reconcile
        <span>Toggle request / response ↗</span>
      </div>
    </div>
  )
}

/* ---------- System figures ---------- */

function SystemFigure({ type }) {
  const label = { fill: 'var(--blue)', stroke: 'none', fontSize: 10 }
  const muted = { fill: 'var(--muted)', stroke: 'none', fontSize: 9 }
  const box = { fill: 'var(--surface)', stroke: 'var(--blue)', strokeWidth: 1.5 }
  const wash = { fill: 'var(--blue-wash)', stroke: 'var(--blue)', strokeWidth: 1.5 }

  const figures = {
    bridge: (
      <g>
        <rect x="8" y="50" width="72" height="50" {...wash} />
        <text x="18" y="72" {...label}>Node.js</text>
        <text x="18" y="88" {...muted}>JavaScript</text>
        <rect x="100" y="60" width="60" height="30" fill="var(--tag)" stroke="var(--rust)" strokeWidth="1.5" />
        <text x="112" y="79" fill="var(--rust)" fontSize="10">N-API</text>
        <rect x="180" y="50" width="72" height="50" {...box} />
        <text x="196" y="72" {...label}>C++ core</text>
        <text x="196" y="88" {...muted}>native</text>
        <path d="M80 70H100M160 70H180" stroke="var(--blue)" strokeWidth="1.5" />
        <path d="M100 82H80M180 82H160" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="8" y="146" {...muted}>call → marshal → run native → return</text>
      </g>
    ),
    stream: (
      <g>
        <rect x="8" y="60" width="44" height="30" {...wash} />
        <text x="14" y="79" {...label}>ISO in</text>
        <line x1="52" y1="75" x2="150" y2="75" stroke="var(--line)" strokeWidth="1.5" />
        {[60, 78, 96, 114, 132].map((x) => (
          <rect key={x} x={x} y="69" width="12" height="12" fill="var(--rust)" opacity={0.35 + (x - 60) / 120} />
        ))}
        {[35, 75, 115].map((y, i) => (
          <g key={y}>
            <path d={`M150 75 L185 ${y}`} fill="none" stroke="var(--blue)" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="185" y={y - 13} width="62" height="26" {...box} />
            <text x="193" y={y + 4} {...label}>worker {i + 1}</text>
          </g>
        ))}
        <text x="8" y="146" {...muted}>XREADGROUP → process → XACK</text>
      </g>
    ),
    bluegreen: (
      <g>
        <rect x="12" y="58" width="58" height="34" {...box} />
        <text x="22" y="79" {...label}>router</text>
        <path d="M70 70 L165 38" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M70 80 L165 112" fill="none" stroke="var(--green)" strokeWidth="2.5" />
        <rect x="165" y="20" width="82" height="36" {...wash} />
        <text x="174" y="42" {...label}>BLUE · v1</text>
        <rect x="165" y="94" width="82" height="36" fill="var(--tag)" stroke="var(--green)" strokeWidth="1.5" />
        <text x="174" y="116" fill="var(--green)" fontSize="10">GREEN · v2</text>
        <text x="12" y="146" {...muted}>drain → switch → 0 lost</text>
      </g>
    ),
    monitor: (
      <g>
        <path d="M22 12V122H248" fill="none" stroke="var(--line)" />
        <line x1="22" y1="60" x2="248" y2="60" stroke="var(--rust)" strokeDasharray="3 4" />
        <text x="200" y="54" fill="var(--rust)" fontSize="9">alert</text>
        <polyline
          points="24,108 44,100 64,104 84,32 104,96 124,90 144,40 160,98 176,106 196,104 216,108 246,106"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="2"
        />
        <line x1="168" y1="14" x2="168" y2="122" stroke="var(--green)" strokeDasharray="2 3" />
        <text x="172" y="24" fill="var(--green)" fontSize="9">fix</text>
        <text x="22" y="146" {...muted}>metrics → core dump → root cause</text>
      </g>
    ),
    raast: (
      <g>
        <rect x="8" y="58" width="60" height="34" {...box} />
        <text x="18" y="79" {...label}>Bank A</text>
        <rect x="100" y="50" width="60" height="50" {...wash} />
        <text x="117" y="79" fill="var(--blue)" fontSize="12" fontWeight="600">CAS</text>
        <rect x="192" y="58" width="60" height="34" {...box} />
        <text x="202" y="79" {...label}>Bank B</text>
        <path d="M68 75H100M160 75H192" stroke="var(--blue)" strokeWidth="1.5" />
        <path d="M94 71l6 4-6 4M186 71l6 4-6 4" fill="none" stroke="var(--blue)" strokeWidth="1.5" />
        <text x="111" y="38" fill="var(--rust)" fontSize="10" letterSpacing="1">RAAST</text>
        <text x="8" y="146" {...muted}>authenticate → route → settle</text>
      </g>
    ),
    wallet: (
      <g>
        <rect x="16" y="38" width="84" height="62" {...wash} />
        <path d="M28 54h58M28 66h46M28 78h34" stroke="var(--blue)" strokeWidth="1.5" />
        <circle cx="86" cy="88" r="8" fill="var(--rust)" />
        <path d="M100 69 H160" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M154 65l6 4-6 4" fill="none" stroke="var(--muted)" strokeWidth="1.5" />
        <text x="114" y="60" fill="var(--muted)" fontSize="9">mTLS</text>
        <path d="M170 40 v62 a38 10 0 0 0 76 0 v-62" {...box} />
        <ellipse cx="208" cy="40" rx="38" ry="10" {...box} />
        <text x="190" y="80" {...label}>Oracle</text>
        <text x="16" y="146" {...muted}>no passwords on the wire</text>
      </g>
    ),
    pool: (
      <g>
        <rect x="8" y="55" width="50" height="40" {...box} />
        <text x="22" y="79" {...label}>app</text>
        <rect x="88" y="35" width="84" height="80" fill="none" stroke="var(--muted)" strokeDasharray="4 4" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx={108 + (i % 3) * 22}
            cy={62 + Math.floor(i / 3) * 26}
            r="7"
            fill={i < 4 ? 'var(--blue)' : 'var(--matrix-light)'}
          />
        ))}
        <path d="M58 75H88M172 75H202" stroke="var(--blue)" strokeWidth="1.5" />
        <rect x="202" y="55" width="50" height="40" {...wash} />
        <text x="216" y="79" {...label}>pg</text>
        <text x="8" y="146" {...muted}>reuse connections, not licences</text>
      </g>
    ),
  }

  return (
    <svg viewBox="0 0 260 150" className="project-figure" role="img" aria-label={`Illustrative ${type} diagram`}>
      {figures[type]}
    </svg>
  )
}

/* ---------- Contact ---------- */

function ContactForm() {
  const [status, setStatus] = useState('')
  function sendMessage(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      data.get('subject')
    )}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should now open with the message ready to send.')
  }
  return (
    <form onSubmit={sendMessage} className="contact-form">
      <div className="form-row">
        <label>
          Your name
          <input name="name" required autoComplete="name" placeholder="Alex Morgan" />
        </label>
        <label>
          Email address
          <input name="email" type="email" required autoComplete="email" placeholder="alex@company.com" />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" required placeholder="A role, a project, or a latency budget" />
      </label>
      <label>
        Your message
        <textarea name="message" required rows="4" placeholder="Tell me a little about the system you’re building…" />
      </label>
      <button className="button primary">
        Send message <FiArrowUpRight />
      </button>
      <p className="form-status" role="status">
        {status}
      </p>
    </form>
  )
}

/* ---------- Page ---------- */

const indexLinks = [
  ['00', 'Overview', 'home'],
  ['01', 'The engineer', 'about'],
  ['02', 'Systems', 'systems'],
  ['03', 'Toolkit', 'toolkit'],
  ['04', 'Run log', 'experience'],
  ['05', 'Ventures', 'ventures'],
  ['06', 'Credentials', 'credentials'],
  ['07', 'Say hello', 'contact'],
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${profile.name} home`}>
      <img className="brand-mark" src={asset('favicon.svg')} alt="" width="38" height="38" />
      <span>
        {profile.shortName}
        <span className="brand-dot">.</span>
      </span>
    </a>
  )
}

export default function App() {
  const [filter, setFilter] = useState(systemCategories[0])
  const [menuOpen, setMenuOpen] = useState(false)
  const shown = systems
    .map((system, index) => ({ ...system, index }))
    .filter((system) => filter === systemCategories[0] || system.category === filter)

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <Brand />
        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          {[
            ['About', 'about'],
            ['Systems', 'systems'],
            ['Experience', 'experience'],
          ].map(([name, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {name}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <FiArrowUpRight />
          </a>
        </nav>
        <ThemeSwitch />
      </header>

      <aside className="notebook-index" aria-label="Page contents">
        <span className="index-label">CONTENTS</span>
        {indexLinks.map(([number, label, id]) => (
          <a href={`#${id}`} key={id}>
            <span>{number}</span>
            {label}
          </a>
        ))}
        <div className="index-note">
          A record of systems,
          <br />
          incidents, and
          <br />
          things learned.
          <span>++</span>
        </div>
      </aside>

      <main id="main">
        <section id="home" className="hero section-wrap">
          <div className="hero-meta">
            <span>THE ENGINEERING LOG OF {profile.name.toUpperCase()}</span>
            <span className="availability">
              <i /> {profile.availability}
            </span>
          </div>
          <div className="hero-heading">
            <div>
              <p className="intro">{profile.role}</p>
              <h1>
                Every transaction.
                <br />
                Accounted <em>for.</em>
                <span className="headline-dot">*</span>
              </h1>
            </div>
            <div className="hero-margin-note">
              <span className="annotation-mark">↳</span>
              <p>
                I’m {profile.firstName}. I build low-latency{' '}
                <br />
                C++ backends for payments, where{' '}
                <br />a dropped message is someone’s money.
              </p>
              <div className="hero-links">
                <a href="#systems" className="text-link">
                  Inspect my systems <FiArrowDown />
                </a>
                <a href={asset(profile.resume)} className="text-link" download>
                  Download résumé (PDF) <FiDownload />
                </a>
              </div>
            </div>
          </div>
          <MessageDecoder />
          <div className="hero-bottom">
            <span>* 200+ transactions a second, and a habit of counting every one.</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin /> Connect on LinkedIn <FiArrowUpRight />
            </a>
          </div>
        </section>

        <div className="tool-strip">
          <span>#INCLUDE TOOLKIT</span>
          {toolkit.map((tool) => (
            <div key={tool}>{tool}</div>
          ))}
        </div>

        <section id="about" className="section-wrap about-section">
          <div>
            <p className="eyebrow">01 / THE ENGINEER</p>
            <h2>
              My favourite question:
              <br />
              “Where did that message go?”<span>.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m a C++ engineer with 5+ years in fintech. I build systems that move large volumes of transactions
              quickly and securely, and that don’t lose any of them.
            </p>
            <p>
              I’ve worked across the whole payment path: ISO 8583 and ISO 20022 messaging, Pakistan’s RAAST
              instant-payment rail, and VISA and Mastercard compliance for multiple banks. I also work on the
              Kubernetes, Redis and Prometheus infrastructure that keeps it running. I’ve written N-API addons that let
              JavaScript call C++ directly, and I build web applications in React and TypeScript. Today I trace live
              card transactions through the TSYS Online system at Technomos IT. Outside work, I co-own two businesses.
            </p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              Get to know me on LinkedIn <FiArrowUpRight />
            </a>
          </div>
        </section>

        <section id="systems" className="projects-section">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / SYSTEM INDEX</p>
                <h2>
                  Seven problems. Seven systems that solved them<span>.</span>
                </h2>
              </div>
              <a
                className="text-link"
                href={profile.github || profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {profile.github ? 'All repositories' : 'Full history on LinkedIn'} <FiArrowUpRight />
              </a>
            </div>
            <div className="filters" aria-label="Filter systems">
              {systemCategories.map((category) => (
                <button
                  key={category}
                  aria-pressed={filter === category}
                  className={filter === category ? 'selected' : ''}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  {category === systemCategories[0] && <span>0{systems.length}</span>}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {shown.map((system) => (
                <article className="project-card" key={system.title}>
                  <div className="project-image">
                    <SystemFigure type={system.visual} />
                    <span className="project-number">SYS. 0{system.index + 1}</span>
                  </div>
                  <div className="project-body">
                    <p className="eyebrow">{system.category}</p>
                    <h3>{system.title}</h3>
                    <p className="project-question">{system.question}</p>
                    <p>{system.text}</p>
                    <p className="project-method">
                      <span>METHOD</span>
                      {system.method}
                    </p>
                    <div className="tags">
                      {system.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="project-source">{system.org}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="toolkit" className="section-wrap skills-section">
          <div>
            <p className="eyebrow">03 / TOOLKIT</p>
            <h2>
              Measure first.
              <br />
              Then optimise<span>.</span>
            </h2>
            <p className="section-description">
              The tools I use to build, ship and debug systems that move money, from the socket up to the dashboard.
            </p>
          </div>
          <div className="skill-list">
            {skills.map(({ icon, title, text }) => {
              const Icon = icons[icon]
              return (
                <div className="skill-item" key={title}>
                  <span className="skill-icon">
                    <Icon />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <FiArrowUpRight />
                </div>
              )
            })}
          </div>
        </section>

        <section id="experience" className="section-wrap experience-section">
          <div className="sticky-heading">
            <p className="eyebrow">04 / RUN LOG</p>
            <h2>
              Outside the IDE.
              <br />
              Inside live payment rails<span>.</span>
            </h2>
            <p className="section-description">
              Five roles since 2020, from enterprise integration to the card-network front line.
            </p>
            <div className="results">
              {results.map((result) => (
                <div key={result.label}>
                  <strong>
                    {result.value}
                    <span>{result.suffix}</span>
                  </strong>
                  <span>{result.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="experience-detail">
            {experience.map((job) => (
              <div className="role" key={job.role + job.period}>
                <div className="experience-title">
                  <h3>
                    {job.role}
                    <span>
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noreferrer">
                          {job.company} ↗
                        </a>
                      ) : (
                        job.company
                      )}
                    </span>
                  </h3>
                  <span>{job.period}</span>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="ventures" className="section-wrap skills-section credentials-section">
          <div>
            <p className="eyebrow">05 / VENTURES</p>
            <h2>
              After hours,
              <br />I build businesses<span>.</span>
            </h2>
            <p className="section-description">
              Two companies I co-founded and co-own.
            </p>
          </div>
          <div className="skill-list">
            {ventures.map((venture) => (
              <a className="skill-item" key={venture.name} href={venture.url} target="_blank" rel="noreferrer">
                <span className="skill-icon">{venture.kind === 'Construction' ? <FiBox /> : <FiCreditCard />}</span>
                <div>
                  <h3>{venture.name}</h3>
                  <p>
                    {venture.role} · {venture.kind} · {venture.domain}
                  </p>
                  <p className="credential-note">{venture.text}</p>
                </div>
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </section>

        <section id="credentials" className="section-wrap skills-section credentials-section">
          <div>
            <p className="eyebrow">06 / CREDENTIALS</p>
            <h2>
              Learning is a<br />
              long-running process<span>.</span>
            </h2>
            <p className="section-description">Formal education, certifications, and language.</p>
          </div>
          <div className="skill-list">
            {credentials.map(({ icon, title, text, note, url }) => {
              const Icon = icons[icon]
              const content = (
                <>
                  <span className="skill-icon">
                    <Icon />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {note && <p className="credential-note">{note}</p>}
                  </div>
                  {url && <FiArrowUpRight />}
                </>
              )
              return url ? (
                <a className="skill-item" key={title} href={url} target="_blank" rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div className="skill-item" key={title}>
                  {content}
                </div>
              )
            })}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-wrap contact-layout">
            <div>
              <p className="eyebrow">07 / OPEN CHANNEL</p>
              <h2>
                Got a system that
                <br />
                can’t drop a message<span>?</span>
              </h2>
              <p className="section-description">
                Hiring for C++, payments or backend reliability? Or have a latency budget that keeps you up at night?
                I’d like to hear about it.
              </p>
              <div className="contact-direct">
                <a className="text-link" href={`mailto:${profile.email}`}>
                  <FiMail /> {profile.email}
                </a>
                <a className="text-link" href={profile.phoneHref}>
                  <FiPhone /> {profile.phone}
                </a>
                <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <FiLinkedin /> Connect on LinkedIn <FiArrowUpRight />
                </a>
                <a className="text-link" href={asset(profile.resume)} download>
                  <FiDownload /> Download résumé (PDF)
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <Brand />
        <p>End of log. Exit code 0.</p>
        <div>
          {profile.github && (
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FiGithub />
            </a>
          )}
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <FiMail />
          </a>
          <a href="#home" aria-label="Back to top">
            <FiArrowRight className="back-top" />
          </a>
        </div>
      </footer>
      <RobotGuide />
    </>
  )
}
