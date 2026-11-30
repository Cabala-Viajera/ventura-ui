import {
  TravelPlaceholder,
  travelPlaceholderMetadata,
} from '../_components/TravelPlaceholder'

export function generateMetadata() {
  return travelPlaceholderMetadata('backpackingRoutes')
}

export default function BackpackingRoutesPage() {
  return <TravelPlaceholder section='backpackingRoutes' />
}
