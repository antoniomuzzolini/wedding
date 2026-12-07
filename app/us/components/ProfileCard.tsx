import LoadingImage from '@/components/LoadingImage'

interface ProfileCardProps {
  imageSrc: string
  imageAlt: string
  name: string
}

export default function ProfileCard({ imageSrc, imageAlt, name }: ProfileCardProps) {
  return (
    <div className="card-surface p-4 md:p-8">
      <div className="relative w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto mb-4 md:mb-6 rounded-full overflow-hidden border border-black/[0.06]">
        <LoadingImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 112px, 192px"
          className="object-cover"
        />
      </div>
      <h2 className="text-xl md:text-3xl leading-tight font-serif text-wedding-sage-dark text-center">{name}</h2>
    </div>
  )
}
