import { useEffect, useState } from 'react'
import { SplashHero } from '../three/SplashHero'
import { ShopIcon } from '../components/icons'
import { useStore } from '../store'

/** 01 — Splash / loading. Auto-advances once the showroom is "ready". */
export function Splash({ preview = false }: { preview?: boolean }) {
  const go = useStore((s) => s.go)
  const [pct, setPct] = useState(preview ? 74 : 8)

  useEffect(() => {
    if (preview) return
    const id = window.setInterval(() => {
      setPct((p) => {
        if (p >= 100) return 100
        return Math.min(100, p + 2 + Math.random() * 5)
      })
    }, 90)
    return () => window.clearInterval(id)
  }, [preview])

  useEffect(() => {
    if (preview || pct < 100) return
    const id = window.setTimeout(() => go('welcome'), 450)
    return () => window.clearTimeout(id)
  }, [pct, preview, go])

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-white px-12 pt-11 pb-9">
      {/* soft brand wash in the corner, as in the design */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(244,98,31,.16), rgba(244,98,31,0) 62%)',
        }}
      />

      <div className="relative z-10">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-[0_8px_20px_-6px_rgba(244,98,31,.6)]">
          <ShopIcon className="h-6 w-6" />
        </div>

        <h1 className="mt-7 text-[40px] leading-[1.12] font-extrabold tracking-[-0.02em]">
          AI-Powered
          <br />
          <span className="text-brand">3D Showroom</span>
        </h1>

        <p className="mt-4 max-w-[300px] text-[14.5px] leading-[1.65] text-muted">
          Shop smarter with AI assistance, 3D navigation, and seamless checkout.
        </p>
      </div>

      {/* hero occupies the lower two-thirds and bleeds to the card edges */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[86px] top-[46%]">
        <SplashHero className="h-full w-full" />
      </div>

      <div className="relative z-10 mt-auto">
        <p className="mb-3 text-center text-[13px] font-medium text-muted">
          Loading showroom...
        </p>
        <div className="flex items-center gap-3">
          <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-[#eeeef1]">
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-200 ease-out"
              style={{ width: `${Math.round(pct)}%` }}
            />
          </div>
          <span className="w-11 text-right text-[13px] font-semibold text-ink-2 tabular-nums">
            {Math.round(pct)}%
          </span>
        </div>
      </div>
    </div>
  )
}
