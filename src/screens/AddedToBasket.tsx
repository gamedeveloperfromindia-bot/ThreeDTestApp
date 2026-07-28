import { Confetti, GhostButton, PrimaryButton } from '../components/ui'
import { ProductGlyph } from '../components/ProductGlyph'
import { CheckIcon } from '../components/icons'
import { productById } from '../data/products'
import { useStore } from '../store'
import { money } from '../lib/format'

/** 08 — Confirmation that the item landed in the basket. */
export function AddedToBasket() {
  const basket = useStore((s) => s.basket)
  const go = useStore((s) => s.go)

  return (
    <div className="relative flex h-full flex-col items-center bg-white px-9 pt-11 pb-8">
      <Confetti />

      <div
        className="relative grid h-[68px] w-[68px] place-items-center rounded-full bg-brand text-white"
        style={{ animation: 'pop-in .45s cubic-bezier(.2,.8,.3,1.2) both' }}
      >
        <CheckIcon className="h-8 w-8" />
      </div>

      <h2 className="relative mt-5 text-[21px] font-bold tracking-[-0.01em]">
        Added to your basket!
      </h2>

      <div className="relative mt-6 flex w-full flex-1 flex-col gap-3 overflow-y-auto scroll-slim">
        {basket.map((line) => {
          const p = productById(line.productId)
          return (
            <div
              key={line.productId}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white px-4 py-3.5"
              style={{ animation: 'rise-in .35s ease-out both' }}
            >
              <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-xl bg-[#fafafb]">
                <ProductGlyph kind={p.model} className="h-[44px] w-auto" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] leading-[1.35] font-semibold">{p.shortName}</p>
                <p className="mt-1 text-[14px] font-bold text-brand">{money(p.price)}</p>
              </div>
              <span className="shrink-0 text-[12.5px] font-medium text-muted">
                Qty: {line.qty}
              </span>
            </div>
          )
        })}
      </div>

      <div className="relative mt-6 flex w-full gap-3">
        <GhostButton className="flex-1" onClick={() => go('continue')}>
          Continue Shopping
        </GhostButton>
        <PrimaryButton className="flex-1" onClick={() => go('basket')}>
          View Basket
        </PrimaryButton>
      </div>
    </div>
  )
}
