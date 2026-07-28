import { useState, type ReactNode } from 'react'
import { cx } from '../lib/format'
import { AvaAvatar } from './Ava'
import {
  BoxIcon,
  CartIcon,
  GridIcon,
  HomeIcon,
  MicIcon,
  SendIcon,
  SettingsIcon,
  ShopIcon,
  StarIcon,
  UserIcon,
} from './icons'
import type { Message } from '../data/dialogue'

/* ------------------------------------------------------------------ buttons */

export function PrimaryButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cx(
        'flex h-[46px] items-center justify-center gap-2 rounded-xl bg-brand px-5 text-[15px] font-semibold text-white',
        'transition-colors hover:bg-brand-600 active:scale-[.99]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function GhostButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cx(
        'flex h-[46px] items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 text-[15px] font-semibold text-ink',
        'transition-colors hover:border-[#d9d9df] hover:bg-[#fafafb] active:scale-[.99]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function IconButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cx(
        'grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink-2',
        'transition-colors hover:bg-[#fafafb]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

/* --------------------------------------------------------------------- misc */

export function Stars({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-brand">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon
            key={i}
            className="h-[15px] w-[15px]"
            fillPct={Math.max(0, Math.min(1, rating - i))}
          />
        ))}
      </div>
      <span className="text-[12.5px] font-medium text-muted">
        {rating.toFixed(1)} ({reviews})
      </span>
    </div>
  )
}

/** The animated orange voice bars that appear under spoken lines. */
export function Waveform({ bars = 22, className }: { bars?: number; className?: string }) {
  return (
    <div className={cx('flex h-5 items-center gap-[3px]', className)} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="w-[2.5px] rounded-full bg-brand"
          style={{
            height: `${6 + ((i * 7) % 5) * 3}px`,
            animation: `bar-pulse ${0.75 + ((i * 3) % 5) * 0.11}s ease-in-out ${i * 0.055}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 px-1 py-0.5" aria-label="Ava is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-muted"
          style={{ animation: `dot-blink 1.2s ${i * 0.18}s infinite` }}
        />
      ))}
    </span>
  )
}

/** Renders `**bold**` runs inside a message. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, li) => (
        <span key={li} className="block">
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={i} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={i}>{part}</span>
            ),
          )}
        </span>
      ))}
    </>
  )
}

/* --------------------------------------------------------------------- chat */

export function ChatBubble({
  message,
  tail = true,
  className,
}: {
  message: Message
  tail?: boolean
  className?: string
}) {
  const mine = message.role === 'user'
  return (
    <div
      className={cx(
        // Width is always supplied by the caller so a screen can never clip a bubble.
        'relative rounded-2xl px-4 py-3 text-[13.5px] leading-[1.5]',
        mine
          ? 'self-end bg-brand font-semibold text-white'
          : 'self-start border border-line bg-white text-ink-2',
        className,
      )}
      style={{ animation: 'rise-in .28s ease-out both' }}
    >
      <RichText text={message.text} />
      {message.voice && <Waveform className="mt-2" bars={18} />}
      {tail && (
        <span
          className={cx(
            'absolute h-3 w-3 rotate-45',
            mine
              ? '-bottom-1 right-5 bg-brand'
              : '-bottom-[6.5px] left-5 border-r border-b border-line bg-white',
          )}
        />
      )}
    </div>
  )
}

/** Ava line with her avatar tucked to the left, as in the design. */
export function AvaLine({ message }: { message: Message }) {
  return (
    <div className="flex items-end gap-2.5">
      <AvaAvatar size={32} />
      <ChatBubble message={message} tail={false} className="max-w-[75%]" />
    </div>
  )
}

export function ChatInput({
  onSend,
  placeholder = 'Type or speak your message...',
  className,
}: {
  onSend?: (text: string) => void
  placeholder?: string
  className?: string
}) {
  const [value, setValue] = useState('')
  const submit = () => {
    if (!value.trim()) return
    onSend?.(value)
    setValue('')
  }
  return (
    <div className={cx('flex items-center gap-2.5', className)}>
      <div className="flex h-[46px] flex-1 items-center gap-2 rounded-full border border-line bg-white pr-4 pl-5">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={placeholder}
          aria-label="Message Ava"
          className="min-w-0 flex-1 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-muted"
        />
        <button
          type="button"
          aria-label="Speak your message"
          className="text-muted transition-colors hover:text-brand"
        >
          <MicIcon className="h-[19px] w-[19px]" />
        </button>
      </div>
      <button
        type="button"
        onClick={submit}
        aria-label="Send message"
        className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-600"
      >
        <SendIcon className="h-[19px] w-[19px] -translate-x-px" />
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ sidebar */

const NAV = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'shop', label: 'Shop', Icon: ShopIcon },
  { id: 'categories', label: 'Categories', Icon: GridIcon },
  { id: 'basket', label: 'Basket', Icon: CartIcon },
  { id: 'orders', label: 'Orders', Icon: BoxIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
]

export function Sidebar({
  active = 'home',
  onSelect,
}: {
  active?: string
  onSelect?: (id: string) => void
}) {
  return (
    <nav className="flex w-[168px] shrink-0 flex-col gap-1.5 border-r border-line py-1 pr-5">
      {NAV.map(({ id, label, Icon }) => {
        const on = id === active
        return (
          <button
            key={id}
            onClick={() => onSelect?.(id)}
            className={cx(
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors',
              on
                ? 'bg-brand-50 font-semibold text-brand'
                : 'font-medium text-ink-2 hover:bg-[#f7f7f9]',
            )}
          >
            <Icon className="h-[19px] w-[19px]" />
            {label}
          </button>
        )
      })}
    </nav>
  )
}

/* ------------------------------------------------------------------- layout */

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('rounded-2xl border border-line bg-white', className)}>{children}</div>
  )
}

/** Small confetti burst used by the success screens. */
export function Confetti({ count = 26 }: { count?: number }) {
  const colors = ['#f4621f', '#ffb27a', '#5ac8a0', '#5aa9f0', '#f7c948', '#ef6d8f']
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute rounded-[1px]"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${((i * 53) % 40) + 4}%`,
            width: i % 3 === 0 ? 4 : 6,
            height: i % 3 === 0 ? 4 : 3,
            background: colors[i % colors.length],
            animation: `confetti-fall ${2 + ((i * 7) % 5) * 0.4}s ${(i % 9) * 0.28}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  )
}
