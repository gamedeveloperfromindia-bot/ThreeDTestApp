import { Scaled } from './components/Scaled'
import { STORY_CARDS } from './screens/registry'
import { useStore } from './store'

/**
 * The full design board: all fifteen screens laid out at once, each card
 * running the real, interactive component rather than a picture of it.
 */
export function Storyboard({ onOpen }: { onOpen: () => void }) {
  const go = useStore((s) => s.go)
  const openProduct = useStore((s) => s.openProduct)

  return (
    <div className="mx-auto grid max-w-[1560px] grid-cols-24 gap-x-5 gap-y-7 px-8 py-8">
      {STORY_CARDS.map((card) => (
        <section
          key={card.id}
          className="flex flex-col"
          style={{ gridColumn: `span ${card.span} / span ${card.span}` }}
        >
          <button
            onClick={() => {
              if (card.id === 'product-phone') openProduct('iphone-15-pro')
              else if (card.id === 'product-fridge') openProduct('fridge-samsung-550l')
              else go(card.screen)
              onOpen()
            }}
            className="mb-2 flex items-baseline gap-1.5 text-left text-[11px] font-bold tracking-[0.09em] text-ink-2 uppercase transition-colors hover:text-brand"
            title="Open this screen in the app"
          >
            {card.no}. {card.title}
          </button>

          <div className="h-[356px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_3px_rgba(0,0,0,.05)]">
            <Scaled logicalHeight={760}>{card.node}</Scaled>
          </div>
        </section>
      ))}
    </div>
  )
}
