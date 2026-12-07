'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'

const linkFocus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2'

export default function Navigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Close mobile menu with Escape and give focus back to the menu button
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  // Check admin authentication on mount and when pathname changes
  useEffect(() => {
    const checkAdminAuth = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('adminAuthenticated')
        const storedKey = localStorage.getItem('adminKey')
        setIsAdmin(stored === 'true' && !!storedKey)
      }
    }

    checkAdminAuth()

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'adminAuthenticated' || e.key === 'adminKey') {
        checkAdminAuth()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('adminAuthChanged', checkAdminAuth)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('adminAuthChanged', checkAdminAuth)
    }
  }, [pathname])

  let navItems = [
    { href: '/', label: 'ci siamo sposati!' },
    { href: '/foto', label: 'Foto' },
    { href: '/us', label: 'Noi' },
    { href: '/contacts', label: 'Contatti' },
  ]

  // Add admin links if authenticated
  if (isAdmin) {
    navItems = [
      ...navItems,
      { href: '/admin', label: 'Admin' },
      { href: '/admin/tables', label: 'Tavoli' },
      { href: '/admin/notifications', label: 'Invio Notifiche' },
    ]
  }

  return (
    <>
      {/* Desktop: riga con i nomi, scorre via con la pagina (non è sticky) */}
      <header className="hidden md:block relative z-50 bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-12">
            <p className="text-2xl font-serif text-wedding-sage-dark">Francesca & Antonio</p>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigazione principale"
        className="bg-white/95 border-b border-black/[0.06] sticky top-0 z-50"
      >
        {/* Mobile topbar - always visible with title + hamburger */}
        <div className="md:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className={`inline-flex items-center min-h-[44px] text-xl font-serif text-wedding-sage-dark rounded ${linkFocus}`}>
                Francesca & Antonio
              </Link>
              <button
                ref={menuButtonRef}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`-mr-2.5 p-2.5 rounded-lg text-gray-700 hover:text-wedding-sage-dark transition-colors ${linkFocus}`}
                aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop: Navigation menu - always visible */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16">
            <ul className="flex space-x-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex items-center min-h-[44px] px-3 text-sm font-medium transition-colors uppercase border-b-2 ${linkFocus} ${
                        isActive
                          ? 'text-wedding-sage-dark border-wedding-sage-dark'
                          : 'text-gray-700 border-transparent hover:text-wedding-sage-dark'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden bg-white border-t border-black/[0.06] shadow-soft">
            <ul className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-3 text-base font-medium transition-colors uppercase rounded-lg ${linkFocus} ${
                        isActive
                          ? 'text-wedding-sage-dark bg-wedding-sage-dark/10'
                          : 'text-gray-700 hover:text-wedding-sage-dark hover:bg-gray-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </nav>
    </>
  )
}
