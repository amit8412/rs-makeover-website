import { Link } from 'react-router-dom'
import Star from '@/components/ui/Star'
import type { Category } from '@/types'

export default function CategoryCard({ category }: { category: Category }) {
  const cover = category.photos[0]
  const count = category.photos.length
  return (
    <Link to={`/portfolio/${category.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-blush bg-blush-wash">
        {cover ? (
          <img src={cover.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_22%] transition-transform duration-[1400ms] ease-luxe group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center"><Star className="h-8 w-8 text-rosegold/60" /></div>
        )}
        {cover && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brown/80 via-transparent to-transparent" />}
        <div className={`absolute inset-x-0 bottom-0 p-5 ${cover ? 'text-cream' : 'text-brown'}`}>
          <h2 className={`font-display text-2xl font-semibold ${cover ? '!text-cream' : ''}`}>{category.title}</h2>
          <p className="mt-1 text-xs tracking-wide opacity-80">{count ? `${count} photos` : 'Original photos needed'}</p>
        </div>
      </div>
    </Link>
  )
}
