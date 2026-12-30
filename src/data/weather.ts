export function weatherEffect(code: unknown) {
  if (typeof code !== "number") return null;
  if ([0, 1].includes(code)) return "sun";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  if (
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(
      code,
    )
  )
    return "rain";
  return null;
}
export function forecastUrl({
  latitude,
  longitude,
}: Pick<GeolocationCoordinates, "latitude" | "longitude">) {
  const query = new URLSearchParams({
    latitude: latitude.toFixed(1),
    longitude: longitude.toFixed(1),
    current: "weather_code",
  });
  return "https://api.open-meteo.com/v1/forecast?" + query;
}
