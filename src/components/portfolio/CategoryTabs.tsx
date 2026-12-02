import { Link } from 'react-router-dom'
import { CATEGORIES } from '@/data/portfolio'
import { cn } from '@/lib/cn'

const chip = 'min-h-11 shrink-0 rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300'

export default function CategoryTabs({ active }: { active?: string }) {
  return (
    <nav aria-label="Portfolio categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      <Link to="/portfolio" className={cn(chip, !active ? 'border-brown bg-brown text-cream' : 'border-rosegold/50 hover:border-brown')}>All categories</Link>
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          to={`/portfolio/${c.slug}`}
          aria-current={active === c.slug ? 'page' : undefined}
          className={cn(chip, active === c.slug ? 'border-brown bg-brown text-cream' : 'border-rosegold/50 hover:border-brown', c.photos.length === 0 && active !== c.slug && 'text-brown/60')}
        >
          {c.title}
          {c.photos.length > 0 && <span className="ml-2 opacity-70">{c.photos.length}</span>}
        </Link>
      ))}
    </nav>
  )
}
