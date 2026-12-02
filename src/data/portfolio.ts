import type { Category, Photo, Reel } from '@/types'

interface SourcePhoto {
  filename: string
  width: number
  height: number
}

const photos = (folder: string, title: string, sourcePhotos: SourcePhoto[]): Photo[] =>
  sourcePhotos.map(({ filename, width, height }, index) => {
    const src = `/gallery/${folder}/${encodeURI(filename)}`
    return {
      id: `${folder}-${String(index + 1).padStart(2, '0')}`,
      src,
      thumb: src,
      alt: `${title}, photo ${index + 1} of ${sourcePhotos.length}`,
      width,
      height,
    }
  })

export const CATEGORIES: Category[] = [
  {
    slug: 'bridal-makeup',
    title: 'Bridal Makeup',
    intro: 'Bridal makeup photos from the current portfolio.',
    layout: 'bridal',
    photos: photos('bridal-makeup', 'Bridal Makeup', [
      { filename: '88fb5e13467c4d4f4ef0cd00c64e79ad.jpg', width: 736, height: 1308 },
      { filename: 'ccb57718fd4f38f12b2555447b7b6509.jpg', width: 736, height: 1308 },
      { filename: 'Desi Red Bride.jpg', width: 735, height: 919 },
      { filename: 'download (1).jpg', width: 736, height: 1104 },
      { filename: 'download.jpg', width: 736, height: 920 },
      { filename: 'ef79b2a866440f212352c2c03553d3b8.jpg', width: 736, height: 920 },
      { filename: 'Tae girl.jpg', width: 736, height: 1307 },
    ]),
  },
  {
    slug: 'engagement-reception',
    title: 'Engagement Reception',
    intro: 'Engagement and reception photos from the current portfolio.',
    layout: 'engagement',
    photos: photos('engagement-reception', 'Engagement Reception', [
      { filename: '659495939227735077.jpg', width: 720, height: 839 },
      { filename: '799318633904684778.jpg', width: 736, height: 1292 },
      { filename: 'Maharashtrian look 🪷🌙.jpg', width: 675, height: 1200 },
      { filename: 'Marathi look.jpg', width: 736, height: 1103 },
      { filename: 'Romantic Indian Engagement Photoshoot in Green Saree _ Candid Couple Portraits.jpg', width: 736, height: 1104 },
    ]),
  },
  {
    slug: 'hairstyle',
    title: 'Hairstyle',
    intro: 'Hairstyle photos from the current portfolio.',
    layout: 'hairstyling',
    photos: photos('hairstyle', 'Hairstyle', [
      { filename: 'bridesmaids.jpg', width: 736, height: 1308 },
      { filename: '20 Desi Bridal Hairstyles for Timeless Wedding___.jpg', width: 236, height: 419 },
      { filename: '20 Walima Bridal Hairstyle Ideas for Graceful___.jpg', width: 236, height: 419 },
      { filename: 'Stunning looks by the best bridal makeup artist in indore for every ceremony.jpg', width: 735, height: 1245 },
    ]),
  },
  {
    slug: 'mehndi-artistry',
    title: 'Mehndi Artistry',
    intro: 'Mehndi photos from the current portfolio.',
    layout: 'mehndi',
    photos: photos('mehndi-artistry', 'Mehndi Artistry', [
      { filename: '0c4522a5b51c24062cc789f6af6bc697.jpg', width: 618, height: 889 },
      { filename: '1cdf96f63513aa98f4b5ba1b7176b8b1.jpg', width: 736, height: 920 },
      { filename: '3f482bbd7978a6ed84581be42d41cefb.jpg', width: 736, height: 920 },
      { filename: '786da332181cb3f0d17a9329f2af7750.jpg', width: 563, height: 702 },
      { filename: 'a28f42b47101a8f70d98808b386ceb00.jpg', width: 736, height: 1308 },
      { filename: 'f5c4c1ecb0130e6f23e728d19999eac2.jpg', width: 736, height: 920 },
      { filename: 'f6b1f87064c94afbb7cf36f17a317af9.jpg', width: 736, height: 920 },
    ]),
  },
  {
    slug: 'model-editorial',
    title: 'Model Editorial',
    intro: 'Model and editorial photos from the current portfolio.',
    layout: 'editorial',
    photos: photos('model-editorial', 'Model Editorial', [
      { filename: '🖤The Black & Gold Glam Makeup Look Every Girl Will Save 🤌🫶.jpg', width: 736, height: 1104 },
      { filename: 'ABP01957.JPG', width: 7952, height: 5304 },
      { filename: 'ABP02355.JPG', width: 7952, height: 5304 },
      { filename: 'ABP02362.JPG', width: 7952, height: 5304 },
      { filename: 'IMG_2818.JPG', width: 5712, height: 4284 },
      { filename: 'IMG_3120.JPG', width: 5712, height: 4284 },
    ]),
  },
  {
    slug: 'party-soft-glam',
    title: 'Party Soft Glam',
    intro: 'Party and soft-glam photos from the current portfolio.',
    layout: 'party',
    photos: photos('party-soft-glam', 'Party Soft Glam', [
      { filename: '_Desi Glow_ 🪷.jpg', width: 716, height: 959 },
      { filename: '1091771134695781216.jpg', width: 736, height: 1308 },
      { filename: 'IMG_1371.JPG', width: 3024, height: 4032 },
      { filename: 'IMG_1953.JPG', width: 5712, height: 4284 },
      { filename: 'IMG_1954.JPG', width: 4284, height: 5712 },
      { filename: 'IMG_1973.JPG', width: 1206, height: 2144 },
      { filename: 'IMG_2789.JPG', width: 4032, height: 3024 },
    ]),
    video: { id: 'party-img-2245', src: '/videos/IMG_2245%20(2).MP4', poster: '/videos/posters/IMG_2245-2.jpg', width: 1080, height: 1920, duration: 20.04 },
  },
  {
    slug: 'work',
    title: 'Work',
    intro: 'Selected work from the current portfolio folder.',
    layout: 'editorial',
    photos: photos('work', 'Work', [
      { filename: 'IMG_1960.JPG', width: 5712, height: 4284 },
    ]),
  },
]

