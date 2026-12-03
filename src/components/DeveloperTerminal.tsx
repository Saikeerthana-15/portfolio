import { FormEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Terminal as TerminalIcon, X } from 'lucide-react'
import {
  ABOUT_DATA,
  ACHIEVEMENT,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData'

interface DeveloperTerminalProps {
  open: boolean
  onClose: () => void
}

interface TerminalEntry {
  id: number
  command?: string
  lines: string[]
  tone?: 'default' | 'accent' | 'error'
}

const VALID_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'agentshield',
  'supplychainx',
  'sdpt',
  'education',
  'certifications',
  'contact',
  'github',
  'linkedin',
  'clear',
] as const

function getCommandOutput(cmd: string): { lines: string[]; tone?: TerminalEntry['tone']; action?: 'clear' | 'github' | 'linkedin' } {
  const normalized = cmd.trim().toLowerCase()

  switch (normalized) {
    case 'help':
      return {
        tone: 'accent',
        lines: [
          'Available commands:',
          '  about           Display professional introduction',
          '  skills          Display technical skill categories',
          '  projects        List featured projects',
          '  agentshield     AgentShield case study summary',
          '  supplychainx    SupplyChainX case study summary',
          '  sdpt            Software Dependency Provenance Tracker summary',
          '  education       Display academic timeline',
          '  certifications  Display SIH achievement and certifications',
          '  contact         Display email, GitHub, LinkedIn, location',
          '  github          Open GitHub profile in a new tab',
          '  linkedin        Open LinkedIn profile in a new tab',
          '  clear           Clear terminal output',
        ],
      }

    case 'about':
      return {
        lines: [
          `${PROFILE.name} — ${PROFILE.degree}`,
          `${PROFILE.college} | Graduating ${PROFILE.graduation} | CGPA: ${PROFILE.cgpa}`,
          `Status: ${PROFILE.status}`,
          '',
          ...ABOUT_DATA.paragraphs,
        ],
      }

    case 'skills':
      return {
        lines: SKILL_CATEGORIES.map(
          (cat) => `[${cat.title}] ${cat.items.join(', ')}`
        ),
      }

    case 'projects':
      return {
        lines: PROJECTS.flatMap((p) => [
          `${p.number}. ${p.name}${p.shortName ? ` (${p.shortName})` : ''} — ${p.fullTitle}`,
          `   Category: ${p.category}`,
          `   Stack: ${p.technologies.join(', ')}`,
        ]),
      }

    case 'agentshield': {
      const p = PROJECTS[0]
      return {
        tone: 'accent',
        lines: [
          `${p.name} — ${p.fullTitle}`,
          `Category: ${p.category}`,
          `Overview: ${p.description}`,
          `Problem: ${p.problem}`,
          `Solution: ${p.solution}`,
          `Contribution:`,
          ...p.contribution.map((c) => `  - ${c}`),
          `Tech Stack: ${p.technologies.join(', ')}`,
        ],
      }
    }

    case 'supplychainx': {
      const p = PROJECTS[1]
      return {
        tone: 'accent',
        lines: [
          `${p.name} — ${p.fullTitle}`,
          `Category: ${p.category}`,
          `Overview: ${p.description}`,
          `Problem: ${p.problem}`,
          `Solution: ${p.solution}`,
          `Implementation:`,
          ...p.contribution.map((c) => `  - ${c}`),
          `Tech Stack: ${p.technologies.join(', ')}`,
        ],
      }
    }

    case 'sdpt': {
      const p = PROJECTS[2]
      return {
        tone: 'accent',
        lines: [
          `${p.name} (${p.shortName})`,
          `Category: ${p.category}`,
          `Overview: ${p.description}`,
          `Problem: ${p.problem}`,
          `Solution: ${p.solution}`,
          `Implementation:`,
          ...p.contribution.map((c) => `  - ${c}`),
          `Tech Stack: ${p.technologies.join(', ')}`,
        ],
      }
    }

    case 'education':
      return {
        lines: EDUCATION.map(
          (e) =>
            `${e.number}. ${e.institution} (${e.location}) | ${e.degree} | ${e.period} | ${e.scoreLabel}: ${e.scoreValue}`
        ),
      }

    case 'certifications':
      return {
        lines: [
          `ACHIEVEMENT: ${ACHIEVEMENT.title}`,
          '',
          'CERTIFICATIONS:',
          ...CERTIFICATIONS.map((c) => `  • ${c.provider}: ${c.courses.join(', ')}`),
        ],
      }

    case 'contact':
      return {
        lines: [
          `Email:    ${PROFILE.email}`,
          `GitHub:   ${PROFILE.github}`,
          `LinkedIn: ${PROFILE.linkedin}`,
          `Location: ${PROFILE.location}`,
        ],
      }

    case 'github':
      return {
        action: 'github',
        tone: 'accent',
        lines: [`Opening GitHub profile: ${PROFILE.github}`],
      }

    case 'linkedin':
      return {
        action: 'linkedin',
        tone: 'accent',
        lines: [`Opening LinkedIn profile: ${PROFILE.linkedin}`],
      }

    case 'clear':
      return { action: 'clear', lines: [] }

    default:
      return {
        tone: 'error',
        lines: [`Command not found: "${cmd}". Type "help" to see available commands.`],
      }
  }
}

