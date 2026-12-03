import { PROFILE } from '../data/portfolioData'

interface FooterProps {
  onOpenTerminal: () => void
}

export function Footer({ onOpenTerminal }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.06] bg-[#08090D] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="font-mono text-xs text-[#A3A6B5]">
          <span className="text-[#F5F5F7]">{PROFILE.name}</span> · {PROFILE.location}
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#A3A6B5]">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="transition-colors hover:text-[#63D9E8]"
          >
            [ Developer Terminal ]
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F5F5F7]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F5F5F7]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#F5F5F7]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
