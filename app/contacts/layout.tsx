import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contatti',
  description: 'Contatti di Francesca Poles e Antonio Muzzolini.',
  keywords: ['contatti', 'Francesca Poles', 'Antonio Muzzolini'],
  openGraph: {
    title: 'Contatti - The Puzzles Wedding',
    description: 'Contatti di Francesca e Antonio',
    type: 'website',
  },
}

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
