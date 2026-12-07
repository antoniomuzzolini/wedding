'use client'

import { useCallback, useEffect, useRef, useState, KeyboardEvent } from 'react'
import LoadingImage from '@/components/LoadingImage'
import ImageModal from '@/app/us/components/ImageModal'
import { useImageNavigation } from '@/app/us/hooks/useImageNavigation'
import { useKeyboardNavigation } from '@/app/us/hooks/useKeyboardNavigation'
import { SelectedImage } from '@/app/us/types'
import { decodeGuestId, isValidGuestId } from '@/lib/utils/guest-id'
import { ALBUMS, AlbumId, THANK_YOU_TEXT } from '../constants'

interface PhotosViewProps {
  images: Record<AlbumId, string[]>
  initialAlbum: AlbumId
  guestCode: string | null
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? ''
  return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`
}

/** Saluto personalizzato per chi arriva dal QR code dell'invito */
function useGuestGreeting(guestCode: string | null) {
  const [names, setNames] = useState<string | null>(null)

  useEffect(() => {
    if (!guestCode) return
    let cancelled = false
    try {
      const guestId = decodeGuestId(guestCode)
      if (!isValidGuestId(guestId)) return
      fetch(`/api/guests/confirm/${guestId}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (cancelled || !data?.familyMembers?.length) return
          const firstNames = data.familyMembers
            .map((m: { name?: string }) => m.name?.trim())
            .filter(Boolean) as string[]
          if (firstNames.length) setNames(joinNames(firstNames))
        })
        .catch(() => {})
    } catch {
      // codice non valido: nessun saluto personalizzato
    }
    return () => {
      cancelled = true
    }
  }, [guestCode])

  return names
}

function ExternalIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 4h6m0 0v6m0-6L10 14M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
    </svg>
  )
}