export const getCategory = (slug?: string): Category | undefined => CATEGORIES.find((category) => category.slug === slug)

/** Browser-compatible video copies and source posters. No captions are added. */
export const REELS: Reel[] = [
  { id: '98f57099a75e4dff8aa7310948f82426', src: '/videos/98f57099a75e4dff8aa7310948f82426.mp4', poster: '/videos/posters/98f57099a75e4dff8aa7310948f82426.jpg', width: 540, height: 960, duration: 17.8 },
  { id: 'Akshay_Reel_1_1', src: '/videos/Akshay_Reel_1_1.mp4', poster: '/videos/Akshay_Reel_1_1.jpg', width: 1280, height: 720, duration: 91.0 },
  { id: 'Akshay_Reel_3_1', src: '/videos/Akshay_Reel_3_1.mp4', poster: '/videos/Akshay_Reel_3_1.jpg', width: 1280, height: 720, duration: 56.1 },
  { id: 'REEL_9_1', src: '/videos/REEL_9_1.mp4', poster: '/videos/REEL_9_1.jpg', width: 1280, height: 720, duration: 61.5 },
  { id: 'VID_20250622_100230_328_1', src: '/videos/VID_20250622_100230_328_1.mp4', poster: '/videos/posters/VID_20250622_100230_328_1.jpg', width: 1280, height: 720, duration: 71.7 },
  { id: 'VID_20260726_225631_973', src: '/videos/VID_20260726_225631_973.mp4', poster: '/videos/VID_20260726_225631_973.jpg', width: 540, height: 960, duration: 11.5 },
  { id: 'VN20250223_214955_1', src: '/videos/VN20250223_214955_1.mp4', poster: '/videos/VN20250223_214955_1.jpg', width: 1280, height: 720, duration: 80.8 },
  { id: 'VID-20261126-WA0007', src: '/videos/VID-20261126-WA0007.mp4', poster: '/videos/VID-20261126-WA0007.jpg', width: 848, height: 480, duration: 49.5 },
  { id: 'VID-20251126-WA0011', src: '/videos/VID-20251126-WA0011.mp4', poster: '/videos/posters/VID-20251126-WA0011.jpg', width: 720, height: 1280, duration: 11.7 },
  { id: 'IMG_2245-2', src: '/videos/IMG_2245%20(2).MP4', poster: '/videos/posters/IMG_2245-2.jpg', width: 1080, height: 1920, duration: 20.0 },
  { id: 'IMG_2833', src: '/videos/web/IMG_2833.mp4', poster: '/videos/posters/IMG_2833.jpg', width: 1080, height: 1920, duration: 33.5 },
  { id: 'IMG_2845', src: '/videos/web/IMG_2845.mp4', poster: '/videos/posters/IMG_2845.jpg', width: 1080, height: 1920, duration: 18.7 },
]
