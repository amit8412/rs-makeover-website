import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light'

interface Props {
  children: ReactNode
  to?: string // internal route
  href?: string // external link
  variant?: ButtonVariant
  size?: 'md' | 'lg'
  icon?: ReactNode // optional leading icon
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

const base =
  'btn-sheen inline-flex items-center justify-center gap-2.5 rounded-full text-center font-medium uppercase transition-all duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-50'
const sizes = { md: 'px-7 py-3 text-[12px] tracking-[0.14em]', lg: 'px-10 py-4 text-[13px] tracking-[0.16em]' }
const variants: Record<ButtonVariant, string> = {
  solid: 'bg-btn-gold text-white shadow-[0_10px_26px_-12px_rgba(143,84,48,0.75)] hover:-translate-y-0.5 hover:shadow-gold',
  outline: 'border border-rosegold-deep text-brown hover:border-brown hover:bg-brown hover:text-cream',
  ghost: 'px-2 text-brown underline-offset-[10px] hover:text-rosegold-deep hover:underline',
  light: 'border border-cream/60 text-cream hover:border-cream hover:bg-cream hover:text-brown',
}

export default function Button({ children, to, href, variant = 'solid', size = 'md', icon, className, type = 'button', disabled, onClick }: Props) {
  const cls = cn(base, sizes[size], variants[variant], className)
  const content = <>{icon}<span>{children}</span></>
  if (to) return <Link to={to} className={cls}>{content}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{content}</a>
  return <button type={type} disabled={disabled} onClick={onClick} className={cls}>{content}</button>
}
