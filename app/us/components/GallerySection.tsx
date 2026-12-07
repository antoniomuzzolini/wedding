import { formatSectionName } from '../utils'
import LoadingImage from '@/components/LoadingImage'

interface GallerySectionProps {
  sectionName: string
  images: string[]
  onImageClick: (src: string, sectionName: string, index: number) => void
}

export default function GallerySection({ sectionName, images, onImageClick }: GallerySectionProps) {
  const title = formatSectionName(sectionName)
  return (
    <section className="mb-12" aria-label={title}>
      <h3 className="text-3xl font-serif text-wedding-sage-dark mb-6 text-center">{title}</h3>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
        {images.map((src, index) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => onImageClick(src, sectionName, index)}
              aria-label={`Apri foto ${index + 1} di ${images.length} - ${title}`}
              className="relative block w-full aspect-square rounded-lg overflow-hidden border border-black/[0.06] shadow-soft group focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
            >
              <LoadingImage
                src={src}
                alt={`${title} - foto ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
