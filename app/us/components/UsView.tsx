'use client'

import { useCallback, useState } from 'react'
import { GallerySections, SelectedImage } from '../types'
import { useImageNavigation } from '../hooks/useImageNavigation'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation'
import ProfileCard from './ProfileCard'
import GallerySection from './GallerySection'
import ImageModal from './ImageModal'
import { PROFILE_DATA, STORY_TEXT } from '../constants'

export default function UsView({ gallerySections }: { gallerySections: GallerySections }) {
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(null)

  const { navigateImage } = useImageNavigation({
    selectedImage,
    gallerySections,
    setSelectedImage,
  })

  const closeModal = useCallback(() => setSelectedImage(null), [])

  useKeyboardNavigation({
    selectedImage,
    onClose: closeModal,
    onNavigate: navigateImage,
  })

  const sections = Object.entries(gallerySections)

  return (
    <div className="pt-8 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl leading-[1.1] font-serif text-wedding-sage-dark text-center mb-8 md:mb-12">
          La Nostra Storia
        </h1>

        <div className="grid grid-cols-2 gap-4 md:gap-12 mb-8 md:mb-16">
          {PROFILE_DATA.map((profile) => (
            <ProfileCard
              key={profile.name}
              imageSrc={profile.imageSrc}
              imageAlt={profile.imageAlt}
              name={profile.name}
            />
          ))}
        </div>

        <div className="card-surface p-6 md:p-8">
          <h2 className="text-3xl leading-tight font-serif text-wedding-sage-dark mb-6 text-center">
            Come Ci Siamo Incontrati
          </h2>
          <p className="max-w-prose mx-auto text-gray-700 leading-[1.6] text-lg text-center whitespace-pre-line">
            {STORY_TEXT}
          </p>
        </div>

        {sections.length > 0 && (
          <div className="mt-16">
            <h2 className="text-4xl leading-tight font-serif text-wedding-sage-dark mb-12 text-center">
              I Nostri Ricordi
            </h2>
            <div className="space-y-16">
              {sections.map(([sectionName, images]) => (
                <GallerySection
                  key={sectionName}
                  sectionName={sectionName}
                  images={images}
                  onImageClick={(src, name, index) => setSelectedImage({ src, sectionName: name, index })}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-2xl font-serif text-gray-800">Grazie per aver festeggiato con noi!</p>
        </div>
      </div>

      {selectedImage && (
        <ImageModal
          selectedImage={selectedImage}
          gallerySections={gallerySections}
          onClose={closeModal}
          onNavigate={navigateImage}
        />
      )}
    </div>
  )
}
