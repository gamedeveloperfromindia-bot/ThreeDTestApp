import type { ScreenId } from '../store'
import type { SectionId } from './products'

export type Message = {
  id: string
  role: 'ava' | 'user'
  /** `**bold**` segments are rendered emphasised. */
  text: string
  /** Renders the animated voice waveform under the text. */
  voice?: boolean
}

let seq = 0
export const msg = (
  role: Message['role'],
  text: string,
  voice = false,
): Message => ({ id: `m${++seq}`, role, text, voice })

/** The scripted transcript each screen opens with, straight from the design. */
export const SEED_TRANSCRIPTS: Partial<Record<ScreenId, Message[]>> = {
  welcome: [
    msg('ava', "Hello! I'm Ava, your AI shopping assistant."),
    msg('ava', 'How can I help you today?', true),
  ],
  needs: [
    msg('user', "I'm looking for a refrigerator and a new smartphone."),
    msg(
      'ava',
      "Great! I'll help you find the best options.\nWhat's most important to you?",
    ),
  ],
  navigate: [
    msg('ava', 'Heading to **Refrigerators** section.'),
    msg('ava', 'This way please!', true),
  ],
  qa: [
    msg('user', 'Does this refrigerator consume less electricity?'),
    msg(
      'ava',
      'Yes! It has a 3 Star energy rating and Digital Inverter Compressor which reduces energy consumption and keeps it running longer.',
    ),
    msg('user', 'Does it come with delivery?'),
    msg('ava', 'Yes, we provide free delivery and installation for this product.'),
  ],
  continue: [msg('ava', 'What would you like to explore next?')],
  farewell: [
    msg('ava', 'Thank you for shopping with us!\nIt was a pleasure assisting you.'),
    msg('ava', 'See you again soon!', true),
  ],
}

/**
 * An `offer` means Ava just proposed showing a product in 3D. The store holds
 * it open until the next message, so a plain "yes" can be acted on.
 */
export type Reply = { text: string; offer?: string }

type Rule = { match: RegExp; reply: string; offer?: string }

const AFFIRMATIVE =
  /^(y|ya|yes|yeah|yep|yup|sure|ok|okay|please|go on|go ahead|do it|show me|let'?s go|sounds good|absolutely|why not|definitely)\b/i

const NEGATIVE = /^(n|no|nope|nah|not now|later|maybe later|no thanks|don'?t)\b/i

export const isAffirmative = (t: string) =>
  AFFIRMATIVE.test(t.trim()) || /\bshow (me|it|them)\b/i.test(t)

export const isNegative = (t: string) => NEGATIVE.test(t.trim())

/**
 * Deterministic stand-in for a real assistant: first matching rule wins, and
 * every screen has a fallback so Ava always says something sensible. Swapping
 * this for a live model means replacing `replyTo` alone.
 */
const RULES: Rule[] = [
  {
    match: /electric|energy|power|consum|efficien|star rating/i,
    reply:
      'Yes! It has a 3 Star energy rating and Digital Inverter Compressor which reduces energy consumption and keeps it running longer.',
  },
  {
    match: /deliver|shipping|install|ship/i,
    reply: 'Yes, we provide free delivery and installation for this product.',
  },
  {
    match: /warrant|guarantee|repair/i,
    reply:
      'It comes with a 1 Year Comprehensive Warranty, plus 10 years on the Digital Inverter Compressor.',
  },
  {
    match: /price|cost|cheap|budget|discount|offer/i,
    reply:
      'The refrigerator is $899.00 and the iPhone 15 Pro is $1,199.00. Both qualify for free standard delivery today.',
  },
  {
    match: /fridge|refrigerat|cooling/i,
    reply:
      'The Samsung 550L Frost Free Double Door is our best seller — 550L capacity, Twin Cooling Plus™ and a Digital Inverter Compressor. Shall I show it in 3D?',
    offer: 'fridge-samsung-550l',
  },
  {
    match: /phone|iphone|mobile|smartphone/i,
    reply:
      'The iPhone 15 Pro has the A17 Pro chip, a titanium design and a 48MP main camera. Storage goes from 128GB up to 1TB. Shall I show it in 3D?',
    offer: 'iphone-15-pro',
  },
  {
    match: /\btvs?\b|televis|oled/i,
    reply:
      'The LG 55" OLED evo is our sharpest panel — self-lit pixels, Dolby Vision and 120Hz for gaming. Shall I show it in 3D?',
    offer: 'tv-lg-oled-55',
  },
  {
    match: /wash(er|ing)/i,
    reply:
      'The Bosch 8kg Front Load runs on an EcoSilence Drive motor with a 10 year warranty on it. Shall I show it in 3D?',
    offer: 'washer-bosch-8kg',
  },
  {
    match: /storage|256|512|1tb|128/i,
    reply:
      '256GB is the sweet spot for most people. 512GB and 1TB are available if you shoot a lot of ProRes video.',
  },
  {
    match: /basket|cart|checkout|buy|order/i,
    reply:
      'Your basket has 2 items totalling $2,266.82 including tax. Ready to check out whenever you are.',
  },
  {
    match: /track|where.*order|status/i,
    reply:
      'Order #ASRA48729 is confirmed and arriving by 25 May 2025. I will send updates as it moves.',
  },
  {
    match: /thank|thanks|bye|goodbye/i,
    reply: 'My pleasure! Come back any time — I will be right here.',
  },
  {
    match: /hello|hi\b|hey/i,
    reply: 'Hi again! Tell me what you are shopping for and I will take you there.',
  },
]

const FALLBACK: Record<string, string> = {
  welcome:
    'I can help you find products, compare them in 3D and check out — what are you shopping for today?',
  needs:
    'Noted. I will weigh that when I shortlist options for you. Anything else that matters?',
  navigate:
    'We are almost at the Refrigerators section — follow the lit path and I will meet you there.',
  qa: 'Good question. This model is a strong all-rounder, and I can compare it against alternatives if you like.',
  continue:
    'I can show you Kitchen Appliances, Smartphones, TV & Audio, Small Appliances or Air Conditioners.',
  farewell: 'Thank you again! Your order is on its way.',
}

/**
 * Which showroom bay a request should take you to. Phones are checked first so
 * "a refrigerator and a new smartphone" lands where the shopper's attention
 * ended up, rather than where the sentence started.
 */
export function detectSection(text: string): SectionId | null {
  if (/phone|iphone|mobile|smartphone|galaxy|pixel|oneplus|xiaomi/i.test(text))
    return 'smartphones'
  if (/fridge|refrigerat|freezer|cooling/i.test(text)) return 'refrigerators'
  if (/microwave|blender|wash(er|ing)|kitchen|oven|dishwash/i.test(text)) return 'kitchen'
  if (/\btvs?\b|televis|speaker|audio|sound|air ?condition|\bacs?\b/i.test(text)) return 'more'
  return null
}

export function replyTo(text: string, screen: ScreenId): Reply {
  const hit = RULES.find((r) => r.match.test(text))
  if (hit) return { text: hit.reply, offer: hit.offer }
  return {
    text:
      FALLBACK[screen] ??
      'I am on it. Ask me about price, features, delivery or warranty and I will fill you in.',
  }
}
