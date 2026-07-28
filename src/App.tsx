import { useCallback, useEffect, useState } from 'react'
import { Scaled } from './components/Scaled'
import { Viewer3D } from './components/Viewer3D'
import { Storyboard } from './Storyboard'
import { FLOW, SCREEN_LABEL, renderScreen } from './screens/registry'
import { useStore } from './store'
import { BackIcon, ChevronRight, ShopIcon } from './components/icons'
import { cx } from './lib/format'

type Mode = 'board' | 'app'

export default function App() {
  const [mode, setMode] = useState<Mode>('board')
  const screen = useStore((s) => s.screen)
  const go = useStore((s) => s.go)
  const reset = useStore((s) => s.reset)
  const viewerOpen = useStore((s) => s.viewer3d !== null)

  const step = useCallback(
    (delta: number) => {
      const i = FLOW.indexOf(screen)
      const next = FLOW[Math.min(FLOW.length - 1, Math.max(0, i + delta))]
      go(next)
    },
    [screen, go],
  )

  // Arrow keys walk the flow, but never while the 3D viewer owns the input.
  useEffect(() => {
    if (mode !== 'app' || viewerOpen) return
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement
      if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, viewerOpen, step])

  const at = FLOW.indexOf(screen)

  return (
    <div className="flex h-full flex-col">
      <header className="flex shrink-0 items-center gap-4 border-b border-line bg-white px-6 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-white">
            <ShopIcon className="h-[17px] w-[17px]" />
          </span>
          <span className="text-[14px] font-bold tracking-[-0.01em]">
            AI-Powered <span className="text-brand">3D Showroom</span>
          </span>
        </div>

        <div className="ml-2 flex rounded-xl bg-[#f3f3f5] p-1">
          {(['board', 'app'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cx(
                'rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors',
                mode === m ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink-2',
              )}
            >
              {m === 'board' ? 'Storyboard' : 'App'}
            </button>
          ))}
        </div>

        {mode === 'app' && (
          <div className="ml-auto flex items-center gap-2.5">
            <button
              onClick={() => step(-1)}
              disabled={at <= 0}
              aria-label="Previous screen"
              className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink-2 disabled:opacity-35"
            >
              <BackIcon className="h-4 w-4" />
            </button>

            <select
              value={screen}
              onChange={(e) => go(e.target.value as (typeof FLOW)[number])}
              aria-label="Jump to screen"
              className="h-8 rounded-lg border border-line bg-white px-2.5 text-[12.5px] font-semibold outline-none"
            >
              {FLOW.map((s) => (
                <option key={s} value={s}>
                  {SCREEN_LABEL[s]}
                </option>
              ))}
            </select>

            <button
              onClick={() => step(1)}
              disabled={at >= FLOW.length - 1}
              aria-label="Next screen"
              className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink-2 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              onClick={reset}
              className="ml-1 rounded-lg border border-line px-3 py-1.5 text-[12.5px] font-semibold text-ink-2 hover:bg-[#fafafb]"
            >
              Restart
            </button>
          </div>
        )}
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto scroll-slim">
        {mode === 'board' ? (
          <Storyboard onOpen={() => setMode('app')} />
        ) : (
          <div className="flex h-full items-center justify-center p-6">
            {/* Held at the storyboard's aspect so a screen fills the frame the
                same way whether it is a thumbnail or the live app. */}
            <div className="aspect-[1.18] h-full max-h-full w-auto max-w-full overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_50px_-24px_rgba(0,0,0,.28)]">
              <Scaled logicalHeight={760} maxScale={1.35}>
                {renderScreen(screen)}
              </Scaled>
            </div>
          </div>
        )}
      </main>

      <Viewer3D />
    </div>
  )
}
