import Star from '@/components/ui/Star'
import { cn } from '@/lib/cn'

type Variant = 'arch' | 'oval' | 'rect'

const shape: Record<Variant, string> = {
  arch: 'rounded-t-[999px] rounded-b-[1.25rem]',
  oval: 'rounded-[50%]', // matches the oval ring of the RS logo
  rect: 'rounded-[1.25rem]',
}

interface Props { src?: string; alt: string; variant?: Variant; className?: string; priority?: boolean }

/** Portfolio image frame with a thin offset outline. Shows a soft placeholder when src is missing. */
export default function ImageFrame({ src, alt, variant = 'arch', className, priority }: Props) {
  return (
    <figure className={cn('relative m-0 p-2.5', className)}>
      <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0 border border-rosegold/50', shape[variant])} />
      <div className={cn('group relative aspect-[4/5] overflow-hidden bg-blush bg-blush-wash', shape[variant])}>
        {src ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-105"
          />
        ) : (
          <div role="img" aria-label={alt} className="flex h-full items-center justify-center">
            <Star className="h-8 w-8 text-rosegold/60" />
          </div>
        )}
      </div>
    </figure>
  )
}
