import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'
import { cn } from '@/lib/cn'

/**
 * Shows the original logo exactly as supplied: no mask, fade, crop, recolour or stretch.
 * logo.webp is a lossless copy (every pixel identical, checked) that downloads faster; logo.png is the untouched original.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label={`${SITE.name} home`} className="inline-block">
      <picture>
        <source srcSet="/brand/logo.webp" type="image/webp" />
        <img src={SITE.assets.logo} width={1455} height={1081} alt={`${SITE.name} logo`} className={cn('h-14 w-auto sm:h-16', className)} />
      </picture>
    </Link>
  )
}
