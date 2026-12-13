import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '@/components/TravelPlaceholder'
import { featureFlags } from '@/utils/featureFlags'
import { notFound } from 'next/navigation'

export function generateMetadata() {
  if (!featureFlags.myTrips()) notFound()
  return travelPlaceholderMetadata('myTrips')
}

export default function MyTripsPage() {
  if (!featureFlags.myTrips()) notFound()
  return <TravelPlaceholder section='myTrips' />
}
