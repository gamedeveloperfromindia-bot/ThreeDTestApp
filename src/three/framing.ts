import type { ModelKind } from '../data/products'

/** Per-model scale + lift so any product frames nicely in a shared camera rig. */
export const MODEL_FRAMING: Record<ModelKind, { scale: number; y: number }> = {
  refrigerator: { scale: 1, y: 0 },
  smartphone: { scale: 1.05, y: 0 },
  washer: { scale: 1.15, y: 0 },
  microwave: { scale: 1.25, y: 0 },
  tv: { scale: 0.9, y: 0.1 },
  blender: { scale: 1.35, y: 0.25 },
  speaker: { scale: 1.3, y: 0 },
  ac: { scale: 1.05, y: 0 },
}

/**
 * Distance from each model's origin down to the surface it stands on, in model
 * units. Multiplied by a slot's scale, this is what puts a product flat on a
 * showroom plinth without hand-tuning every position.
 */
export const BASE_OFFSET: Record<ModelKind, number> = {
  refrigerator: 1.13,
  smartphone: 0.975,
  washer: 0.8,
  microwave: 0.425,
  tv: 0.56,
  blender: 0.9,
  speaker: 0.75,
  ac: 0.31,
}

/** How big each model should be when displayed in a showroom bay. */
export const SHOWROOM_SCALE: Record<ModelKind, number> = {
  refrigerator: 1,
  smartphone: 0.5,
  washer: 1,
  microwave: 0.85,
  tv: 1,
  blender: 0.9,
  speaker: 1,
  ac: 1,
}

/**
 * Individual plinth under a product in a bay. Free-standing units get none
 * (`h: 0`); everything small is raised to roughly counter height so a phone
 * and a fridge can share an aisle without the phone disappearing.
 */
export const PEDESTAL: Record<ModelKind, { h: number; w: number; d: number }> = {
  refrigerator: { h: 0, w: 0, d: 0 },
  washer: { h: 0, w: 0, d: 0 },
  smartphone: { h: 1.05, w: 0.72, d: 0.62 },
  microwave: { h: 0.8, w: 1.6, d: 1.1 },
  blender: { h: 0.9, w: 1.0, d: 0.9 },
  tv: { h: 0.6, w: 1.7, d: 0.8 },
  speaker: { h: 0.4, w: 1.0, d: 0.9 },
  ac: { h: 1.5, w: 2.0, d: 0.7 },
}
