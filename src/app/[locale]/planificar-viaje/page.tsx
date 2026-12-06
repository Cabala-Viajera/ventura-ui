import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '@/components/TravelPlaceholder'

export function generateMetadata() {
  return travelPlaceholderMetadata('planTrip')
}

export default function PlanTripPage() {
  return <TravelPlaceholder section='planTrip' />
}
