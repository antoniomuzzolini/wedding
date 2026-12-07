import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Foto',
  description: 'Le foto del matrimonio di Francesca e Antonio e del loro viaggio di nozze.',
  openGraph: {
    title: 'Foto - The Puzzles Wedding',
    description: 'Le foto del matrimonio e del viaggio di nozze di Francesca e Antonio',
    type: 'website',
  },
}

export default function FotoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