export function DeveloperTerminal({ open, onClose }: DeveloperTerminalProps) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      tone: 'accent',
      lines: [
        'keerthana@portfolio interactive shell — initialized.',
        'Type "help" to list commands or click a shortcut below.',
      ],
    },
  ])
  const [typingEntryId, setTypingEntryId] = useState<number | null>(null)
  const [visibleLineCount, setVisibleLineCount] = useState<number>(999)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const nextIdRef = useRef(2)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  // Subtle line-by-line typing reveal for newest terminal entry
  useEffect(() => {
    if (typingEntryId === null) return
    const current = entries.find((entry) => entry.id === typingEntryId)
    if (!current) return

    if (visibleLineCount >= current.lines.length) {
      setTypingEntryId(null)
      return
    }

    const timer = window.setTimeout(() => {
      setVisibleLineCount((prev) => prev + 1)
    }, 28)

    return () => window.clearTimeout(timer)
  }, [typingEntryId, visibleLineCount, entries])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries, visibleLineCount])

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim()
    if (!trimmed) return

    const result = getCommandOutput(trimmed)
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistoryIndex(-1)
    setInput('')

    if (result.action === 'clear') {
      setEntries([])
      setTypingEntryId(null)
      return
    }

    if (result.action === 'github') {
      window.open(PROFILE.github, '_blank', 'noopener,noreferrer')
    } else if (result.action === 'linkedin') {
      window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer')
    }

    const id = nextIdRef.current++
    setEntries((prev) => [
      ...prev,
      {
        id,
        command: trimmed,
        lines: result.lines,
        tone: result.tone,
      },
    ])
    setTypingEntryId(id)
    setVisibleLineCount(1)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    executeCommand(input)
  }

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const nextIdx = Math.min(historyIndex + 1, history.length - 1)
      setHistoryIndex(nextIdx)
      setInput(history[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        const nextIdx = historyIndex - 1
        setHistoryIndex(nextIdx)
        setInput(history[nextIdx])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const current = input.trim().toLowerCase()
      if (!current) return
      const match = VALID_COMMANDS.find((cmd) => cmd.startsWith(current))
      if (match) setInput(match)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.focus()
            }}
            className="flex h-[82vh] max-h-[680px] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#08090D] shadow-2xl"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#12151D] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#63D9E8]/70" />
                <div className="ml-2 flex items-center gap-2 font-mono text-xs text-[#F5F5F7]">
                  <TerminalIcon className="h-3.5 w-3.5 text-[#63D9E8]" />
                  <span>keerthana@portfolio</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-[#08090D] text-[#A3A6B5] transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-[#10121A] px-4 py-2.5">
              {['help', 'about', 'skills', 'projects', 'agentshield', 'supplychainx', 'sdpt', 'contact', 'clear'].map(
                (cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded border border-white/[0.08] bg-[#12151D] px-2 py-0.5 font-mono text-[11px] text-[#A3A6B5] transition-colors hover:border-[#63D9E8]/50 hover:text-[#F5F5F7]"
                  >
                    {cmd}
                  </button>
                )
              )}
            </div>

            {/* Output Stream */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-5 sm:text-[13px]"
            >
              {entries.map((entry) => {
                const linesToShow =
                  entry.id === typingEntryId
                    ? entry.lines.slice(0, visibleLineCount)
                    : entry.lines

                return (
                  <div key={entry.id} className="space-y-1">
                    {entry.command && (
                      <div className="flex items-center gap-2 text-[#F5F5F7]">
                        <span className="text-[#8B5CF6]">keerthana@portfolio:~$</span>
                        <span>{entry.command}</span>
                      </div>
                    )}
                    <div
                      className={`whitespace-pre-wrap ${
                        entry.tone === 'error'
                          ? 'text-rose-400'
                          : entry.tone === 'accent'
                          ? 'text-[#63D9E8]'
                          : 'text-[#A3A6B5]'
                      }`}
                    >
                      {linesToShow.map((line, i) => (
                        <div key={i}>{line || '\u00A0'}</div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Command Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-[#10121A] px-4 py-3 font-mono text-xs sm:px-5 sm:text-[13px]"
            >
              <label htmlFor="terminal-input" className="shrink-0 text-[#8B5CF6]">
                keerthana@portfolio:~$
              </label>
              <input
                ref={inputRef}
                id="terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command (e.g. help, agentshield)..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[#F5F5F7] placeholder:text-[#A3A6B5]/40 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
