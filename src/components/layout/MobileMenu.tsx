import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Button from '@/components/ui/Button'
import SocialLinks from '@/components/ui/SocialLinks'
import Divider from '@/components/ui/Divider'
import { BOOK_CTA, NAV_LINKS, SITE } from '@/config/site'
import { cn } from '@/lib/cn'

/** Full-screen mobile navigation. Locks page scroll, closes on Escape. */
export default function MobileMenu({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion()
  const menuRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab') return
      const items = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      ref={menuRef}
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="grain fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-blush bg-blush-wash pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]"
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between bg-logobg px-5 py-2 sm:px-8">
        <Logo />
        <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="rounded-full p-2">
          <X size={28} />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-1 py-6">
        {NAV_LINKS.map((l, i) => (
          <motion.div
            key={l.to}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <NavLink
              to={l.to}
              end={l.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                cn('block border-b border-rosegold/20 py-3.5 font-display text-4xl', isActive ? 'text-rosegold-deep' : 'text-brown')
              }
            >
              {l.label}
            </NavLink>
          </motion.div>
        ))}
      </nav>
      <div className="container-x pb-8">
        <Button to={BOOK_CTA.to} size="lg" className="w-full" onClick={onClose}>{BOOK_CTA.label}</Button>
        <Divider className="my-6" />
        <div className="flex flex-col items-center gap-4 text-sm text-brown/75">
          <SocialLinks />
          <p>{SITE.location}</p>
        </div>
      </div>
    </motion.div>
  )
}
