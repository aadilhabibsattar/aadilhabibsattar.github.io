import { ExternalLink, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export interface LightboxImage {
  src: string
  alt: string
  title: string
  caption: string
  surface: 'schematic' | 'cad'
}

interface ImageLightboxProps {
  image: LightboxImage | null
  onClose: () => void
}

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const ZOOM_STEP = 0.5

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  if (!image) return null
  return <ImageLightboxContent key={image.src} image={image} onClose={onClose} />
}

function ImageLightboxContent({
  image,
  onClose,
}: {
  image: LightboxImage
  onClose: () => void
}) {
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, originX: 0, originY: 0 })
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault()
        setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)))
      } else if (e.key === '-') {
        e.preventDefault()
        setZoom((z) => {
          const next = Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2))
          if (next === 1) setOffset({ x: 0, y: 0 })
          return next
        })
      } else if (e.key === '0') {
        e.preventDefault()
        setZoom(1)
        setOffset({ x: 0, y: 0 })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const applyZoom = (nextZoom: number) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +nextZoom.toFixed(2)))
    setZoom(clamped)
    if (clamped === 1) {
      setOffset({ x: 0, y: 0 })
    }
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.25 : -0.25
    applyZoom(zoom + delta)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: offset.x,
      originY: offset.y,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    setOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    })
  }

  const handlePointerUp = () => {
    setDragging(false)
  }

  const handleDoubleClick = () => {
    if (zoom > 1) {
      applyZoom(1)
    } else {
      applyZoom(2)
    }
  }

  const canvasBg = image.surface === 'schematic' ? 'bg-[#F6F5F0]' : 'bg-white'

  return (
    <div
      id="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${image.title} — full-resolution inspector`}
      className="fixed inset-0 z-50 flex flex-col bg-[#080A0D]/94 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#0B0D10]/96 px-4 py-3 text-white sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#F9FAFB]">{image.title}</p>
          <p className="hidden font-mono text-[11px] text-[#9CA3AF] sm:block">
            Scroll or use controls to zoom · Drag to pan when zoomed · Press Esc to close
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            id="lightbox-zoom-out"
            type="button"
            onClick={() => applyZoom(zoom - ZOOM_STEP)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#1F2937] bg-[#12161C] text-[#F3F4F6] transition-colors hover:border-[#374151] hover:bg-[#181E27] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <span
            id="lightbox-zoom-level"
            className="min-w-[3.5rem] text-center font-mono text-xs font-medium text-[#E5E7EB]"
          >
            {Math.round(zoom * 100)}%
          </span>

          <button
            id="lightbox-zoom-in"
            type="button"
            onClick={() => applyZoom(zoom + ZOOM_STEP)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#1F2937] bg-[#12161C] text-[#F3F4F6] transition-colors hover:border-[#374151] hover:bg-[#181E27] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            id="lightbox-zoom-reset"
            type="button"
            onClick={() => applyZoom(1)}
            aria-label="Reset zoom"
            title="Reset zoom (0)"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded border border-[#1F2937] bg-[#12161C] px-2.5 font-mono text-xs text-[#F3F4F6] transition-colors hover:border-[#374151] hover:bg-[#181E27]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Fit</span>
          </button>

          <a
            id="lightbox-open-raw"
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            title="Open original PNG in new tab"
            className="inline-flex h-8 items-center gap-1.5 rounded border border-[#1F2937] bg-[#12161C] px-2.5 font-mono text-xs text-[#F3F4F6] transition-colors hover:border-[#374151] hover:bg-[#181E27]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Raw PNG</span>
          </a>

          <button
            ref={closeButtonRef}
            id="lightbox-close"
            type="button"
            onClick={onClose}
            aria-label="Close image inspector"
            className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#374151] bg-[#171C24] text-[#F9FAFB] transition-colors hover:bg-[#232B37]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div
        className={`relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8 ${
          zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        onClick={(e) => {
          if (e.target === e.currentTarget && zoom === 1) onClose()
        }}
      >
        <div
          className={`rounded-lg border border-white/15 p-3 shadow-2xl sm:p-5 ${canvasBg}`}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: dragging ? 'none' : 'transform 140ms ease-out',
          }}
        >
          <img
            src={image.src}
            alt={image.alt}
            draggable={false}
            className="max-h-[74vh] max-w-[88vw] select-none object-contain"
          />
        </div>
      </div>

      {/* Bottom caption bar */}
      <div className="border-t border-[#1F2937] bg-[#0B0D10]/96 px-4 py-2.5 text-center sm:px-6">
        <p className="mx-auto max-w-3xl text-xs text-[#D1D5DB]">{image.caption}</p>
      </div>
    </div>
  )
}
