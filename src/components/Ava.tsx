import { cx } from '../lib/format'

/**
 * Ava, the assistant. A flat vector portrait rather than a photo so the app
 * stays self-contained and scales cleanly from a 32px chat avatar to a
 * half-body figure on the welcome screen.
 */

/*
 * The hair is a single solid silhouette with the face painted on top of it,
 * which is what keeps the hairline seamless — a separate fringe layered over a
 * hollow cap leaves a sliver of scalp wherever the two curves disagree.
 */

const HAIR =
  'M110 22c-38 0-56 26-56 66v56c0 8 8 12 14 8 0 0 12-14 42-14s42 14 42 14c6 4 14 0 14-8V88c0-40-18-66-56-66z'

const FACE =
  'M110 60c24 0 37 18 37 43 0 28-16 47-37 47s-37-19-37-47c0-25 13-43 37-43z'

/** Swept fringe sitting over the top of the face. */
const FRINGE =
  'M73 101c0-26 16-41 37-41 10 0 19 3 25 9-14-6-28-5-39 2-12 7-19 17-23 30z'

function Head() {
  return (
    <>
      {/* neck, behind the jaw */}
      <path d="M96 132h28v34c0 8-28 8-28 0z" fill="#e0a97f" />
      <path d="M96 132h28v12c-9 7-21 7-28 2z" fill="#c8926b" opacity=".5" />

      <path d={HAIR} fill="#2c211c" />
      <path d={FACE} fill="#efc5a6" />
      <path d={FRINGE} fill="#372822" />

      {/* brows */}
      <path d="M89 93c5-3.5 12-3.5 17-1" stroke="#3a2b25" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M114 92c5-2.5 12-2.5 17 1" stroke="#3a2b25" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* eyes */}
      <ellipse cx="96" cy="105" rx="6" ry="4.8" fill="#ffffff" />
      <ellipse cx="124" cy="105" rx="6" ry="4.8" fill="#ffffff" />
      <circle cx="96.4" cy="105.4" r="3.2" fill="#2c1d15" />
      <circle cx="124.4" cy="105.4" r="3.2" fill="#2c1d15" />
      <circle cx="97.6" cy="104.2" r="1.1" fill="#ffffff" />
      <circle cx="125.6" cy="104.2" r="1.1" fill="#ffffff" />
      {/* nose, mouth, blush */}
      <path d="M110 111v8c0 2-1.8 2.8-3.6 2.8" stroke="#d9a179" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M101 130c5.5 5.5 12.5 5.5 18 0" stroke="#b9603f" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <ellipse cx="88" cy="118" rx="5.5" ry="3.2" fill="#e8a98a" opacity=".45" />
      <ellipse cx="132" cy="118" rx="5.5" ry="3.2" fill="#e8a98a" opacity=".45" />
    </>
  )
}

export function AvaPortrait({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 300"
      className={className}
      role="img"
      aria-label="Ava, your AI shopping assistant"
    >
      <defs>
        <linearGradient id="ava-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbfaf8" />
          <stop offset="100%" stopColor="#e4ded4" />
        </linearGradient>
      </defs>

      {/* shoulders + blazer */}
      <path
        d="M110 152c34 0 62 12 76 34 10 16 15 44 17 78v36H17v-36c2-34 7-62 17-78 14-22 42-34 76-34z"
        fill="url(#ava-jacket)"
        stroke="#d8d1c6"
        strokeWidth="1.4"
      />
      {/* inner shell */}
      <path d="M110 156c9 0 17 2 24 5l-24 62-24-62c7-3 15-5 24-5z" fill="#ffffff" />
      {/* lapels */}
      <path d="M86 161 110 223 96 300H62l4-96z" fill="#f6f3ef" stroke="#ded7cc" strokeWidth="1.2" />
      <path d="M134 161 110 223l14 77h34l-4-96z" fill="#efeae3" stroke="#ded7cc" strokeWidth="1.2" />
      {/* sleeve shadow, so the silhouette reads against a white card */}
      <path d="M34 186c-10 16-15 44-17 78v36h22l6-92z" fill="#dfd8cd" opacity=".55" />
      <path d="M186 186c10 16 15 44 17 78v36h-22l-6-92z" fill="#dfd8cd" opacity=".55" />

      <Head />
    </svg>
  )
}

/** Circular chat-row avatar — the same head, cropped. */
export function AvaAvatar({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cx(
        'inline-block shrink-0 overflow-hidden rounded-full bg-[#f6ece4] ring-1 ring-black/5',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg viewBox="52 20 116 116" className="h-full w-full" aria-hidden="true">
        <Head />
      </svg>
    </span>
  )
}
