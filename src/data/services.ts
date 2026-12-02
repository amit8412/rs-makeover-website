export interface ServicePageData {
  slug: string
  title: string
  detail: string
  categorySlug?: string
  coverPhotoId?: string
  price?: string
  published?: boolean
}

export const SERVICE_PAGES: ServicePageData[] = [
  { slug: 'bridal-makeup', title: 'Bridal Makeup', detail: 'A considered bridal look for your wedding day, from luminous skin to the finishing details.', categorySlug: 'bridal-makeup', coverPhotoId: 'bridal-makeup-01', price: '₹8,000–₹20,000' },
  { slug: 'maharashtrian-bridal', title: 'Maharashtrian Bridal', detail: 'Traditional Maharashtrian bridal looks.', price: 'Contact for pricing' },
  { slug: 'engagement-makeup', title: 'Engagement Makeup', detail: 'Polished, camera-ready makeup for your engagement and special celebrations.', categorySlug: 'engagement-reception', coverPhotoId: 'engagement-reception-05', price: '₹7,000' },
  { slug: 'engagement-reception', title: 'Engagement & Reception', detail: 'Saree and lehenga looks for engagements and receptions.', categorySlug: 'engagement-reception', coverPhotoId: 'engagement-reception-06' },
  { slug: 'party-makeup', title: 'Party Makeup', detail: 'A beautiful occasion look designed around your outfit, event and personal style.', categorySlug: 'party-soft-glam', coverPhotoId: 'party-soft-glam-02', price: '₹2,000' },
  { slug: 'soft-glam-makeup', title: 'Soft Glam Makeup', detail: 'Fresh, softly defined makeup with a refined finish.', categorySlug: 'party-soft-glam', coverPhotoId: 'party-soft-glam-01', price: '₹3,000' },
  { slug: 'party-soft-glam', title: 'Party & Soft Glam', detail: 'Glam and soft glam makeup for parties and evenings.', categorySlug: 'party-soft-glam', coverPhotoId: 'party-soft-glam-03' },
  { slug: 'model-editorial-makeup', title: 'Model & Editorial Makeup', detail: 'Makeup for model and editorial shoots.', categorySlug: 'model-editorial', coverPhotoId: 'model-editorial-01' },
  { slug: 'hairstyling', title: 'Hairstyling', detail: 'Bridal and occasion hairstyling.', categorySlug: 'hairstyle', coverPhotoId: 'hairstyle-01' },
  { slug: 'mehndi-artistry', title: 'Mehndi Artistry', detail: 'Bridal and occasion mehndi design.', categorySlug: 'mehndi-artistry', coverPhotoId: 'mehndi-artistry-01' },
]

export const PUBLISHED_SERVICE_PAGES = SERVICE_PAGES.filter((service) => service.published !== false)

export const getServicePage = (slug?: string): ServicePageData | undefined =>
  PUBLISHED_SERVICE_PAGES.find((service) => service.slug === slug)