import { useEffect, useState } from 'react'
import { ProductCanvas } from '../three/ProductCanvas'
import { ProductGlyph } from '../components/ProductGlyph'
import { GhostButton, IconButton, PrimaryButton, Stars } from '../components/ui'
import { BackIcon, CheckIcon, CubeIcon, HeartIcon, ShareIcon } from '../components/icons'
import { chosenVariant, colorFor, productById, variantKey } from '../data/products'
import { useStore } from '../store'
import { cx, money } from '../lib/format'

/** 05 & 06 — Product detail. One component, driven by the selected product. */
export function ProductView({ productId }: { productId?: string }) {
  const storeId = useStore((s) => s.productId)
  const product = productById(productId ?? storeId)

  const variants = useStore((s) => s.variant)
  const setVariant = useStore((s) => s.setVariant)
  const addToBasket = useStore((s) => s.addToBasket)
  const wishlist = useStore((s) => s.wishlist)
  const toggleWishlist = useStore((s) => s.toggleWishlist)
  const open3d = useStore((s) => s.open3d)
  const go = useStore((s) => s.go)

  const [angle, setAngle] = useState(product.thumbAngles[0])
  // Switching products in the showroom should reset the framing.
  useEffect(() => setAngle(product.thumbAngles[0]), [product.id, product.thumbAngles])

  const loved = wishlist.includes(product.id)

  return (
    <div className="flex h-full flex-col bg-white px-7 pt-6 pb-6">
      <header className="flex items-center justify-between">
        <IconButton aria-label="Back to the showroom" onClick={() => go('navigate')}>
          <BackIcon className="h-5 w-5" />
        </IconButton>
        <div className="flex gap-2.5">
          <IconButton
            aria-label={loved ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={loved}
            onClick={() => toggleWishlist(product.id)}
            className={cx(loved && 'border-brand-100 bg-brand-50 text-brand')}
          >
            <HeartIcon className="h-[18px] w-[18px]" filled={loved} />
          </IconButton>
          <IconButton aria-label="Share">
            <ShareIcon className="h-[17px] w-[17px]" />
          </IconButton>
        </div>
      </header>

      <div className="mt-4 flex min-h-0 flex-1 gap-6">
        {/* angle rail */}
        <div className="flex w-[62px] shrink-0 flex-col gap-2.5">
          {product.thumbAngles.map((a, i) => (
            <button
              key={i}
              onClick={() => setAngle(a)}
              aria-label={`View angle ${i + 1}`}
              className={cx(
                'grid h-[62px] place-items-center rounded-xl border bg-[#fafafb] p-1.5 transition-colors',
                a === angle ? 'border-brand' : 'border-line hover:border-[#d9d9df]',
              )}
            >
              <ProductGlyph kind={product.model} className="h-full w-auto" />
            </button>
          ))}
        </div>

        {/* live 3D hero */}
        <div className="relative min-w-0 flex-1">
          <ProductCanvas
            kind={product.model}
            color={colorFor(product, variants)}
            tilt={angle}
            className="h-full w-full"
          />
        </div>

        {/* details */}
        <div className="flex w-[300px] shrink-0 flex-col overflow-y-auto scroll-slim pr-1">
          <h2 className="text-[19px] leading-[1.32] font-bold tracking-[-0.01em]">
            {product.name}
          </h2>
          <p className="mt-2 text-[23px] font-extrabold text-brand">{money(product.price)}</p>
          <div className="mt-2">
            <Stars rating={product.rating} reviews={product.reviews} />
          </div>

          <h3 className="mt-5 text-[13px] font-bold">Key Features</h3>
          <ul className="mt-2.5 space-y-[9px]">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-ink-2">
                <CheckIcon className="mt-[2px] h-3 w-3 shrink-0 text-brand" />
                {f}
              </li>
            ))}
          </ul>

          {product.variants.map((group) => {
            const chosen = chosenVariant(product, group, variants)
            const key = variantKey(product.id, group.label)
            return (
              <div key={group.label} className="mt-5">
                <h3 className="text-[13px] font-bold">{group.label}</h3>
                {group.kind === 'swatch' ? (
                  <div className="mt-2.5 flex gap-2.5">
                    {group.options.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setVariant(key, o.id)}
                        aria-label={o.label}
                        aria-pressed={chosen === o.id}
                        title={o.label}
                        className={cx(
                          'h-[26px] w-[26px] rounded-full border-2 transition-transform',
                          chosen === o.id ? 'scale-105 border-brand' : 'border-line hover:scale-105',
                        )}
                        style={{ background: o.hex }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.options.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setVariant(key, o.id)}
                        className={cx(
                          'h-[34px] rounded-lg px-3.5 text-[12.5px] font-semibold transition-colors',
                          chosen === o.id
                            ? 'bg-brand text-white'
                            : 'border border-line bg-white text-ink-2 hover:border-[#d9d9df]',
                        )}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}

          <button
            onClick={() => go('qa')}
            className="mt-5 self-start text-[12.5px] font-semibold text-brand hover:underline"
          >
            Ask Ava about this product →
          </button>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <GhostButton className="w-[220px]" onClick={() => open3d(product.id)}>
          <CubeIcon className="h-[17px] w-[17px]" />
          View in 3D
        </GhostButton>
        <PrimaryButton className="flex-1" onClick={() => addToBasket(product.id)}>
          Add to Basket
        </PrimaryButton>
      </div>
    </div>
  )
}
