"use client";

import { useEffect, useState } from 'react';
import type { Route, TransportMode } from '@/types';
import { Car, Footprints, Milestone, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface RouteDetailsProps {
  route: Route;
  transportMode: TransportMode;
}

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  let result = '';
  if (hours > 0) result += `${hours} hr `;
  result += `${minutes} min`;
  return result.trim();
}

function formatDistance(meters: number) {
  const kilometers = meters / 1000;
  return `${kilometers.toFixed(1)} km`;
}

// Custom SVG for Motorcycle
const MotorcycleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="m3 11 2-3h3l4 4 1 3" />
    <path d="M11 11 8 8" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <circle cx="17.5" cy="17.5" r="2.5" />
    <path d="M14 5.5a2.5 2.5 0 1 0-5 0" />
    <path d="M15 15.5h-5.5" />
  </svg>
);


const transportIcons = {
  driving: <Car className="h-5 w-5" />,
  foot: <Footprints className="h-5 w-5" />,
  motorbike: <MotorcycleIcon />,
};

export function RouteDetails({ route, transportMode }: RouteDetailsProps) {
  const [eta, setEta] = useState('');

  useEffect(() => {
    const arrivalTime = new Date(Date.now() + route.duration * 1000);
    setEta(format(arrivalTime, 'p'));
  }, [route.duration]);

  return (
    <div className="space-y-4 text-foreground">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            {transportIcons[transportMode]}
        </div>
        <div>
            <p className="font-bold text-lg">{formatDuration(route.duration)}</p>
            <p className="text-sm text-foreground/70">{formatDistance(route.distance)}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <Calendar className="h-4 w-4 text-foreground/70" />
        <p>Arrive by: <span className="font-bold">{eta}</span></p>
      </div>
    </div>
  );
}
