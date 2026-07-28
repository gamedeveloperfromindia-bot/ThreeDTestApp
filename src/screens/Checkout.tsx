import { PrimaryButton } from '../components/ui'
import { ChevronDown, LockIcon } from '../components/icons'
import { CUSTOMER } from '../data/products'
import { useStore, useTotals } from '../store'
import { money } from '../lib/format'

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <span className="shrink-0 text-[12.5px] text-muted">{label}</span>
      <span className="text-right text-[12.5px] leading-[1.45] font-semibold whitespace-pre-line">
        {value}
      </span>
    </div>
  )
}

function Money({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className={strong ? 'text-[14px] font-bold' : 'text-[12.5px] text-muted'}>{label}</span>
      <span className={strong ? 'text-[16px] font-extrabold' : 'text-[12.5px] font-semibold'}>
        {value}
      </span>
    </div>
  )
}

/** 11 — Checkout: delivery details beside the order summary. */
export function Checkout() {
  const go = useStore((s) => s.go)
  const { items, subtotal, shipping, tax, total } = useTotals()

  return (
    <div className="flex h-full flex-col bg-white px-8 pt-8 pb-7">
      <div className="flex min-h-0 flex-1 gap-5">
        {/* delivery */}
        <section className="flex min-w-0 flex-1 flex-col rounded-2xl border border-line p-5">
          <header className="flex items-baseline justify-between">
            <h2 className="text-[14.5px] font-bold">Delivery Details</h2>
            <button className="text-[12.5px] font-semibold text-brand hover:underline">Edit</button>
          </header>

          <div className="mt-2 divide-y divide-line">
            <Row label="Full Name" value={CUSTOMER.fullName} />
            <Row label="Phone Number" value={CUSTOMER.phone} />
            <Row label="Address" value={CUSTOMER.address} />
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="text-[12.5px] text-muted">Delivery Method</span>
            <label className="relative">
              <select
                defaultValue={CUSTOMER.deliveryMethod}
                className="h-9 appearance-none rounded-lg border border-line bg-white pr-8 pl-3 text-[12.5px] font-semibold outline-none"
              >
                <option>{CUSTOMER.deliveryMethod}</option>
                <option>Express Delivery (+$19.00)</option>
                <option>Collect in store (Free)</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-muted" />
            </label>
          </div>
        </section>

        {/* summary */}
        <section className="flex w-[300px] shrink-0 flex-col gap-4">
          <div className="rounded-2xl border border-line p-5">
            <h2 className="text-[14.5px] font-bold">Order Summary</h2>
            <div className="mt-1 divide-y divide-line">
              <Money label={`Items (${items})`} value={money(subtotal)} />
              <Money label="Shipping" value={money(shipping)} />
              <Money label="Tax" value={money(tax)} />
              <Money label="Total" value={money(total)} strong />
            </div>
          </div>

          <div className="rounded-2xl border border-line p-5">
            <h2 className="text-[14.5px] font-bold">Payment Method</h2>
            <div className="mt-3.5 flex items-center gap-3">
              <span className="grid h-[26px] w-[40px] shrink-0 place-items-center rounded-[5px] bg-[#1a1f71] text-[10px] font-extrabold tracking-wide text-white">
                VISA
              </span>
              <span className="flex-1 text-[12.5px] font-semibold tracking-[0.14em] text-ink-2">
                ····&nbsp;{CUSTOMER.card.last4}
              </span>
              <button className="text-[12.5px] font-semibold text-brand hover:underline">
                Change
              </button>
            </div>
          </div>
        </section>
      </div>

      <PrimaryButton className="mt-5 w-full" onClick={() => go('success')}>
        Pay Securely
        <LockIcon className="h-[17px] w-[17px]" />
      </PrimaryButton>
    </div>
  )
}
