import { useMemo, useState } from 'react'
import { ChatBubble, ChatInput, TypingDots } from '../components/ui'
import { AvaAvatar } from '../components/Ava'
import { NEED_CHIPS, sectionById } from '../data/products'
import { detectSection } from '../data/dialogue'
import { useStore } from '../store'
import { cx } from '../lib/format'

/** 03 — Needs capture: Ava asks what matters and offers quick-pick priorities. */
export function NeedsCapture() {
  const messages = useStore((s) => s.chat.needs ?? [])
  const thinking = useStore((s) => s.thinking)
  const send = useStore((s) => s.send)
  const go = useStore((s) => s.go)
  const goToSection = useStore((s) => s.goToSection)
  const [picked, setPicked] = useState<string[]>(['Price'])

  /** The bay the conversation points at — most recent mention wins. */
  const destination = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role !== 'user') continue
      const hit = detectSection(messages[i].text)
      if (hit) return hit
    }
    return 'refrigerators' as const
  }, [messages])

  const toggle = (chip: string) => {
    setPicked((p) => (p.includes(chip) ? p.filter((c) => c !== chip) : [...p, chip]))
    send('needs', `${chip} matters most to me.`)
  }

  const enterShowroom = () => {
    goToSection(destination)
    go('navigate')
  }

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-7">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto scroll-slim pr-1">
        {messages.map((m) =>
          m.role === 'user' ? (
            <ChatBubble key={m.id} message={m} className="max-w-[62%]" />
          ) : (
            <div key={m.id} className="flex items-end gap-2.5 pl-2">
              <AvaAvatar size={34} />
              <ChatBubble message={m} tail={false} className="max-w-[74%]" />
            </div>
          ),
        )}
        {thinking && (
          <div className="flex items-center gap-2.5 pl-2">
            <AvaAvatar size={34} />
            <span className="rounded-2xl border border-line bg-white px-3 py-2.5">
              <TypingDots />
            </span>
          </div>
        )}

        <div className="mt-2 flex flex-wrap gap-2.5">
          {NEED_CHIPS.map((chip) => {
            const on = picked.includes(chip)
            return (
              <button
                key={chip}
                onClick={() => toggle(chip)}
                className={cx(
                  'h-[38px] rounded-xl px-5 text-[13.5px] font-semibold transition-colors',
                  on
                    ? 'bg-brand text-white hover:bg-brand-600'
                    : 'border border-line bg-white text-ink-2 hover:border-[#d9d9df]',
                )}
              >
                {chip}
              </button>
            )
          })}
        </div>
      </div>

      <ChatInput className="mt-5" onSend={(t) => send('needs', t)} />

      <button
        onClick={enterShowroom}
        className="mt-3 self-center text-[12.5px] font-semibold text-brand hover:underline"
      >
        Take me to {sectionById(destination).label} in the 3D showroom →
      </button>
    </div>
  )
}
