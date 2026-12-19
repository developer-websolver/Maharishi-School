import { useEffect, useRef, useState } from 'react'

interface MapEmbedProps {
  src: string
  title: string
}

/**
 * Google Maps iframe that is redrawn when its width changes noticeably (phone
 * rotated, window resized), so the map never stays drawn at an old size.
 */
export default function MapEmbed({ src, title }: MapEmbedProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [drawing, setDrawing] = useState(0)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    let drawnWidth = wrapper.clientWidth
    let timer: number | undefined
    const observer = new ResizeObserver(() => {
      // Wait until resizing has stopped before reloading the map.
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (Math.abs(wrapper.clientWidth - drawnWidth) < 40) return
        drawnWidth = wrapper.clientWidth
        setDrawing((current) => current + 1)
      }, 400)
    })
    observer.observe(wrapper)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="overflow-hidden rounded-3xl border border-mist-200">
      <iframe
        key={drawing}
        title={title}
        src={src}
        className="block h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
