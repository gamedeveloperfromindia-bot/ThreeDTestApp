const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

export const money = (n: number) => usd.format(n)

/** Round to cents without float drift showing up in totals. */
export const cents = (n: number) => Math.round(n * 100) / 100

export const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(' ')
