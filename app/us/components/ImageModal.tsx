'use client'

import { useEffect, useRef, KeyboardEvent, TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { SelectedImage, GallerySections } from '../types'
import { formatSectionName } from '../utils'
import ModalButton from './ModalButton'
import LoadingImage from '@/components/LoadingImage'

interface ImageModalProps {
  selectedImage: SelectedImage
  gallerySections: GallerySections
  onClose: () => void
  onNavigate: (direction: 'prev' | 'next') => void
  /** Nome leggibile dell'album (default: nome della sezione) */
  albumLabel?: string
}

const SWIPE_THRESHOLD_PX = 50

export default function ImageModal({
  selectedImage,
  gallerySections,
  onClose,
  onNavigate,
  albumLabel,
}: ImageModalProps) {
  const currentSection = gallerySections[selectedImage.sectionName] || []
  const totalImages = currentSection.length
  const label = albumLabel ?? formatSectionName(selectedImage.sectionName)
  const dialogRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  // Blocca lo scroll della pagina, sposta il focus nel dialog e
  // lo restituisce all'elemento che l'ha aperto alla chiusura
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [])

  // Focus trap: Tab e Shift+Tab restano dentro il dialog
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !dialogRef.current) return
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button')
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  // Swipe orizzontale su mobile
  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return
    onNavigate(delta < 0 ? 'next' : 'prev')
  }

  // Portal su <body>: il dialog sta sopra al menu sticky e a tutta la pagina
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${label}: foto ${selectedImage.index + 1} di ${totalImages}`}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ModalButton
        onClick={onClose}
        className="absolute top-4 right-4"
        label="Chiudi"
        shortcut="Esc"
        tooltipSide="left"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </ModalButton>

      {totalImages > 1 && (
        <>
          <ModalButton
            onClick={() => onNavigate('prev')}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2"
            label="Foto precedente"
            shortcut="←"
            tooltipSide="right"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </ModalButton>

          <ModalButton
            onClick={() => onNavigate('next')}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2"
            label="Foto successiva"
            shortcut="→"
            tooltipSide="left"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </ModalButton>
        </>
      )}

      <div
        className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <LoadingImage
          key={selectedImage.src}
          src={selectedImage.src}
          alt={`${label} - foto ${selectedImage.index + 1}`}
          width={1600}
          height={1067}
          sizes="100vw"
          className="max-w-full max-h-[calc(100vh-6rem)] w-auto h-auto object-contain rounded-lg"
          priority
        />
      </div>

      <div
        aria-live="polite"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white bg-black/70 px-3 py-1.5 rounded-lg text-sm z-[10000]"
      >
        {selectedImage.index + 1} / {totalImages}
      </div>
    </div>,
    document.body
  )
}
