import { useRef } from 'react'
import { AvaAvatar } from '../components/Ava'
import { ChatBubble, ChatInput } from '../components/ui'
import { ProductGlyph } from '../components/ProductGlyph'
import { ChevronRight } from '../components/icons'
import { CATEGORIES } from '../data/products'
import { useStore } from '../store'
import { cx } from '../lib/format'

/** 09 — "What next?" with a scrollable category rail. */
export function ContinueShopping() {
  const messages = useStore((s) => s.chat.continue ?? [])
  const send = useStore((s) => s.send)
  const go = useStore((s) => s.go)
  const goToSection = useStore((s) => s.goToSection)
  const railRef = useRef<HTMLDivElement>(null)

  /** Categories drop you back into the showroom rather than a flat list. */
  const pick = (id: string) => {
    const category = CATEGORIES.find((c) => c.id === id)
    if (!category) return
    goToSection(category.section)
    go('navigate')
  }

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-7">
      <div className="flex items-end gap-2.5">
        <AvaAvatar size={40} />
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} tail={false} className="max-w-[62%]" />
        ))}
      </div>

      <div className="relative mt-6 flex min-h-0 flex-1 items-center">
        <div
          ref={railRef}
          className="no-scrollbar flex w-full items-center gap-3.5 overflow-x-auto scroll-smooth pr-10"
        >
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => pick(c.id)}
              className={cx(
                'flex h-[250px] w-[132px] shrink-0 flex-col items-center justify-between rounded-2xl border px-3 py-6 transition-colors',
                i === 0
                  ? 'border-brand bg-brand-50'
                  : 'border-line bg-white hover:border-[#d9d9df] hover:bg-[#fafafb]',
              )}
            >
              <span className="grid flex-1 place-items-center">
                <ProductGlyph
                  kind={c.models.length > 1 ? 'cluster' : c.models[0]}
                  className="h-[86px] w-auto"
                />
              </span>
              <span
                className={cx(
                  'mt-3 text-center text-[12px] leading-tight font-semibold',
                  i === 0 ? 'text-brand' : 'text-ink-2',
                )}
              >
                {c.label}
              </span>
            </button>
          ))}
        </div>

        <button
          aria-label="Scroll categories"
          onClick={() => railRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
          className="absolute top-1/2 right-0 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-2 shadow-[0_4px_14px_-2px_rgba(0,0,0,.2)]"
        >
          <ChevronRight className="h-[18px] w-[18px]" />
        </button>
      </div>

      <ChatInput className="mt-6" onSend={(t) => send('continue', t)} />
    </div>
  )
}
