import type { ReactNode } from 'react'
import type { ScreenId } from '../store'
import { FRIDGE, PHONE } from '../data/products'

import { Splash } from './Splash'
import { Welcome } from './Welcome'
import { NeedsCapture } from './NeedsCapture'
import { Navigation } from './Navigation'
import { ProductView } from './ProductView'
import { QA } from './QA'
import { AddedToBasket } from './AddedToBasket'
import { ContinueShopping } from './ContinueShopping'
import { Basket } from './Basket'
import { Checkout } from './Checkout'
import { PaymentSuccess } from './PaymentSuccess'
import { Fulfillment } from './Fulfillment'
import { Tracking } from './Tracking'
import { Farewell } from './Farewell'
import { KeyFeatures } from './KeyFeatures'

export type StoryCard = {
  /** Unique per card — screens 05/06 share a component but not a card. */
  id: string
  screen: ScreenId
  no: string
  title: string
  /** Column span out of 24, mirroring the widths in the source design. */
  span: number
  node: ReactNode
}

/** The 15 cards of the design board, in board order. */
export const STORY_CARDS: StoryCard[] = [
  { id: 'splash', screen: 'splash', no: '01', title: 'SPLASH / LOADING', span: 4, node: <Splash preview /> },
  { id: 'welcome', screen: 'welcome', no: '02', title: 'WELCOME / GREETING', span: 6, node: <Welcome /> },
  { id: 'needs', screen: 'needs', no: '03', title: 'NEEDS CAPTURE', span: 4, node: <NeedsCapture /> },
  { id: 'navigate', screen: 'navigate', no: '04', title: 'NAVIGATION TO PRODUCTS', span: 4, node: <Navigation preview /> },
  { id: 'product-fridge', screen: 'product', no: '05', title: 'PRODUCT VIEW – REFRIGERATOR', span: 6, node: <ProductView productId={FRIDGE.id} /> },

  { id: 'product-phone', screen: 'product', no: '06', title: 'PRODUCT VIEW – SMARTPHONE', span: 6, node: <ProductView productId={PHONE.id} /> },
  { id: 'qa', screen: 'qa', no: '07', title: 'Q&A WITH ASSISTANT', span: 6, node: <QA /> },
  { id: 'added', screen: 'added', no: '08', title: 'ADDED TO BASKET', span: 6, node: <AddedToBasket /> },
  { id: 'continue', screen: 'continue', no: '09', title: 'CONTINUE SHOPPING', span: 6, node: <ContinueShopping /> },

  { id: 'basket', screen: 'basket', no: '10', title: 'BASKET', span: 4, node: <Basket /> },
  { id: 'checkout', screen: 'checkout', no: '11', title: 'CHECKOUT', span: 5, node: <Checkout /> },
  { id: 'success', screen: 'success', no: '12', title: 'PAYMENT SUCCESS', span: 3, node: <PaymentSuccess /> },
  { id: 'fulfillment', screen: 'fulfillment', no: '13', title: 'FULFILLMENT INFO', span: 4, node: <Fulfillment /> },
  { id: 'farewell', screen: 'farewell', no: '14', title: 'FAREWELL', span: 4, node: <Farewell /> },
  { id: 'features', screen: 'features', no: '15', title: 'KEY FEATURES', span: 4, node: <KeyFeatures /> },
]

/** Linear order used by the prev/next controls in app mode. */
export const FLOW: ScreenId[] = [
  'splash',
  'welcome',
  'needs',
  'navigate',
  'product',
  'qa',
  'added',
  'continue',
  'basket',
  'checkout',
  'success',
  'fulfillment',
  'tracking',
  'farewell',
  'features',
]

export const SCREEN_LABEL: Record<ScreenId, string> = {
  splash: '01 · Splash',
  welcome: '02 · Welcome',
  needs: '03 · Needs capture',
  navigate: '04 · Navigation',
  product: '05 · Product view',
  qa: '07 · Q&A',
  added: '08 · Added to basket',
  continue: '09 · Continue shopping',
  basket: '10 · Basket',
  checkout: '11 · Checkout',
  success: '12 · Payment success',
  fulfillment: '13 · Fulfillment',
  tracking: '16 · Order tracking',
  farewell: '14 · Farewell',
  features: '15 · Key features',
}

/** The live app renders one screen at a time from the store. */
export function renderScreen(screen: ScreenId): ReactNode {
  switch (screen) {
    case 'splash':
      return <Splash />
    case 'welcome':
      return <Welcome />
    case 'needs':
      return <NeedsCapture />
    case 'navigate':
      return <Navigation />
    case 'product':
      return <ProductView />
    case 'qa':
      return <QA />
    case 'added':
      return <AddedToBasket />
    case 'continue':
      return <ContinueShopping />
    case 'basket':
      return <Basket />
    case 'checkout':
      return <Checkout />
    case 'success':
      return <PaymentSuccess />
    case 'fulfillment':
      return <Fulfillment />
    case 'tracking':
      return <Tracking />
    case 'farewell':
      return <Farewell />
    case 'features':
      return <KeyFeatures />
  }
}
