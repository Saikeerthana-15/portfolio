import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'prepared' | 'error'>('idle')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    )
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    setStatus('prepared')
    const mailtoUrl = buildMailtoUrl()
    window.location.href = mailtoUrl
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  const handleCopyPreparedMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
      )
      setCopiedMessage(true)
      setTimeout(() => setCopiedMessage(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#10121A]/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="06"
          eyebrow="Get in Touch"
          title="Let's build something"
          titleLine2="intelligent."
          subtitle="I'm always excited to explore new ideas, collaborate on meaningful projects, and connect with people working on innovative technology."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="rounded-xl border border-white/[0.08] bg-[#12151D] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#A3A6B5] uppercase">
                  Direct Email
                </span>
                <Mail className="h-4 w-4 text-[#63D9E8]" />
              </div>
              <p className="mt-2 font-display text-base font-medium text-[#F5F5F7] break-all">
                {PROFILE.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-[#63D9E8]/45 bg-[#63D9E8]/10 px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-[#63D9E8]/20"
                >
                  <Mail className="h-3.5 w-3.5 text-[#63D9E8]" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#08090D] px-3 py-2 text-xs text-[#A3A6B5] transition-colors hover:border-white/25 hover:text-[#F5F5F7]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#63D9E8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12151D] p-5 transition-colors hover:border-[#4D8DFF]/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#08090D] text-[#4D8DFF]">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-medium text-[#F5F5F7]">LinkedIn</div>
                    <div className="font-mono text-xs text-[#A3A6B5]">sai-keerthana-vemula</div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A3A6B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12151D] p-5 transition-colors hover:border-[#8B5CF6]/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#08090D] text-[#8B5CF6]">
                    <Github className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-medium text-[#F5F5F7]">GitHub</div>
                    <div className="font-mono text-xs text-[#A3A6B5]">@Saikeerthana-15</div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A3A6B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" />
              </a>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#12151D] px-5 py-4">
              <MapPin className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
              <div className="text-sm text-[#A3A6B5]">
                Based in <span className="font-medium text-[#F5F5F7]">{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form (Honest mailto fallback) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/[0.08] bg-[#12151D] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                    Send a Message
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A3A6B5]">
                    Static portfolio — submitting opens a pre-filled draft in your email client.
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#63D9E8]">mailto:</span>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-[#A3A6B5]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                        if (status === 'error') setStatus('idle')
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-md border bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A3A6B5]/40 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-[#A3A6B5]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                        if (status === 'error') setStatus('idle')
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-md border bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A3A6B5]/40 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-[#A3A6B5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value)
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                      if (status === 'error') setStatus('idle')
                    }}
                    placeholder="Tell me about the role, project, or collaboration idea..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-y rounded-md border bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A3A6B5]/40 focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#8B5CF6]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Please fix the highlighted fields before continuing.</span>
                  </div>
                )}

                {status === 'prepared' && (
                  <div
                    role="status"
                    className="flex flex-col justify-between gap-3 rounded-md border border-[#63D9E8]/35 bg-[#63D9E8]/10 px-4 py-3 text-xs text-[#F5F5F7] sm:flex-row sm:items-center"
                  >
                    <span>
                      Email draft prepared via <code className="text-[#63D9E8]">mailto:</code>. If your mail app didn&apos;t open, copy your message below.
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/15 bg-[#08090D] px-2.5 py-1 text-[11px] font-medium text-[#F5F5F7]"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3 w-3 text-[#63D9E8]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#4D8DFF] px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </button>
                  <span className="font-mono text-[11px] text-[#A3A6B5]/70">
                    Direct target: {PROFILE.email}
                  </span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
