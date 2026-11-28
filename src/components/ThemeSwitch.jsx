import { useEffect, useRef, useState } from 'react'
import { FiCheck, FiChevronDown, FiMonitor, FiMoon, FiSun } from 'react-icons/fi'

const modes = [
  { value: 'auto', label: 'Auto', description: 'Follow your device', Icon: FiMonitor },
  { value: 'light', label: 'Light', description: 'Paper & ink', Icon: FiSun },
  { value: 'dark', label: 'Dark', description: 'Terminal black', Icon: FiMoon },
]
const choices = modes.map((mode) => mode.value)

function savedPreference() {
  try {
    const saved = window.localStorage.getItem('portfolio-theme')
    return choices.includes(saved) ? saved : 'auto'
  } catch {
    return 'auto'
  }
}

export default function ThemeSwitch() {
  const [preference, setPreference] = useState(savedPreference)
  const [open, setOpen] = useState(false)
  const container = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!container.current?.contains(event.target)) setOpen(false)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  useEffect(() => {
    const system = window.matchMedia?.('(prefers-color-scheme: dark)')
    function applyTheme() {
      const theme = preference === 'auto' ? (system?.matches ? 'dark' : 'light') : preference
      document.documentElement.dataset.theme = theme
      document.documentElement.style.colorScheme = theme
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', theme === 'dark' ? '#000000' : '#f7f6ef')
    }
    applyTheme()
    try {
      window.localStorage.setItem('portfolio-theme', preference)
    } catch {
      /* Theme switching still works if storage is blocked. */
    }
    system?.addEventListener('change', applyTheme)
    return () => system?.removeEventListener('change', applyTheme)
  }, [preference])

  const selected = modes.find((mode) => mode.value === preference)
  const Icon = selected.Icon
  return (
    <div
      className="theme-switch"
      ref={container}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        className="theme-trigger"
        ref={trigger}
        type="button"
        aria-label="Colour theme"
        aria-expanded={open}
        aria-controls="theme-options"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon aria-hidden="true" />
        <span>{selected.label}</span>
        <FiChevronDown className="theme-chevron" aria-hidden="true" />
      </button>
      {open && (
        <div className="theme-options" id="theme-options" role="group" aria-label="Choose colour theme">
          <p className="theme-options-heading">CONSOLE / APPEARANCE</p>
          {modes.map(({ value, label, description, Icon: ModeIcon }) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-pressed={preference === value}
              onClick={() => {
                setPreference(value)
                setOpen(false)
                trigger.current?.focus()
              }}
            >
              <ModeIcon aria-hidden="true" />
              <span>
                <strong>{label}</strong>
                <small>{description}</small>
              </span>
              {preference === value && <FiCheck className="theme-check" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
