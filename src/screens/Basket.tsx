import { PrimaryButton } from '../components/ui'
import { ProductGlyph } from '../components/ProductGlyph'
import { MinusIcon, PlusIcon, TrashIcon } from '../components/icons'
import { productById } from '../data/products'
import { useStore, useTotals } from '../store'
import { money } from '../lib/format'

/** 10 — Basket with live quantity controls. */
export function Basket() {
  const basket = useStore((s) => s.basket)
  const setQty = useStore((s) => s.setQty)
  const removeLine = useStore((s) => s.removeLine)
  const go = useStore((s) => s.go)
  const { items, subtotal } = useTotals()

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-7">
      <header className="flex items-baseline justify-between">
        <h2 className="text-[17px] font-bold">
          Your Basket ({items} item{items === 1 ? '' : 's'})
        </h2>
        <button className="text-[13px] font-semibold text-brand hover:underline">Edit</button>
      </header>

      <div className="mt-5 min-h-0 flex-1 divide-y divide-line overflow-y-auto scroll-slim border-y border-line">
        {basket.length === 0 && (
          <p className="py-12 text-center text-[13.5px] text-muted">
            Your basket is empty — Ava can help you find something.
          </p>
        )}
        {basket.map((line) => {
          const p = productById(line.productId)
          return (
            <div key={line.productId} className="flex items-center gap-4 py-4">
              <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-xl bg-[#fafafb]">
                <ProductGlyph kind={p.model} className="h-[48px] w-auto" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[13px] leading-[1.35] font-semibold">{p.shortName}</p>
                <p className="mt-1 text-[14.5px] font-bold text-brand">{money(p.price)}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty(p.id, line.qty - 1)}
                  className="grid h-7 w-7 place-items-center rounded-lg border border-line text-ink-2 hover:bg-[#fafafb]"
                >
                  <MinusIcon className="h-3.5 w-3.5" />
                </button>
                <span className="w-7 text-center text-[13px] font-semibold tabular-nums">
                  {line.qty}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty(p.id, line.qty + 1)}
                  className="grid h-7 w-7 place-items-center rounded-lg border border-line text-ink-2 hover:bg-[#fafafb]"
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </button>
                <button
                  aria-label={`Remove ${p.shortName}`}
                  onClick={() => removeLine(p.id)}
                  className="ml-2 text-muted transition-colors hover:text-brand"
                >
                  <TrashIcon className="h-[17px] w-[17px]" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex items-baseline justify-between">
        <span className="text-[14px] font-semibold text-ink-2">Subtotal</span>
        <span className="text-[19px] font-extrabold">{money(subtotal)}</span>
      </div>

      <PrimaryButton
        className="mt-4 w-full"
        disabled={basket.length === 0}
        onClick={() => go('checkout')}
      >
        Proceed to Checkout
      </PrimaryButton>
    </div>
  )
}
