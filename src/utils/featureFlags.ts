export const featureFlags = {
  backpackingRoutes: () =>
    process.env.NEXT_PUBLIC_FEATURE_BACKPACKING_ROUTES === 'true',
  myTrips: () => process.env.NEXT_PUBLIC_FEATURE_MY_TRIPS === 'true',
  planTrip: () => process.env.NEXT_PUBLIC_FEATURE_PLAN_TRIP === 'true',
}
