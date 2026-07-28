# AI-Powered 3D Showroom

A React Three Fiber shopping app built from the 15-screen design board: an AI
assistant ("Ava") guides you through a 3D showroom, into product detail views
with live 3D models, and on through basket, checkout and fulfilment.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle
npm run lint
```

## Two ways to view it

The header switches between:

- **Storyboard** — all fifteen screens laid out at once, matching the source
  design board. Every card is the real, interactive component, not an image.
  Click a card title to open that screen in the app.
- **App** — one screen at a time. Arrow keys (or the header controls) walk the
  flow; the dropdown jumps anywhere; **Restart** resets the session.

## What is actually 3D

WebGL is used where it earns its place, with flat vector art everywhere else so
a screen full of thumbnails stays cheap to render.

| Where | Scene |
| --- | --- |
| `01` Splash | `three/SplashHero.tsx` — product line-up drifting on a podium |
| `04` Navigation | `three/Showroom.tsx` — the walkable showroom (see below) |
| `05` / `06` Product | `three/ProductCanvas.tsx` — the product, gently swaying |
| "View in 3D" | The same canvas with `OrbitControls` — drag to rotate, scroll to zoom |

### Walking the showroom

The aisle holds four bays laid out down its length — Refrigerators,
Smartphones, Kitchen Appliances and More. Telling Ava what you are shopping
for routes you to the matching bay (`detectSection` in `data/dialogue.ts`,
phones first so "a refrigerator **and a new smartphone**" lands where the
shopper's attention ended up). The camera then walks there, the floor path
lights only between you and your destination, and Ava switches from "heading
there" to "here we are" the moment you arrive.

Each bay arranges its products in a shallow arc on individual plinths, so
nothing hides behind anything else and every unit is directly clickable.
Hovering lifts a product, lights its base ring and shows its name and price;
clicking opens the product view. The section rail at the bottom re-routes the
walk at any time.

Bay geometry comes from one function — `bayLayout` — which the fixtures, the
guide path and the camera standoff all read, so a bay can never be laid out
one way and framed another. Product sizes and plinth heights live in
`three/framing.ts`.

Products are **procedural** (`three/models.tsx`): built from boxes, cylinders
and rounded boxes, so there are no assets to download or license. To swap in
real GLB files later, replace the body of `ProductModel` — nothing else needs
to change, since every screen goes through it.

Lighting is self-contained too: `three/Studio.tsx` bakes an environment map
from `Lightformer` geometry rather than fetching an HDRI, so the app works
fully offline.

## Layout approach

Screens are authored once in real pixels and scaled to fit their container by
`components/Scaled.tsx`. That is why a screen looks identical as a 356px
storyboard card and as the full-size app view. Because the canvases live inside
a CSS `transform: scale()`, they pass `resize={{ offsetSize: true }}` so the
drawing buffer matches the layout box rather than the scaled bounding rect.

## The assistant

`data/dialogue.ts` holds the scripted transcripts from the design plus a
keyword rule engine for anything you type. It is deterministic and runs
offline. Swapping in a real model means replacing `replyTo` — the store, the
chat components and the screens do not care where the reply comes from.

A rule can carry an **offer**: a product Ava has just proposed showing in 3D.
The store holds that offer open until your next message, so a bare "yes" is
actionable — it walks you to that product's bay and lights the product itself
(`showInShowroom`). "No" clears the offer instead. This is why answering *yes*
to "Shall I show it in 3D?" lands you in the showroom in front of the exact
unit rather than back at a generic list.

## Order tracking

**Track Order** on the fulfilment screen opens a live tracking view: a delivery
map, the courier's details and a progress timeline.

`components/DeliveryMap.tsx` is a plain SVG — no tile server, no API key,
nothing fetched. Streets are a grid and the city blocks are generated from the
gaps between them, so the two cannot drift out of alignment. The courier's
position is read off the route path itself with `getPointAtLength`, which keeps
the van exactly on the road however the route is redrawn, and the completed
leg is drawn by dashing the same path to `length × progress`. Change
`TRACKING.progress` in `data/products.ts` and the van, the orange leg and the
dotted remainder all move together.

Tracking is reachable in **App** mode (via Track Order, or the screen
dropdown). It is deliberately not a 16th storyboard card — the board stays a
faithful 15-screen copy of the source design.

## Layout of the source

```
src/
  App.tsx            mode toggle, flow controls, keyboard nav
  Storyboard.tsx     the 15-card design board
  store.ts           zustand: screen, basket, variants, chat, totals
  data/              catalogue, customer/order fixtures, dialogue
  screens/           one file per screen + registry.tsx
  components/        chat, sidebar, icons, Ava, glyphs, scaling, 3D modal
  three/             canvases, procedural models, studio lighting
```

Money is derived in one place (`useTotals`), so the basket, checkout summary
and receipt can never disagree.
