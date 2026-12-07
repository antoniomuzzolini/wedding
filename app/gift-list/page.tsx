'use client'

import { useState } from 'react'
import LoadingImage from '@/components/LoadingImage'

interface CopyRowProps {
  label: string
  value: string
  /** Testo copiato negli appunti (default: value) */
  copyValue?: string
  valueClassName?: string
}

function CopyRow({ label, value, copyValue, valueClassName = '' }: CopyRowProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue ?? value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-sm text-gray-600">{label}</span>
      <span className={`font-serif text-wedding-sage-dark break-words mt-1 ${valueClassName}`}>{value}</span>
      <button
        type="button"
        onClick={handleCopy}
        className="mt-2 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-wedding-sage-dark/30 text-wedding-sage-dark hover:bg-wedding-sage-dark/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {copied ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          )}
        </svg>
        {/* Larghezza riservata: il pulsante non cambia dimensione dopo la copia */}
        <span className="inline-grid">
          <span className={`col-start-1 row-start-1 ${copied ? 'invisible' : ''}`}>Copia {label === "IBAN" ? label : label.toLowerCase()}</span>
          <span className={`col-start-1 row-start-1 ${copied ? '' : 'invisible'}`} aria-hidden={!copied}>
            Copiato!
          </span>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copiato negli appunti` : ''}
      </span>
    </div>
  )
}

export default function GiftList() {
  const iban = 'IT26 H050 3401 7530 0000 0176 451'
  const accountHolder = 'Muzzolini Antonio, Poles Francesca'

  return (
    <div className="pt-8 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl leading-[1.1] font-serif text-wedding-sage-dark text-center mb-12">
          Lista Nozze
        </h1>

        {/* Foto della coppia */}
        <div className="relative w-full max-w-2xl mx-auto mb-8 aspect-[4/2.7] rounded-lg overflow-hidden border border-black/[0.06] shadow-soft">
          <LoadingImage
            src="/images/gift-list.jpg"
            alt="Francesca Poles e Antonio Muzzolini - Lista Nozze"
            fill
            sizes="(max-width: 672px) 100vw, 672px"
            className="object-cover"
            priority
          />
        </div>

        <div className="card-surface p-6 md:p-8 mb-12">
          <p className="max-w-prose mx-auto text-lg md:text-xl text-gray-700 leading-[1.6] text-center">
            Non ne abbiamo una! Il regalo più grande è la vostra presenza, ma se volete contribuire al nostro viaggio di nozze in Giappone ci farebbe sicuramente piacere!
          </p>

          <div className="mt-8 flex flex-col items-center gap-8">
            <CopyRow label="Intestatario" value={accountHolder} valueClassName="text-lg md:text-xl" />
            <CopyRow
              label="IBAN"
              value={iban}
              copyValue={iban.replace(/\s/g, '')}
              valueClassName="text-xl md:text-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
