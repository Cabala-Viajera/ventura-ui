import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '@/components/TravelPlaceholder'
import { featureFlags } from '@/utils/featureFlags'
import { notFound } from 'next/navigation'

export function generateMetadata() {
  if (!featureFlags.backpackingRoutes()) notFound()
  return travelPlaceholderMetadata('backpackingRoutes')
}

export default function BackpackingRoutesPage() {
  if (!featureFlags.backpackingRoutes()) notFound()
  return <TravelPlaceholder section='backpackingRoutes' />
}
