export const formatDistance = (meters: number) => {
  if (meters < 995) return `${Math.round(meters / 10) * 10} m`
  const kilometers = meters / 1000
  return `${kilometers < 10 ? kilometers.toFixed(1) : Math.round(kilometers)} km`
}
