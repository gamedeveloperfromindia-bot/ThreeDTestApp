import { useLayoutEffect, useRef, useState } from 'react'

/**
 * A self-contained vector map. No tile server, no API key, nothing fetched.
 *
 * Streets are a grid, and the blocks are generated from the gaps between them,
 * so the two can never drift out of alignment. The courier's position is read
 * off the route path itself with `getPointAtLength`, which keeps the van
 * exactly on the road no matter how the route is redrawn.
 */

const W = 640
const H = 620

/** Street centre-lines. Everything else is derived from these. */
const XS = [80, 190, 330, 455, 545]
const YS = [110, 220, 350, 470, 545]

const ROUTE = [
  'M80 545',
  'L80 470',
  'L190 470',
  'L190 350',
  'L330 350',
  'L330 220',
  'L455 220',
  'L455 110',
  'L545 110',
].join(' ')

const ORIGIN = { x: 80, y: 545 }
const DEST = { x: 545, y: 110 }

/** City blocks: one per gap in the street grid, inset to leave the road clear. */
const EDGES_X = [0, ...XS, W]
const EDGES_Y = [0, ...YS, H]
const INSET = 13

type Block = { x: number; y: number; w: number; h: number; kind: 'built' | 'park' }

const BLOCKS: Block[] = []
for (let i = 0; i < EDGES_X.length - 1; i++) {
  for (let j = 0; j < EDGES_Y.length - 1; j++) {
    const x = EDGES_X[i] + INSET
    const y = EDGES_Y[j] + INSET
    const w = EDGES_X[i + 1] - EDGES_X[i] - INSET * 2
    const h = EDGES_Y[j + 1] - EDGES_Y[j] - INSET * 2
    if (w < 18 || h < 18) continue
    const park = (i === 2 && j === 3) || (i === 4 && j === 1)
    BLOCKS.push({ x, y, w, h, kind: park ? 'park' : 'built' })
  }
}

export function DeliveryMap({
  progress = 0.62,
  className,
}: {
  /** How far along the route the courier is, 0–1. */
  progress?: number
  className?: string
}) {
  const routeRef = useRef<SVGPathElement>(null)
  const [len, setLen] = useState(0)
  const [van, setVan] = useState<{ x: number; y: number } | null>(null)

  useLayoutEffect(() => {
    const path = routeRef.current
    if (!path) return
    const total = path.getTotalLength()
    setLen(total)
    const p = path.getPointAtLength(total * progress)
    setVan({ x: p.x, y: p.y })
  }, [progress])

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={`Delivery map. The courier is roughly ${Math.round(progress * 100)} percent of the way from the Newark Distribution Centre to 123 Main Street.`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="map-pin-shadow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.28" />
        </filter>
      </defs>

      <rect width={W} height={H} fill="#eef0ea" />

      {BLOCKS.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          rx="6"
          fill={b.kind === 'park' ? '#d9e7d2' : '#e3e5df'}
        />
      ))}

      {/* streets: a wide casing under a white centre line */}
      {[
        ...YS.map((y) => `M0 ${y} H${W}`),
        ...XS.map((x) => `M${x} 0 V${H}`),
      ].map((d, i) => (
        <path key={`casing-${i}`} d={d} stroke="#dcded7" strokeWidth="22" fill="none" />
      ))}
      {[
        ...YS.map((y) => `M0 ${y} H${W}`),
        ...XS.map((x) => `M${x} 0 V${H}`),
      ].map((d, i) => (
        <path key={`road-${i}`} d={d} stroke="#fbfbf9" strokeWidth="15" fill="none" />
      ))}

      {/* the leg still to come */}
      <path
        ref={routeRef}
        d={ROUTE}
        fill="none"
        stroke="#b3b6af"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 11"
      />

      {/* the leg already covered */}
      {len > 0 && (
        <path
          d={ROUTE}
          fill="none"
          stroke="#f4621f"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={`${len * progress} ${len}`}
        />
      )}

      {/* origin */}
      <g filter="url(#map-pin-shadow)">
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="13" fill="#ffffff" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="6.5" fill="#f4621f" />
      </g>
      {/* The origin is named in the endpoints bar below the map, so labelling
          it here as well only collides with that bar. */}

      {/* destination */}
      <g filter="url(#map-pin-shadow)" transform={`translate(${DEST.x} ${DEST.y})`}>
        <path d="M0-32c10 0 18 8 18 18 0 12.6-18 30-18 30S-18-1.4-18-14c0-10 8-18 18-18z" fill="#17171a" />
        <path d="M-7.5-16 0-22.5l7.5 6.5v9.5h-15z" fill="#ffffff" />
      </g>
      <text x={DEST.x} y={DEST.y - 44} fontSize="17" fontWeight="700" fill="#17171a" textAnchor="middle">
        123 Main Street
      </text>

      {/* courier, sitting exactly on the route */}
      {van && (
        <g transform={`translate(${van.x} ${van.y})`}>
          <circle r="20" fill="#f4621f" opacity="0.2">
            <animate attributeName="r" values="18;34;18" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.28;0;0.28" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <g filter="url(#map-pin-shadow)">
            <circle r="18" fill="#f4621f" />
            <circle r="18" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          </g>
          <g
            transform="translate(-10 -9) scale(0.82)"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 3.5h13v11H1z" />
            <path d="M14 7.4h5l4 3.9v3.7h-9z" />
            <circle cx="6" cy="17" r="2.1" />
            <circle cx="18" cy="17" r="2.1" />
          </g>
        </g>
      )}
    </svg>
  )
}
