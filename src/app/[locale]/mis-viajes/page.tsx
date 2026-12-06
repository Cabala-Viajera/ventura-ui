import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '@/components/TravelPlaceholder'

export function generateMetadata() {
  return travelPlaceholderMetadata('myTrips')
}

export default function MyTripsPage() {
  return <TravelPlaceholder section='myTrips' />
}
