export interface Photo {
  id: string
  src: string // full-size optimised copy
  thumb: string // grid thumbnail
  alt: string
  width: number
  height: number
}

export type GalleryLayout =
  | 'bridal'
  | 'engagement'
  | 'party'
  | 'editorial'
  | 'hairstyling'
  | 'mehndi'

export interface Category {
  slug: string
  title: string
  intro: string
  layout: GalleryLayout
  photos: Photo[]
  video?: Reel
}

export interface Reel {
  id: string
  src: string
  poster: string
  width: number
  height: number
  duration: number // seconds
}
