import { GhostButton } from '../components/ui'
import { TruckIcon } from '../components/icons'
import { ORDER } from '../data/products'
import { useStore } from '../store'

/** 13 — Fulfilment information. */
export function Fulfillment() {
  const go = useStore((s) => s.go)

  return (
    <div className="flex h-full flex-col items-center justify-center bg-white px-10 pt-10 pb-8 text-center">
      <div className="grid h-[92px] w-[92px] place-items-center rounded-full bg-brand-50">
        <TruckIcon className="h-11 w-11 text-brand" />
      </div>

      <h2 className="mt-6 text-[19px] leading-[1.4] font-bold tracking-[-0.01em]">
        We will deliver your order
        <br />
        to your doorstep.
      </h2>

      <dl className="mt-6 space-y-1.5">
        <dt className="text-[13px] text-muted">Estimated Delivery</dt>
        <dd className="text-[14px] font-semibold">{ORDER.estimatedDelivery}</dd>
        <dd className="pt-1 text-[13px] text-muted">{ORDER.window}</dd>
      </dl>

      <GhostButton className="mt-auto w-full" onClick={() => go('tracking')}>
        Track Order
      </GhostButton>
    </div>
  )
}
