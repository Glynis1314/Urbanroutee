export async function geocode(placeName) {
  if (!placeName) return null;

  // India bounding box bias
  const INDIA_LAT = 20.5937;
  const INDIA_LON = 78.9629;

  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
    placeName
  )}&lat=${INDIA_LAT}&lon=${INDIA_LON}&limit=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.features.length) return null;

  const [lng, lat] = data.features[0].geometry.coordinates;

  return { lat, lng };
}
