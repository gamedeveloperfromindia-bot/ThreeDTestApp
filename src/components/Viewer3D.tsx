import { useEffect } from 'react'
import { ProductCanvas } from '../three/ProductCanvas'
import { PrimaryButton } from './ui'
import { productById } from '../data/products'
import { useStore } from '../store'
import { money } from '../lib/format'

/** Full-screen orbitable view, opened by the "View in 3D" button. */
export function Viewer3D() {
  const id = useStore((s) => s.viewer3d)
  const close = useStore((s) => s.open3d)
  const addToBasket = useStore((s) => s.addToBasket)
  const variant = useStore((s) => (id ? s.variant[id] : undefined))

  useEffect(() => {
    if (!id) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id, close])

  if (!id) return null

  const product = productById(id)
  const group = product.variants[0]
  const swatch =
    group?.kind === 'swatch' ? group.options.find((o) => o.id === variant) : undefined

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} in 3D`}
      className="fixed inset-0 z-50 flex flex-col bg-[#101014]/92 backdrop-blur-sm"
      style={{ animation: 'rise-in .25s ease-out both' }}
    >
      <header className="flex items-start justify-between px-8 pt-7 text-white">
        <div>
          <h2 className="max-w-[520px] text-[18px] leading-snug font-bold">{product.name}</h2>
          <p className="mt-1 text-[15px] font-bold text-brand">{money(product.price)}</p>
        </div>
        <button
          onClick={() => close(null)}
          aria-label="Close 3D view"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      <div className="min-h-0 flex-1">
        <ProductCanvas
          kind={product.model}
          color={swatch?.hex}
          interactive
          spin={false}
          className="h-full w-full"
        />
      </div>

      <footer className="flex items-center justify-between gap-6 px-8 pt-2 pb-8">
        <p className="text-[13px] text-white/60">Drag to rotate · Scroll to zoom</p>
        <PrimaryButton
          className="w-[220px]"
          onClick={() => {
            addToBasket(product.id)
            close(null)
          }}
        >
          Add to Basket
        </PrimaryButton>
      </footer>
    </div>
  )
}
