export type Theme = 'light' | 'dark';
export type TransportMode = 'driving' | 'foot' | 'motorbike';
export type Coordinates = { lat: number; lng: number };
export type Location = { address: string; coords: Coordinates };
export type Route = {
  geometry: [number, number][];
  duration: number;
  distance: number;
};
export type Suggestion = Location;
