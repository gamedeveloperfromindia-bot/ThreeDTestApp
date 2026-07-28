import { AvaPortrait } from '../components/Ava'
import { ChatBubble, ChatInput } from '../components/ui'
import { useStore } from '../store'

/** 14 — Ava signs off. */
export function Farewell() {
  const messages = useStore((s) => s.chat.farewell ?? [])
  const send = useStore((s) => s.send)

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-7 pb-7">
      <div className="flex min-h-0 flex-1 gap-4">
        <div className="relative flex h-full w-[50%] shrink-0 items-end justify-center">
          <div
            className="absolute bottom-0 h-[86%] w-[92%] rounded-t-[120px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(244,98,31,.07), rgba(244,98,31,0) 70%)',
            }}
          />
          <AvaPortrait className="relative h-[98%] w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,.08)]" />
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-3 pb-16">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} tail={false} className="w-full" />
          ))}
        </div>
      </div>

      <ChatInput className="mt-5" onSend={(t) => send('farewell', t)} />
    </div>
  )
}
