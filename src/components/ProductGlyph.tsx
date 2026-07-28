import type { ModelKind } from '../data/products'

/**
 * Flat vector stand-ins used wherever a product appears at thumbnail size —
 * basket rows, the image rail, category tiles. Live WebGL is reserved for the
 * hero moments so a screen full of small products stays cheap to render.
 */

type Props = { kind: ModelKind | 'cluster'; className?: string }

const S = '#c3c6cc'
const S2 = '#a9adb5'
const D = '#3a3d44'
const D2 = '#22242a'

export function ProductGlyph({ kind, className }: Props) {
  return (
    <svg viewBox="0 0 80 100" className={className} aria-hidden="true">
      {shapes[kind]}
    </svg>
  )
}

const shapes: Record<ModelKind | 'cluster', React.ReactNode> = {
  refrigerator: (
    <g>
      <rect x="22" y="8" width="36" height="84" rx="4" fill={S} />
      <rect x="22" y="8" width="12" height="84" rx="4" fill="#d6d9de" />
      <rect x="22" y="32" width="36" height="1.6" fill={S2} />
      <rect x="50" y="14" width="3" height="14" rx="1.5" fill={D} />
      <rect x="50" y="38" width="3" height="22" rx="1.5" fill={D} />
      <rect x="27" y="14" width="12" height="13" rx="2" fill={D2} />
      <rect x="24" y="92" width="4" height="4" fill={D2} />
      <rect x="52" y="92" width="4" height="4" fill={D2} />
    </g>
  ),
  smartphone: (
    <g>
      <rect x="24" y="6" width="32" height="88" rx="8" fill={S2} />
      <rect x="27" y="9" width="26" height="82" rx="6" fill="#15171d" />
      <rect x="34" y="11" width="12" height="3.5" rx="1.75" fill="#000" />
      <rect x="28" y="10" width="18" height="18" rx="5" fill="#2a2d35" />
      <circle cx="33" cy="15" r="3.2" fill="#0d1014" />
      <circle cx="41" cy="15" r="3.2" fill="#0d1014" />
      <circle cx="33" cy="23" r="3.2" fill="#0d1014" />
      <rect x="56" y="24" width="1.6" height="12" rx="0.8" fill={S} />
    </g>
  ),
  washer: (
    <g>
      <rect x="14" y="16" width="52" height="70" rx="5" fill="#eceef1" stroke={S} strokeWidth="1.5" />
      <rect x="14" y="16" width="52" height="13" rx="5" fill={S} />
      <circle cx="58" cy="22.5" r="3.4" fill={D} />
      <circle cx="40" cy="56" r="19" fill="#dfe2e7" />
      <circle cx="40" cy="56" r="13" fill={D2} />
      <circle cx="40" cy="56" r="9" fill="#3f434b" />
    </g>
  ),
  microwave: (
    <g>
      <rect x="6" y="28" width="68" height="44" rx="5" fill={D} />
      <rect x="11" y="33" width="44" height="34" rx="3" fill="#15171d" />
      <rect x="14" y="36" width="38" height="28" rx="2" fill="#2b2f37" />
      <rect x="59" y="34" width="11" height="8" rx="1.5" fill="#3d6cf0" />
      <circle cx="64.5" cy="55" r="4.5" fill={S} />
    </g>
  ),
  tv: (
    <g>
      <rect x="4" y="18" width="72" height="46" rx="3" fill={D2} />
      <rect x="7" y="21" width="66" height="40" rx="2" fill="#1e4b8f" />
      <rect x="38" y="64" width="4" height="12" fill={D} />
      <rect x="26" y="76" width="28" height="4" rx="2" fill={D} />
    </g>
  ),
  blender: (
    <g>
      <path d="M28 16h24l-3 44H31z" fill="#dde3ea" opacity=".85" />
      <rect x="26" y="10" width="28" height="7" rx="3" fill={D2} />
      <rect x="29" y="58" width="22" height="6" rx="2" fill="#cfd5dc" />
      <rect x="24" y="64" width="32" height="24" rx="5" fill={D2} />
      <circle cx="47" cy="76" r="4" fill={S} />
    </g>
  ),
  speaker: (
    <g>
      <path d="M27 20h26l4 68H23z" fill={D} />
      <rect x="25" y="20" width="30" height="16" rx="4" fill="#4a4e57" />
      <rect x="27" y="24" width="26" height="3" rx="1.5" fill="#f4621f" />
      <circle cx="40" cy="62" r="12" fill="#2b2e35" />
      <circle cx="40" cy="62" r="6" fill="#4a4e57" />
    </g>
  ),
  ac: (
    <g>
      <rect x="4" y="34" width="72" height="24" rx="9" fill="#f4f5f7" stroke={S} strokeWidth="1.5" />
      <rect x="12" y="52" width="56" height="4" rx="2" fill={S} />
      <rect x="54" y="40" width="14" height="5" rx="2" fill="#3d6cf0" />
    </g>
  ),
  cluster: (
    <g>
      <rect x="4" y="26" width="26" height="60" rx="3" fill={S} />
      <rect x="4" y="46" width="26" height="1.4" fill={S2} />
      <rect x="25" y="32" width="2.4" height="10" rx="1.2" fill={D} />
      <rect x="34" y="44" width="30" height="20" rx="3" fill={D} />
      <rect x="37" y="47" width="19" height="14" rx="2" fill="#15171d" />
      <rect x="60" y="30" width="16" height="34" rx="4" fill={S2} />
      <rect x="62" y="32" width="12" height="30" rx="3" fill="#15171d" />
      <rect x="36" y="68" width="22" height="18" rx="4" fill={D2} />
      <path d="M40 56h14l-2 12H42z" fill="#dde3ea" opacity=".9" />
    </g>
  ),
}
