import { useEffect, useRef } from 'react'
import { AvaAvatar } from '../components/Ava'
import { ChatBubble, ChatInput, TypingDots } from '../components/ui'
import { useStore } from '../store'

/** 07 — Q&A with the assistant about the product you are looking at. */
export function QA() {
  const messages = useStore((s) => s.chat.qa ?? [])
  const thinking = useStore((s) => s.thinking)
  const send = useStore((s) => s.send)
  const go = useStore((s) => s.go)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length, thinking])

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-7">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto scroll-slim pr-1">
        {messages.map((m) =>
          m.role === 'user' ? (
            <ChatBubble key={m.id} message={m} className="max-w-[64%]" />
          ) : (
            <div key={m.id} className="flex items-end gap-2.5">
              <AvaAvatar size={34} />
              <ChatBubble message={m} tail={false} className="max-w-[72%]" />
            </div>
          ),
        )}
        {thinking && (
          <div className="flex items-center gap-2.5">
            <AvaAvatar size={34} />
            <span className="rounded-2xl border border-line bg-white px-3 py-2.5">
              <TypingDots />
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <ChatInput className="mt-5" onSend={(t) => send('qa', t)} />

      <button
        onClick={() => go('product')}
        className="mt-3 self-center text-[12.5px] font-semibold text-brand hover:underline"
      >
        ← Back to the product
      </button>
    </div>
  )
}
