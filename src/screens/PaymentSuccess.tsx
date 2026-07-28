import { Confetti, GhostButton } from '../components/ui'
import { CheckIcon } from '../components/icons'
import { CUSTOMER, ORDER } from '../data/products'
import { useStore } from '../store'

/** 12 — Payment confirmation. */
export function PaymentSuccess() {
  const go = useStore((s) => s.go)

  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-white px-10 pt-10 pb-8 text-center">
      <Confetti count={30} />

      <div
        className="relative grid h-[92px] w-[92px] place-items-center rounded-full bg-brand-50"
        style={{ animation: 'pop-in .5s cubic-bezier(.2,.8,.3,1.2) both' }}
      >
        <CheckIcon className="h-11 w-11 text-brand" />
      </div>

      <h2 className="relative mt-6 text-[22px] font-bold tracking-[-0.01em]">
        Payment Successful!
      </h2>
      <p className="relative mt-2.5 text-[13.5px] font-semibold text-ink-2">
        Order #{ORDER.id}
      </p>
      <p className="relative mt-3 max-w-[300px] text-[13px] leading-[1.6] text-muted">
        A confirmation email has been sent to {CUSTOMER.email}
      </p>

      <GhostButton className="relative mt-auto w-full" onClick={() => go('fulfillment')}>
        View Order Details
      </GhostButton>
    </div>
  )
}
