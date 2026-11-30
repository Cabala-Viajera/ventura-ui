import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '../_components/TravelPlaceholder'

export function generateMetadata() {
  return travelPlaceholderMetadata('planTrip')
}

export default function PlanTripPage() {
  return <TravelPlaceholder section='planTrip' />
}