export default function PhotosView({ images, initialAlbum, guestCode }: PhotosViewProps) {
  const [activeAlbum, setActiveAlbum] = useState<AlbumId>(initialAlbum)
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const guestNames = useGuestGreeting(guestCode)

  const album = ALBUMS.find((a) => a.id === activeAlbum) ?? ALBUMS[0]
  const albumImages = images[album.id] ?? []
  const otherAlbum = ALBUMS.find((a) => a.id !== album.id)

  const selectAlbum = useCallback((id: AlbumId) => {
    setActiveAlbum(id)
    window.history.replaceState(null, '', `/foto?album=${id}`)
  }, [])

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const delta = e.key === 'ArrowRight' ? 1 : -1
    const next = ALBUMS[(index + delta + ALBUMS.length) % ALBUMS.length]
    selectAlbum(next.id)
    tabRefs.current[next.id]?.focus()
  }

  const closeModal = useCallback(() => setSelectedImage(null), [])
  const { navigateImage } = useImageNavigation({
    selectedImage,
    gallerySections: images,
    setSelectedImage,
  })
  useKeyboardNavigation({ selectedImage, onClose: closeModal, onNavigate: navigateImage })

  return (
    <div className="pt-8 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Ringraziamento */}
        <header className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-5xl md:text-6xl leading-[1.1] font-serif text-wedding-sage-dark mb-8">
            Grazie di cuore
          </h1>
          <div className="card-surface p-6 md:p-8">
            {guestCode && (
              <p
                className={`text-xl md:text-2xl font-serif text-wedding-sage-dark mb-3 min-h-[1.75rem] md:min-h-[2rem] transition-opacity duration-300 ease-out ${
                  guestNames ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {guestNames ? `Ciao ${guestNames},` : ' '}
              </p>
            )}
            <p className="max-w-prose mx-auto text-lg md:text-xl text-gray-700 leading-[1.6] text-balance">
              {THANK_YOU_TEXT}
            </p>
            <p className="mt-4 text-lg font-serif text-gray-800">Francesca & Antonio</p>
          </div>
        </header>

        {/* Selettore album */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Album fotografici"
            className="inline-flex rounded-full bg-white/90 p-1 border border-black/[0.08]"
          >
            {ALBUMS.map((a, index) => {
              const isActive = a.id === activeAlbum
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabRefs.current[a.id] = el
                  }}
                  role="tab"
                  id={`tab-${a.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${a.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectAlbum(a.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-4 sm:px-6 py-2.5 min-h-[44px] rounded-full text-sm sm:text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2 ${
                    isActive
                      ? 'bg-wedding-sage-dark text-white'
                      : 'text-gray-700 hover:text-wedding-sage-dark'
                  }`}
                >
                  {a.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Album attivo */}
        <section
          role="tabpanel"
          id={`panel-${album.id}`}
          aria-labelledby={`tab-${album.id}`}
          className="card-surface p-4 md:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div className="text-center sm:text-left">
              <h2 className="text-3xl leading-tight font-serif text-wedding-sage-dark">{album.label}</h2>
              <p className="text-gray-600 mt-1">
                {album.subtitle}
                {albumImages.length > 0 && ` · ${albumImages.length} foto`}
              </p>
            </div>
            {album.googlePhotosUrl && albumImages.length > 0 && (
              <a
                href={album.googlePhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 self-center sm:self-auto text-wedding-sage-dark underline underline-offset-4 hover:opacity-80 min-h-[44px]"
              >
                Apri su Google Foto
                <ExternalIcon />
              </a>
            )}
          </div>

          {album.mapImage && (
            <figure className="mb-6 md:mb-8 flex flex-col items-center">
              <LoadingImage
                src={album.mapImage}
                alt={`Itinerario · ${album.label}`}
                width={900}
                height={1200}
                className="w-full max-w-xs sm:max-w-sm h-auto rounded-lg border border-black/[0.06] shadow-soft"
                sizes="(max-width: 640px) 80vw, 384px"
              />
              <figcaption className="mt-3 text-sm text-gray-600 text-center">
                Il nostro itinerario in Giappone
              </figcaption>
            </figure>
          )}

          {album.id === 'matrimonio' && (
            <div className="mb-6 md:mb-8">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-black/[0.06] shadow-soft bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/BptM1fLEPQw"
                  title="Francesca & Antonio - Il nostro matrimonio"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          )}

          {albumImages.length > 0 ? (
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
              {albumImages.map((src, index) => (
                <li key={src}>
                  <button
                    type="button"
                    onClick={() => setSelectedImage({ src, sectionName: album.id, index })}
                    className="relative block w-full aspect-square rounded-lg overflow-hidden border border-black/[0.06] shadow-soft group focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
                    aria-label={`Apri foto ${index + 1} di ${albumImages.length}`}
                  >
                    <LoadingImage
                      src={src}
                      alt={`${album.label} - foto ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-dashed border-wedding-sage-dark/30 rounded-lg py-12 px-6 text-center">
              <p className="text-lg text-gray-700">
                Stiamo scegliendo le foto più belle: tornate a trovarci presto!
              </p>
              {album.googlePhotosUrl ? (
                <p className="text-gray-600 mt-2">Nel frattempo potete sfogliare l&apos;album completo.</p>
              ) : (
                otherAlbum &&
                images[otherAlbum.id]?.length > 0 && (
                  <button
                    type="button"
                    onClick={() => selectAlbum(otherAlbum.id)}
                    className="mt-6 inline-flex items-center justify-center bg-wedding-sage-dark text-white px-6 py-3 min-h-[44px] rounded-lg hover:bg-opacity-90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
                  >
                    {otherAlbum.ctaLabel}
                  </button>
                )
              )}
            </div>
          )}

          {album.googlePhotosUrl && (
            <div className="mt-8 flex flex-col items-center gap-3 text-center">
              <a
                href={album.googlePhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-wedding-sage-dark text-white px-6 py-3 min-h-[44px] rounded-lg hover:bg-opacity-90 transition-colors text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
              >
                Apri l&apos;album completo
                <ExternalIcon />
              </a>
              <p className="text-sm text-gray-600 max-w-md">
                {album.guestsCanContribute
                  ? 'Su Google Foto potete scaricare le foto in alta qualità e aggiungere quelle che avete scattato voi!'
                  : 'Su Google Foto potete vedere tutte le foto e scaricarle in alta qualità.'}
              </p>
              {album.extraPhotosUrl && (
                <a
                  href={album.extraPhotosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 border border-wedding-sage-dark text-wedding-sage-dark px-6 py-3 min-h-[44px] rounded-lg hover:bg-wedding-sage-dark hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
                >
                  Qualche scatto extra
                  <ExternalIcon />
                </a>
              )}
            </div>
          )}
        </section>
      </div>

      {selectedImage && (
        <ImageModal
          selectedImage={selectedImage}
          gallerySections={images}
          onClose={closeModal}
          onNavigate={navigateImage}
          albumLabel={ALBUMS.find((a) => a.id === selectedImage.sectionName)?.label}
        />
      )}
    </div>
  )
}
