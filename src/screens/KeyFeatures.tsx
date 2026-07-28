import { ICON_MAP } from '../components/iconMap'
import { KEY_FEATURES } from '../data/products'

/** 15 — The capability summary that closes the deck. */
export function KeyFeatures() {
  return (
    <div className="flex h-full flex-col justify-center bg-white px-8 py-9">
      <ul className="space-y-[18px]">
        {KEY_FEATURES.map(({ icon, title, body }) => {
          const Icon = ICON_MAP[icon]
          return (
            <li key={title} className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                <Icon className="h-[21px] w-[21px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold">{title}</p>
                <p className="mt-0.5 text-[12.5px] text-muted">{body}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
