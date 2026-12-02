import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { CATEGORIES } from '@/data/portfolio'

const looks = CATEGORIES
  .filter((category) => category.photos.length > 0)
  .slice(0, 3)
  .map((category) => ({
    src: (category.photos[1] ?? category.photos[0]).src,
    title: category.title,
    category: category.slug,
  }))

export default function BridalEdit() {
  const reduce = useReducedMotion()
  return (
    <Section id="home-edit" tone="cream" size="lg">
      <SectionHeading
        eyebrow="Portfolio"
        title="Looks from the portfolio"
        subtitle="A selection of bridal and occasion makeup."
        flourish
      />
      <div className="mx-auto mt-10 grid max-w-5xl gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:gap-10">
        {looks.map((look, i) => (
          <motion.article
            key={look.category}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, delay: reduce ? 0 : i * 0.08 }}
            className={`group mx-auto w-full max-w-[19rem] ${i === 1 ? 'sm:translate-y-8' : ''}`}
          >
            <Link to={`/portfolio/${look.category}`} className="block">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[50%] rounded-b-md border border-rosegold/45 bg-white p-1.5 shadow-soft">
                <img
                  src={look.src}
                  alt={`${look.title} from the RS MAKEOVER portfolio`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-t-[50%] rounded-b-sm object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
              </div>
              <span className="mt-4 block text-center font-display text-base text-brown sm:text-lg">{look.title}</span>
            </Link>
          </motion.article>
        ))}
      </div>
      <div className="mt-10 flex justify-center sm:mt-14">
        <Link to="/portfolio" className="inline-flex items-center gap-3 rounded-full border border-rosegold/70 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-brown transition-colors hover:bg-rosegold hover:text-white">
          View full portfolio <ArrowUpRight size={15} />
        </Link>
      </div>
    </Section>
  )
}
