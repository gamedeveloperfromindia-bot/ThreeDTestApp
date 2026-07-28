import { DeliveryMap } from '../components/DeliveryMap'
import { GhostButton, IconButton, PrimaryButton } from '../components/ui'
import { BackIcon, CheckIcon, ChatIcon, PinIcon, TruckIcon } from '../components/icons'
import { ORDER, TRACKING } from '../data/products'
import { useStore } from '../store'
import { cx } from '../lib/format'

/** 16 — Live order tracking with the delivery route on a map. */
export function Tracking() {
  const go = useStore((s) => s.go)

  return (
    <div className="flex h-full flex-col bg-white px-7 pt-6 pb-6">
      <header className="flex items-center gap-3.5">
        <IconButton aria-label="Back" onClick={() => go('fulfillment')}>
          <BackIcon className="h-5 w-5" />
        </IconButton>
        <div className="min-w-0 flex-1">
          <h2 className="text-[16px] font-bold tracking-[-0.01em]">Track Order</h2>
          <p className="text-[12px] text-muted">Order #{ORDER.id}</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-[12px] font-bold text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {TRACKING.status}
        </span>
      </header>

      <div className="mt-4 flex min-h-0 flex-1 gap-5">
        {/* map */}
        {/* bg matches the map's land colour so any letterboxing is invisible */}
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-line bg-[#eef0ea]">
          <DeliveryMap progress={TRACKING.progress} className="h-full w-full" />

          {/* ETA, floating over the map */}
          <div className="absolute top-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,.28)] backdrop-blur">
            <p className="text-[11px] font-semibold tracking-[0.06em] text-muted uppercase">
              Arriving today
            </p>
            <p className="mt-0.5 text-[19px] font-extrabold text-ink">{TRACKING.eta}</p>
            <p className="mt-1 text-[12px] font-medium text-muted">
              {TRACKING.distance} · {TRACKING.stopsBefore} stops before you
            </p>
          </div>

          {/* route endpoints */}
          <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,.22)] backdrop-blur">
            <TruckIcon className="h-[18px] w-[18px] shrink-0 text-brand" />
            <p className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink-2">
              {TRACKING.from}
            </p>
            <span className="text-muted">→</span>
            <PinIcon className="h-[16px] w-[16px] shrink-0 text-ink" />
            <p className="min-w-0 flex-1 truncate text-right text-[12px] font-semibold text-ink">
              {TRACKING.to}
            </p>
          </div>
        </div>

        {/* courier + timeline */}
        <div className="flex w-[300px] shrink-0 flex-col">
          <div className="flex items-center gap-3 rounded-2xl border border-line p-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
              <TruckIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-bold">{TRACKING.courier.name}</p>
              <p className="truncate text-[11.5px] text-muted">{TRACKING.courier.vehicle}</p>
            </div>
            <span className="shrink-0 text-[12px] font-semibold text-ink-2">
              ★ {TRACKING.courier.rating}
            </span>
          </div>

          <h3 className="mt-5 text-[13px] font-bold">Delivery Progress</h3>

          <ol className="mt-3 min-h-0 flex-1 overflow-y-auto scroll-slim pr-1">
            {TRACKING.steps.map((step, i) => {
              const last = i === TRACKING.steps.length - 1
              return (
                <li key={step.label} className="relative flex gap-3.5 pb-5 last:pb-0">
                  {/* connector */}
                  {!last && (
                    <span
                      className={cx(
                        'absolute top-6 left-[11px] w-[2px]',
                        step.done ? 'bg-brand' : 'bg-line',
                      )}
                      style={{ bottom: 0 }}
                    />
                  )}

                  <span
                    className={cx(
                      'relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full',
                      step.done ? 'bg-brand text-white' : 'border-2 border-line bg-white',
                    )}
                  >
                    {step.done ? (
                      <CheckIcon className="h-3 w-3" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9c9d0]" />
                    )}
                  </span>

                  <div className="min-w-0 -mt-0.5">
                    <p
                      className={cx(
                        'text-[13px] leading-snug',
                        'current' in step && step.current
                          ? 'font-bold text-brand'
                          : step.done
                            ? 'font-semibold text-ink'
                            : 'font-semibold text-muted',
                      )}
                    >
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-muted">{step.at}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <GhostButton className="w-[220px]" onClick={() => go('farewell')}>
          <ChatIcon className="h-[17px] w-[17px]" />
          Message Courier
        </GhostButton>
        <PrimaryButton className="flex-1" onClick={() => go('farewell')}>
          Done
        </PrimaryButton>
      </div>
    </div>
  )
}
