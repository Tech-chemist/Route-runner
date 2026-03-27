import type { Coordinates, Route, TransportMode, Suggestion } from '@/types';

export async function fetchAddressSuggestions(query: string): Promise<Suggestion[]> {
  if (query.length < 3) return [];
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`);
  if (!response.ok) throw new Error('Failed to fetch address suggestions');
  const data = await response.json();
  return data.map((item: any) => ({
    address: item.display_name,
    coords: { lat: parseFloat(item.lat), lng: parseFloat(item.lon) }
  }));
}

export async function reverseGeocode(coords: Coordinates): Promise<string> {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lng}`);
    if (!response.ok) throw new Error('Failed to reverse geocode');
    const data = await response.json();
    if (data.error) throw new Error(data.error);
    return data.display_name;
}

export async function fetchRoute(from: Coordinates, to: Coordinates, mode: TransportMode): Promise<Route> {
    let profile: string;
    // For walking and motorcycle, we get the distance from a suitable profile
    // and then calculate duration based on our own speed assumptions.
    switch(mode) {
        case 'driving':
            profile = 'driving';
            break;
        case 'foot':
            profile = 'foot';
            break;
        case 'motorbike':
            profile = 'driving'; // Use driving route for geometry/distance
            break;
        default:
            profile = 'driving';
    }
    
    const url = `https://router.project-osrm.org/route/v1/${profile}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;

    const response = await fetch(url);
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch route');
    }

    const data = await response.json();
    if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
        throw new Error(data.message || 'No route found');
    }

    const route = data.routes[0];
    const distance = route.distance; // in meters
    let duration = route.duration; // in seconds

    // Apply custom speed calculations for specific modes
    if (mode === 'foot') {
        const walkingSpeedKmh = 8; // km/h
        const walkingSpeedMps = walkingSpeedKmh * 1000 / 3600; // meters per second
        duration = distance / walkingSpeedMps;
    } else if (mode === 'motorbike') {
        // Assume motorcycle is ~20% faster than a car
        duration *= 0.8;
    }

    return {
        geometry: route.geometry.coordinates.map((coord: [number, number]) => [coord[1], coord[0]]),
        duration: duration,
        distance: distance,
    };
}
