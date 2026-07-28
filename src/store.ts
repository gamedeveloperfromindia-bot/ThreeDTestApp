import { create } from 'zustand'
import { PRODUCTS, TAX_RATE, productById, type SectionId } from './data/products'
import {
  SEED_TRANSCRIPTS,
  isAffirmative,
  isNegative,
  msg,
  replyTo,
  type Message,
} from './data/dialogue'
import { sectionById } from './data/products'
import { cents } from './lib/format'

export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'needs'
  | 'navigate'
  | 'product'
  | 'qa'
  | 'added'
  | 'continue'
  | 'basket'
  | 'checkout'
  | 'success'
  | 'fulfillment'
  | 'tracking'
  | 'farewell'
  | 'features'

export type BasketLine = { productId: string; qty: number }

type State = {
  screen: ScreenId
  /** Drives the product screen — screens 05/06 are the same view, different product. */
  productId: string
  /** Which bay of the 3D showroom the camera is heading to. */
  section: SectionId
  /** True once the camera has parked in front of the current bay. */
  arrived: boolean
  /** Product the showroom should single out when it gets there. */
  focusProduct: string | null
  /** Product Ava has just offered to show — lets a bare "yes" mean something. */
  pendingOffer: string | null
  /** Variant selections, keyed `productId:groupLabel`. */
  variant: Record<string, string>
  basket: BasketLine[]
  wishlist: string[]
  chat: Record<string, Message[]>
  /** Ava is composing a reply — renders the typing dots. */
  thinking: boolean
  viewer3d: string | null

  go: (screen: ScreenId) => void
  openProduct: (productId: string) => void
  goToSection: (section: SectionId) => void
  showInShowroom: (productId: string) => void
  setArrived: (arrived: boolean) => void
  setVariant: (key: string, optionId: string) => void
  addToBasket: (productId: string, qty?: number) => void
  setQty: (productId: string, qty: number) => void
  removeLine: (productId: string) => void
  toggleWishlist: (productId: string) => void
  open3d: (productId: string | null) => void
  send: (screen: ScreenId, text: string) => void
  reset: () => void
}

const seedChat = (): Record<string, Message[]> => {
  const out: Record<string, Message[]> = {}
  for (const [k, v] of Object.entries(SEED_TRANSCRIPTS)) out[k] = [...v!]
  return out
}

/** Basket the design shows once both hero products have been added. */
const DEMO_BASKET: BasketLine[] = [
  { productId: 'fridge-samsung-550l', qty: 1 },
  { productId: 'iphone-15-pro', qty: 1 },
]

/** Selections the design board shows for the two hero products. */
const SEED_VARIANTS: Record<string, string> = {
  'iphone-15-pro:Storage': '256gb',
}

const INITIAL = {
  screen: 'splash' as ScreenId,
  productId: PRODUCTS[0].id,
  section: 'refrigerators' as SectionId,
  arrived: false,
  focusProduct: null as string | null,
  pendingOffer: null as string | null,
  basket: DEMO_BASKET,
  wishlist: [] as string[],
  thinking: false,
  viewer3d: null as string | null,
}

export const useStore = create<State>((set, get) => ({
  ...INITIAL,
  variant: { ...SEED_VARIANTS },
  chat: seedChat(),

  go: (screen) => set({ screen }),

  openProduct: (productId) => set({ productId, screen: 'product' }),

  // Changing bay restarts the walk, so Ava says "heading there" again.
  goToSection: (section) => set({ section, arrived: false, focusProduct: null }),

  /** Walk to a specific product's bay and single that product out on arrival. */
  showInShowroom: (productId) =>
    set({
      section: productById(productId).section,
      arrived: false,
      focusProduct: productId,
      screen: 'navigate',
    }),

  setArrived: (arrived) => set({ arrived }),

  setVariant: (key, optionId) =>
    set((s) => ({ variant: { ...s.variant, [key]: optionId } })),

  addToBasket: (productId, qty = 1) =>
    set((s) => {
      const line = s.basket.find((l) => l.productId === productId)
      const basket = line
        ? s.basket.map((l) =>
            l.productId === productId ? { ...l, qty: l.qty + qty } : l,
          )
        : [...s.basket, { productId, qty }]
      return { basket, screen: 'added' }
    }),

  setQty: (productId, qty) =>
    set((s) => ({
      basket:
        qty <= 0
          ? s.basket.filter((l) => l.productId !== productId)
          : s.basket.map((l) => (l.productId === productId ? { ...l, qty } : l)),
    })),

  removeLine: (productId) =>
    set((s) => ({ basket: s.basket.filter((l) => l.productId !== productId) })),

  toggleWishlist: (productId) =>
    set((s) => ({
      wishlist: s.wishlist.includes(productId)
        ? s.wishlist.filter((id) => id !== productId)
        : [...s.wishlist, productId],
    })),

  open3d: (productId) => set({ viewer3d: productId }),

  send: (screen, text) => {
    const body = text.trim()
    if (!body) return
    const offer = get().pendingOffer

    set((s) => ({
      chat: { ...s.chat, [screen]: [...(s.chat[screen] ?? []), msg('user', body)] },
      thinking: true,
    }))

    const say = (line: string) =>
      set((s) => ({
        chat: { ...s.chat, [screen]: [...(s.chat[screen] ?? []), msg('ava', line)] },
        thinking: false,
      }))

    window.setTimeout(() => {
      // Guard against the user navigating away mid-reply.
      if (!get().thinking) return

      // Ava offered to show something and the shopper said yes — take them.
      if (offer && isAffirmative(body)) {
        const product = productById(offer)
        say(
          `Of course — walking you to the ${sectionById(product.section).label} section now. The ${product.shortName} is the one lit up.`,
        )
        set({ pendingOffer: null })
        get().showInShowroom(offer)
        return
      }

      if (offer && isNegative(body)) {
        set({ pendingOffer: null })
        say('No problem. Ask me anything else and I will dig into it.')
        return
      }

      const reply = replyTo(body, screen)
      say(reply.text)
      set({ pendingOffer: reply.offer ?? null })
    }, 750)
  },

  reset: () => set({ ...INITIAL, variant: {}, chat: seedChat() }),
}))

/** Derived money values — one source of truth for basket, checkout and receipt. */
export function useTotals() {
  const basket = useStore((s) => s.basket)
  const items = basket.reduce((n, l) => n + l.qty, 0)
  const subtotal = cents(
    basket.reduce((n, l) => n + productById(l.productId).price * l.qty, 0),
  )
  const shipping = 0
  const tax = cents(subtotal * TAX_RATE)
  return { items, subtotal, shipping, tax, total: cents(subtotal + shipping + tax) }
}
