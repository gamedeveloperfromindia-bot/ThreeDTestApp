import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

/** All icons share a 24-box, 1.7 stroke and round caps for a single visual voice. */
const Svg = ({ children, ...p }: P) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
)

export const HomeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" />
    <path d="M9.5 20.5v-6h5v6" />
  </Svg>
)

export const ShopIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 8.5h15l-1 11a1.5 1.5 0 0 1-1.5 1.4H7a1.5 1.5 0 0 1-1.5-1.4z" />
    <path d="M8.75 8.5v-1.6a3.25 3.25 0 0 1 6.5 0v1.6" />
  </Svg>
)

export const GridIcon = (p: P) => (
  <Svg {...p}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
  </Svg>
)

export const CartIcon = (p: P) => (
  <Svg {...p}>
    <path d="M3 4.5h2.2l2.3 10.4a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 8H6" />
    <circle cx="9.5" cy="19.5" r="1.4" />
    <circle cx="17" cy="19.5" r="1.4" />
  </Svg>
)

export const BoxIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 3.2 20 7.4v9.2L12 20.8 4 16.6V7.4z" />
    <path d="M4 7.4 12 11.6l8-4.2M12 11.6v9.2" />
  </Svg>
)

export const UserIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0" />
  </Svg>
)

export const SettingsIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3.1" />
    <path d="M12 2.8v2.4M12 18.8v2.4M4.5 12H2.1M21.9 12h-2.4M6.7 6.7 5 5M19 19l-1.7-1.7M6.7 17.3 5 19M19 5l-1.7 1.7" />
  </Svg>
)

export const MicIcon = (p: P) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
  </Svg>
)

export const SendIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M3.6 11.1 19.4 4c.9-.4 1.8.5 1.4 1.4l-7.1 15.8c-.4.9-1.7.8-2-.2l-1.6-5.3a1 1 0 0 0-.7-.7l-5.3-1.6c-1-.3-1.1-1.6-.5-2.3z" />
  </svg>
)

export const HeartIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <Svg fill={filled ? 'currentColor' : 'none'} {...p}>
    <path d="M12 20.2s-7.3-4.4-7.3-9.4A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.3 2.8c0 5-7.3 9.4-7.3 9.4z" />
  </Svg>
)

export const ShareIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="17.5" cy="5.5" r="2.5" />
    <circle cx="6.5" cy="12" r="2.5" />
    <circle cx="17.5" cy="18.5" r="2.5" />
    <path d="m8.8 10.8 6.4-3.8M8.8 13.2l6.4 3.8" />
  </Svg>
)

export const BackIcon = (p: P) => (
  <Svg {...p}>
    <path d="M15 5.5 8 12l7 6.5" />
  </Svg>
)

export const ChevronRight = (p: P) => (
  <Svg {...p}>
    <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
  </Svg>
)

export const ChevronDown = (p: P) => (
  <Svg {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </Svg>
)

export const PlusIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 5.5v13M5.5 12h13" />
  </Svg>
)

export const MinusIcon = (p: P) => (
  <Svg {...p}>
    <path d="M5.5 12h13" />
  </Svg>
)

export const TrashIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 6.5h15M9.5 6.5V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7" />
    <path d="M6.6 6.5 7.5 19a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l.9-12.5" />
    <path d="M10.3 10v6.8M13.7 10v6.8" />
  </Svg>
)

export const CheckIcon = (p: P) => (
  <Svg strokeWidth={2.6} {...p}>
    <path d="m5 12.5 4.8 4.8L19 6.8" />
  </Svg>
)

export const TruckIcon = (p: P) => (
  <Svg {...p}>
    <path d="M2.8 6.5h10.4v9.2H2.8z" />
    <path d="M13.2 9.6h3.9l3.1 3v3.1h-7z" />
    <circle cx="7" cy="18" r="1.9" />
    <circle cx="16.6" cy="18" r="1.9" />
  </Svg>
)

export const LockIcon = (p: P) => (
  <Svg {...p}>
    <rect x="4.8" y="10.2" width="14.4" height="10.3" rx="2.2" />
    <path d="M8.4 10.2V7.6a3.6 3.6 0 0 1 7.2 0v2.6" />
  </Svg>
)

export const ChatIcon = (p: P) => (
  <Svg {...p}>
    <path d="M20.5 11.6c0 4-3.8 7.2-8.5 7.2a9.7 9.7 0 0 1-2.6-.35L4.2 20.2l1.4-3.6a6.8 6.8 0 0 1-2.1-5c0-4 3.8-7.2 8.5-7.2s8.5 3.2 8.5 7.2z" />
  </Svg>
)

export const CubeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4z" />
    <path d="M4 7.4 12 12l8-4.6M12 12v9.2" />
  </Svg>
)

export const PinIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 21s6.4-6 6.4-11A6.4 6.4 0 0 0 5.6 10c0 5 6.4 11 6.4 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </Svg>
)

export const SparkleIcon = (p: P) => (
  <Svg {...p}>
    <path d="m12 3.2 2.1 5.3 5.3 2.1-5.3 2.1L12 18l-2.1-5.3-5.3-2.1 5.3-2.1z" />
    <path d="M18.6 16.4 19.4 18.4l2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
  </Svg>
)

export const StarIcon = ({ fillPct = 1, ...p }: P & { fillPct?: number }) => {
  const id = `star-${Math.round(fillPct * 100)}`
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <defs>
        <linearGradient id={id}>
          <stop offset={`${fillPct * 100}%`} stopColor="currentColor" />
          <stop offset={`${fillPct * 100}%`} stopColor="#dcdce1" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="m12 2.6 2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95z"
      />
    </svg>
  )
}
