import { AvaPortrait } from '../components/Ava'
import { ChatBubble, ChatInput, Sidebar, TypingDots } from '../components/ui'
import { useStore } from '../store'

/** 02 — Welcome / greeting. */
export function Welcome() {
  const messages = useStore((s) => s.chat.welcome ?? [])
  const thinking = useStore((s) => s.thinking)
  const send = useStore((s) => s.send)
  const go = useStore((s) => s.go)

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-7 pb-7">
      <div className="flex min-h-0 flex-1 gap-6">
        <Sidebar
          active="home"
          onSelect={(id) => {
            if (id === 'basket') go('basket')
            if (id === 'categories' || id === 'shop') go('continue')
            if (id === 'orders') go('fulfillment')
          }}
        />

        <div className="flex min-h-0 min-w-0 flex-1 gap-4">
          {/* Ava, standing to greet you */}
          <div className="relative flex h-full w-[44%] shrink-0 items-end justify-center">
            <div
              className="absolute bottom-0 h-[86%] w-[92%] rounded-t-[120px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(244,98,31,.07), rgba(244,98,31,0) 70%)',
              }}
            />
            <AvaPortrait className="relative h-[97%] w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,.08)]" />
          </div>

          <div className="scroll-slim flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-3 overflow-y-auto pb-16">
            {messages.map((m) => (
              <ChatBubble key={m.id} message={m} tail={false} className="w-full" />
            ))}
            {thinking && (
              <div className="self-start rounded-2xl border border-line bg-white px-3 py-2.5">
                <TypingDots />
              </div>
            )}
          </div>
        </div>
      </div>

      <ChatInput className="mt-5" onSend={(t) => send('welcome', t)} />
    </div>
  )
}
