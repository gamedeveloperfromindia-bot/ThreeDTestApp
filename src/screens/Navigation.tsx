import { useState } from 'react'
import { Showroom } from '../three/Showroom'
import { ProductGlyph } from '../components/ProductGlyph'
import { Waveform } from '../components/ui'
import { GridIcon } from '../components/icons'
import {
  SHOWROOM_SECTIONS,
  productsInSection,
  sectionById,
  type Product,
} from '../data/products'
import { useStore } from '../store'
import { cx, money } from '../lib/format'

/**
 * 04 — Guided navigation through the 3D showroom.
 *
 * `preview` pins the card to the "walking there" state for the storyboard, so
 * it keeps showing the moment the design board captures.
 */
export function Navigation({ preview = false }: { preview?: boolean }) {
  const section = useStore((s) => s.section)
  const arrivedInStore = useStore((s) => s.arrived)
  const arrived = preview ? false : arrivedInStore
  const goToSection = useStore((s) => s.goToSection)
  const setArrived = useStore((s) => s.setArrived)
  const openProduct = useStore((s) => s.openProduct)
  const focusProduct = useStore((s) => s.focusProduct)
  const [hovered, setHovered] = useState<Product | null>(null)

  const current = sectionById(section)
  const items = productsInSection(section)
  const focused = items.find((p) => p.id === focusProduct)

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Showroom
          section={section}
          focusId={preview ? null : focusProduct}
          onSelect={(p) => openProduct(p.id)}
          onHover={setHovered}
          onArrive={() => !preview && setArrived(true)}
          className="h-full w-full"
        />

        {/* Ava's directions, floating over the aisle */}
        <div className="absolute top-7 left-7 w-[252px] rounded-2xl bg-white/95 p-4 shadow-[0_10px_30px_-8px_rgba(0,0,0,.22)] backdrop-blur">
          {arrived && focused ? (
            <>
              <p className="text-[13.5px] leading-[1.5] text-ink-2">
                Here it is — the{' '}
                <strong className="font-bold text-ink">{focused.shortName}</strong>, lit up on the
                stand.
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-ink-2">
                Tap it to open the full view, or look around the other {items.length - 1}.
              </p>
            </>
          ) : arrived ? (
            <>
              <p className="text-[13.5px] leading-[1.5] text-ink-2">
                Here we are — the <strong className="font-bold text-ink">{current.label}</strong>{' '}
                section.
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-ink-2">
                {items.length} {current.noun}s on display. Tap any {current.noun} to take a closer
                look.
              </p>
            </>
          ) : focused ? (
            <>
              <p className="text-[13.5px] leading-[1.5] text-ink-2">
                Taking you to the <strong className="font-bold text-ink">{focused.shortName}</strong>
                .
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-ink-2">This way please!</p>
            </>
          ) : (
            <>
              <p className="text-[13.5px] leading-[1.5] text-ink-2">
                Heading to <strong className="font-bold text-ink">{current.label}</strong> section.
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-ink-2">This way please!</p>
            </>
          )}
          <Waveform className="mt-2.5" bars={16} />
        </div>

        {/* what the pointer is currently over */}
        {hovered && (
          <div
            className="absolute bottom-6 left-7 max-w-[300px] rounded-2xl bg-white/96 px-4 py-3 shadow-[0_10px_30px_-8px_rgba(0,0,0,.28)] backdrop-blur"
            style={{ animation: 'rise-in .18s ease-out both' }}
          >
            <p className="text-[13px] leading-[1.35] font-semibold">{hovered.name}</p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-[15px] font-extrabold text-brand">{money(hovered.price)}</span>
              <span className="text-[11.5px] font-medium text-muted">
                {hovered.rating.toFixed(1)} ({hovered.reviews})
              </span>
            </p>
            <p className="mt-1.5 text-[11.5px] font-semibold text-brand">Click to view →</p>
          </div>
        )}

        <button
          onClick={() => {
            const jumpTo = focused ?? items[0]
            if (jumpTo) openProduct(jumpTo.id)
          }}
          className="absolute right-6 bottom-6 h-10 rounded-full bg-white px-6 text-[13.5px] font-semibold text-ink shadow-[0_8px_22px_-6px_rgba(0,0,0,.3)] transition-transform hover:scale-[1.03]"
        >
          Skip Tour
        </button>
      </div>

      {/* section rail */}
      <div className="flex items-stretch gap-3 px-6 py-4">
        {SHOWROOM_SECTIONS.map((s) => {
          const on = s.id === section
          const glyph = productsInSection(s.id)[0]?.model
          return (
            <button
              key={s.id}
              onClick={() => goToSection(s.id)}
              className={cx(
                'flex flex-1 flex-col items-center gap-1.5 rounded-2xl border px-3 py-2.5 transition-colors',
                on ? 'border-brand bg-brand-50' : 'border-line bg-white hover:bg-[#fafafb]',
              )}
            >
              <span className="grid h-11 w-11 place-items-center">
                {s.id === 'more' || !glyph ? (
                  <GridIcon className="h-6 w-6 text-ink-2" />
                ) : (
                  <ProductGlyph kind={glyph} className="h-full w-auto" />
                )}
              </span>
              <span
                className={cx(
                  'text-center text-[11.5px] leading-tight font-semibold',
                  on ? 'text-brand' : 'text-ink-2',
                )}
              >
                {s.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
