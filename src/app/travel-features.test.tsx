import { afterEach, describe, expect, it, vi } from 'vitest'
import messages from '@/i18n/messages/es.json'
import BackpackingRoutesPage, {
  generateMetadata as routesMetadata,
} from './[locale]/rutas-mochileras/page'
import MyTripsPage, {
  generateMetadata as tripsMetadata,
} from './[locale]/mis-viajes/page'
import PlanTripPage, {
  generateMetadata as planMetadata,
} from './[locale]/planificar-viaje/page'

vi.mock('@/i18n/navigation', () => ({ Link: () => null }))
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND')
  },
}))

afterEach(() => vi.unstubAllEnvs())

describe.each([
  [
    'NEXT_PUBLIC_FEATURE_BACKPACKING_ROUTES',
    BackpackingRoutesPage,
    routesMetadata,
    'backpackingRoutes',
  ],
  ['NEXT_PUBLIC_FEATURE_MY_TRIPS', MyTripsPage, tripsMetadata, 'myTrips'],
  ['NEXT_PUBLIC_FEATURE_PLAN_TRIP', PlanTripPage, planMetadata, 'planTrip'],
] as const)('%s', (flag, page, metadata, section) => {
  it('returns not found unless explicitly enabled', () => {
    for (const value of ['', 'false', 'TRUE']) {
      vi.stubEnv(flag, value)
      expect(page).toThrow('NOT_FOUND')
      expect(metadata).toThrow('NOT_FOUND')
    }
  })

  it('renders its placeholder and metadata when enabled', async () => {
    vi.stubEnv(flag, 'true')
    expect(page().props.section).toBe(section)
    expect(await metadata()).toEqual({
      title: messages.header[section],
      robots: { index: false },
    })
  })
})
