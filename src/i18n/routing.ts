import { defineRouting } from 'next-intl/routing'
export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
  pathnames: {
    '/': '/',
    '/articulos': { es: '/articulos', en: '/articles' },
    '/rutas-mochileras': { es: '/rutas-mochileras', en: '/backpacking-routes' },
    '/mis-viajes': { es: '/mis-viajes', en: '/my-trips' },
    '/planificar-viaje': { es: '/planificar-viaje', en: '/plan-a-trip' },
    '/privacidad': { es: '/privacidad', en: '/privacy' },
    '/[slug]': '/[slug]',
  },
})
export type Locale = (typeof routing.locales)[number]
export function isLocale(value: string): value is Locale {
  return value === 'es' || value === 'en'
}
