import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Renders children at a fixed logical height and scales them to fill the
 * container. Screens can therefore be authored once in real pixels and appear
 * identically whether they are a full-size app view or a storyboard thumbnail.
 *
 * The logical *width* is derived from the container's aspect ratio, so each
 * card keeps its own proportions without any per-screen layout branching.
 */
export function Scaled({
  logicalHeight = 760,
  maxScale = Infinity,
  children,
}: {
  logicalHeight?: number
  maxScale?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setBox({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = box.h ? Math.min(box.h / logicalHeight, maxScale) : 0
  const width = scale ? box.w / scale : 0
  const height = scale ? box.h / scale : logicalHeight

  return (
    <div ref={ref} className="h-full w-full overflow-hidden">
      {scale > 0 && (
        <div
          style={{
            width,
            height,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      )}
    </div>
  )
}
