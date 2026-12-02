import type { ComponentType } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import RouteError from '@/pages/RouteError'
import Loader from '@/components/ui/Loader'

// Pages are lazy-loaded so each route ships as its own small chunk.
const page = (load: () => Promise<{ default: ComponentType }>) => ({
  HydrateFallback: Loader,
  lazy: async () => ({ Component: (await load()).default }),
})

// The design-system test page exists only in development and is not part of the production build.
const devOnly: RouteObject[] = import.meta.env.DEV ? [{ path: 'design-system', ...page(() => import('@/pages/DesignSystem')) }] : []

const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, ...page(() => import('@/pages/Home')) },
      { path: 'portfolio', ...page(() => import('@/pages/Portfolio')) },
      { path: 'portfolio/:slug', ...page(() => import('@/pages/CategoryGallery')) },
      { path: 'services', ...page(() => import('@/pages/Services')) },
      { path: 'services/:slug', ...page(() => import('@/pages/ServiceDetail')) },
      { path: 'about', ...page(() => import('@/pages/About')) },
      { path: 'reels', ...page(() => import('@/pages/Reels')) },
      { path: 'booking', ...page(() => import('@/pages/Booking')) },
      { path: 'booking/status', ...page(() => import('@/pages/BookingStatus')) },
      { path: 'admin/bookings', ...page(() => import('@/pages/admin/AdminBookings')) },
      { path: 'contact', ...page(() => import('@/pages/Contact')) },
      ...devOnly,
      { path: '*', ...page(() => import('@/pages/NotFound')) },
    ],
  },
]

export const router = createBrowserRouter(routes)
