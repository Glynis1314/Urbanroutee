// utils/geocodeAutocomplete.js
// Enhanced geocoding with autocomplete suggestions from Photon API

export async function searchPlaces(query) {
  if (!query || query.trim().length < 2) return [];

  try {
    // India bounding box bias
    const INDIA_LAT = 20.5937;
    const INDIA_LON = 78.9629;

    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      query
    )}&lat=${INDIA_LAT}&lon=${INDIA_LON}&limit=5`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.features || data.features.length === 0) return [];

    // Transform Photon API response to suggestion format
    return data.features.map((feature) => ({
      name: feature.properties.name,
      label: buildLabel(feature.properties),
      lat: feature.geometry.coordinates[1],
      lng: feature.geometry.coordinates[0],
      properties: feature.properties,
    }));
  } catch (error) {
    console.error("Search places error:", error);
    return [];
  }
}

// Build display label from feature properties
function buildLabel(properties) {
  const parts = [];

  if (properties.name) parts.push(properties.name);
  if (properties.district && properties.district !== properties.name) {
    parts.push(properties.district);
  }
  if (
    properties.city &&
    properties.city !== properties.name &&
    properties.city !== properties.district
  ) {
    parts.push(properties.city);
  }
  if (properties.state && properties.state !== properties.city) {
    parts.push(properties.state);
  }

  return parts.join(", ");
}

// Single place geocoding (returns coordinates only)
export async function geocode(placeName) {
  if (!placeName) return null;

  try {
    const suggestions = await searchPlaces(placeName);
    if (suggestions.length === 0) return null;

    // Return first suggestion's coordinates
    return {
      lat: suggestions[0].lat,
      lng: suggestions[0].lng,
    };
  } catch (error) {
    console.error("Geocode error:", error);
    return null;
  }
}