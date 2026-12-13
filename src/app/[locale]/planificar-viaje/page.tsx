import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '@/components/TravelPlaceholder'
import { featureFlags } from '@/utils/featureFlags'
import { notFound } from 'next/navigation'

export function generateMetadata() {
  if (!featureFlags.planTrip()) notFound()
  return travelPlaceholderMetadata('planTrip')
}

export default function PlanTripPage() {
  if (!featureFlags.planTrip()) notFound()
  return <TravelPlaceholder section='planTrip' />
}
