import { ReactNode } from 'react'

interface ModalButtonProps {
  onClick: () => void
  className?: string
  /** Etichetta: nome accessibile e testo del tooltip */
  label: string
  /** Scorciatoia da tastiera mostrata nel tooltip */
  shortcut?: string
  /** Posizione del tooltip rispetto al pulsante */
  tooltipSide?: 'top' | 'bottom' | 'left' | 'right'
  children: ReactNode
}

const tooltipPosition = {
  top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
  bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
  left: 'right-full mr-2 top-1/2 -translate-y-1/2',
  right: 'left-full ml-2 top-1/2 -translate-y-1/2',
}

export default function ModalButton({
  onClick,
  className = '',
  label,
  shortcut,
  tooltipSide = 'bottom',
  children,
}: ModalButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={`group z-[10000] grid place-items-center w-11 h-11 rounded-full bg-black/70 text-white hover:bg-black/90 transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${className}`}
      aria-label={label}
    >
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute whitespace-nowrap rounded-md bg-black/90 px-2 py-1 text-sm text-white opacity-0 transition-opacity duration-150 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${tooltipPosition[tooltipSide]}`}
      >
        {label}
        {shortcut && (
          <kbd className="ml-2 rounded border border-white/30 px-1 text-xs font-sans">{shortcut}</kbd>
        )}
      </span>
    </button>
  )
}
