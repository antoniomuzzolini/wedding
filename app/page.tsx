import { Metadata } from 'next'
import Link from 'next/link'
import LoadingImage from '@/components/LoadingImage'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Francesca Poles e Antonio Muzzolini si sono sposati il 13 Settembre 2026 a Villa Caiselli, Pavia di Udine. Grazie per aver festeggiato con noi!',
  openGraph: {
    title: 'The Puzzles Wedding - Matrimonio Francesca e Antonio',
    description: 'Grazie per aver festeggiato con noi il 13 Settembre 2026: guarda le foto!',
    images: ['/images/welcome.jpg'],
  },
}

export default function Welcome() {
  return (
    <div className="flex flex-col items-center justify-center px-4 pt-8 pb-16">
      {/* Header Image */}
      <div className="w-full max-w-6xl mb-8 relative aspect-video md:aspect-[21/9] rounded-lg overflow-hidden border border-black/[0.06] shadow-soft">
        <LoadingImage
          src="/images/welcome.jpg"
          alt="Francesca Poles e Antonio Muzzolini - Matrimonio 13 Settembre 2026 Villa Caiselli"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover object-[center_70%]"
          priority
        />
      </div>

      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl leading-[1.1] font-serif text-wedding-sage-dark mb-6">
          Ci siamo sposati!
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mt-4">
          Grazie per aver festeggiato con noi
        </p>
        <div className="mt-10 space-y-2">
          <p className="text-xl text-gray-700">
            <span className="font-semibold">Domenica 13 Settembre 2026</span>
          </p>
          <p className="text-lg text-gray-600">Villa Caiselli, Pavia di Udine</p>
        </div>
        <div className="mt-10">
          <Link
            href="/foto"
            className="inline-flex items-center justify-center bg-wedding-sage-dark text-white px-8 py-3 min-h-[44px] rounded-lg hover:bg-opacity-90 transition-colors text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
          >
            Guarda le foto
          </Link>
        </div>
      </div>
    </div>
  )
}
