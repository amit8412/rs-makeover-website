import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Button from '@/components/ui/Button'
import SocialLinks from '@/components/ui/SocialLinks'
import MobileMenu from '@/components/layout/MobileMenu'
import { BOOK_CTA, NAV_LINKS } from '@/config/site'
import { cn } from '@/lib/cn'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative py-2 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300',
    'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-rosegold-deep after:transition-transform after:duration-500',
    'hover:text-rosegold-deep hover:after:scale-x-100',
    isActive ? 'text-rosegold-deep after:scale-x-100' : 'text-brown after:scale-x-0',
  )

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ease-luxe',
        scrolled ? 'bg-logobg/95 shadow-[0_1px_0_rgba(184,115,69,0.3)] backdrop-blur' : 'bg-logobg',
      )}
    >
      <div className="container-x flex items-center justify-between gap-6 py-2">
        <Logo className={cn('transition-all duration-500 ease-luxe', scrolled ? 'h-12 sm:h-12' : 'h-14 sm:h-16')} />
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <SocialLinks className="hidden xl:flex" />
          <Button to={BOOK_CTA.to} className="hidden lg:inline-flex">{BOOK_CTA.label}</Button>
          <button className="rounded-full p-2 lg:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </div>
      <AnimatePresence>{open && <MobileMenu onClose={close} />}</AnimatePresence>
    </header>
  )
}
