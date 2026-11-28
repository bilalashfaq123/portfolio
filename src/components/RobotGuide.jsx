import { useEffect, useState } from 'react'
import { FiArrowRight, FiX } from 'react-icons/fi'

const stops = [
  {
    id: 'home',
    title: 'Hello, visitor',
    message:
      'I’m Byte, Bilal’s on-call companion. This is where C++, payments and a little paranoia about lost transactions come together. Shall we trace it?',
    next: 'Meet Bilal',
    mood: 'wave',
  },
  {
    id: 'about',
    title: 'Meet the engineer behind the switch.',
    message:
      'Bilal has spent 5+ years building C++ backends where every message is money: ISO 8583, RAAST, card networks.',
    next: 'Inspect the systems',
    mood: 'curious',
  },
  {
    id: 'systems',
    title: 'Problems turned into systems.',
    message:
      'Real-time pipelines, a C++ to JavaScript bridge, zero-loss upgrades and secure databases. Filter by area to see what was built and why.',
    next: 'Open the toolkit',
    mood: 'excited',
  },
  {
    id: 'toolkit',
    title: 'A peek inside the toolbox.',
    message:
      'Modern C++ and Linux for speed. Redis Streams and Kubernetes for scale. Prometheus and GDB for when things go wrong.',
    next: 'Read the run log',
    mood: 'thinking',
  },
  {
    id: 'experience',
    title: 'Five roles. One thread.',
    message:
      'From TPS Worldwide to Technomos IT, the common thread is money that moves correctly, quickly, and every time.',
    next: 'See the ventures',
    mood: 'proud',
  },
  {
    id: 'ventures',
    title: 'Two businesses on the side.',
    message:
      'Bilal co-founded The Asset Makers, a construction company, and Biya Modest Wear, an online abaya store.',
    next: 'Check the credentials',
    mood: 'excited',
  },
  {
    id: 'credentials',
    title: 'The paperwork.',
    message:
      'A CS degree from FAST-NUCES, IBM Data Science, and a Kubernetes certification (CKAD) currently in progress.',
    next: 'Start a conversation',
    mood: 'curious',
  },
  {
    id: 'contact',
    title: 'Your turn to send a message.',
    message:
      'Have a role, a payments problem, or a latency budget to hit? Write to Bilal directly or connect on LinkedIn.',
    next: 'Back to the top',
    mood: 'wave',
  },
]

function RobotDrawing({ mood }) {
  return (
    <svg className={`pip-drawing pip-${mood}`} viewBox="0 0 100 110" aria-hidden="true">
      <ellipse cx="50" cy="103" rx="25" ry="4" fill="#262c2718" />
      <g className="pip-character" stroke="#262c27" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M36 86v10h-9M63 86v10h9" fill="none" />
        <rect x="28" y="62" width="44" height="27" rx="10" fill="#335ad4" />
        <path d="M37 70l-3 3 3 3M45 70l3 3-3 3" stroke="#c9d4ff" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="61" cy="77" r="3" fill="#e6b17b" stroke="none" />
        <path d="M50 24V13" />
        <circle cx="50" cy="10" r="4" fill="#c65a2e" />
        <rect x="17" y="37" width="8" height="16" rx="3" fill="#c3cbbb" />
        <rect x="75" y="37" width="8" height="16" rx="3" fill="#c3cbbb" />
        <rect x="23" y="24" width="54" height="39" rx="12" fill="#f7f6ef" />
        <rect x="30" y="32" width="40" height="22" rx="7" fill="#262c27" stroke="none" />
        <g className="pip-eyes" fill="#bcd99c" stroke="none">
          <rect x="38" y="38" width="5" height="8" rx="2.5" />
          <rect x="57" y="38" width="5" height="8" rx="2.5" />
        </g>
        <path d="M46 49q4 3 8 0" fill="none" stroke="#bcd99c" strokeWidth="1.5" />
        <path d="M28 70L17 80" fill="none" strokeLinecap="round" />
        <g className="pip-arm">
          <path d="M72 70l12-10V48" fill="none" strokeLinecap="round" />
          <circle cx="84" cy="46" r="4" fill="#e6b17b" />
        </g>
      </g>
    </svg>
  )
}

export default function RobotGuide() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(() => {
    try {
      return window.sessionStorage.getItem('portfolio-byte-minimised') !== 'true'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!window.IntersectionObserver) return
    let observer
    function observeSections() {
      observer?.disconnect()
      const visible = new Map()
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visible.set(entry.target.id, entry.target)
            else visible.delete(entry.target.id)
          })
          const anchor = window.innerHeight * 0.15
          const nearest = [...visible.values()].sort(
            (a, b) =>
              Math.abs(a.getBoundingClientRect().top - anchor) -
              Math.abs(b.getBoundingClientRect().top - anchor)
          )[0]
          if (nearest) setActive(nearest.id)
        },
        {
          rootMargin: `-${Math.round(window.innerHeight * 0.15)}px 0px -${Math.round(window.innerHeight * 0.55)}px 0px`,
          threshold: 0,
        }
      )
      stops.forEach((stop) => {
        const section = document.getElementById(stop.id)
        if (section) observer.observe(section)
      })
    }
    observeSections()
    window.addEventListener('resize', observeSections)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [])

  function toggleOpen() {
    setOpen((value) => {
      const next = !value
      try {
        window.sessionStorage.setItem('portfolio-byte-minimised', String(!next))
      } catch {
        /* Works without storage too. */
      }
      return next
    })
  }

  const index = Math.max(0, stops.findIndex((stop) => stop.id === active))
  const stop = stops[index]
  const nextStop = stops[(index + 1) % stops.length]

  return (
    <aside
      className={`robot-guide ${open ? 'is-open' : ''}`}
      style={{ '--guide-offset': `${(index % 3) * 12}px` }}
      aria-label="Byte, your portfolio guide"
    >
      {open && (
        <div className="robot-bubble" id="byte-message">
          <div className="robot-bubble-top">
            <span>BYTE / ON-CALL COMPANION</span>
            <button type="button" onClick={toggleOpen} aria-label="Minimise robot guide">
              <FiX />
            </button>
          </div>
          <div key={active} className="robot-message">
            <h2>{stop.title}</h2>
            <p>{stop.message}</p>
          </div>
          <div className="robot-bubble-bottom">
            <span>
              0{index + 1} / 0{stops.length}
            </span>
            <a href={`#${nextStop.id}`} onClick={() => setActive(nextStop.id)}>
              {stop.next} <FiArrowRight />
            </a>
          </div>
        </div>
      )}
      <button
        className="robot-toggle"
        type="button"
        onClick={toggleOpen}
        aria-label={open ? 'Minimise robot guide' : 'Open robot guide'}
        aria-expanded={open}
        aria-controls="byte-message"
      >
        <span key={active} className="robot-arrival">
          <RobotDrawing mood={stop.mood} />
        </span>
        <span className="robot-name">
          Byte <span>●</span>
        </span>
      </button>
    </aside>
  )
}
