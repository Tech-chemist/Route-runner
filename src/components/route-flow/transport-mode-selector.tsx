"use client";

import { Button } from '@/components/ui/button';
import type { TransportMode } from '@/types';
import { Car, Footprints } from 'lucide-react';

interface TransportModeSelectorProps {
  selectedMode: TransportMode;
  onSelectMode: (mode: TransportMode) => void;
  isLoading: boolean;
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


const modes: { id: TransportMode, label: string, icon: React.ReactNode }[] = [
  { id: 'driving', label: 'Driving', icon: <Car className="h-5 w-5" /> },
  { id: 'foot', label: 'Walking', icon: <Footprints className="h-5 w-5" /> },
  { id: 'motorbike', label: 'Motorcycle', icon: <MotorcycleIcon /> },
];

export function TransportModeSelector({ selectedMode, onSelectMode, isLoading }: TransportModeSelectorProps) {
  return (
    <div className="flex w-full items-center justify-around gap-2">
      {modes.map(mode => (
        <Button
          key={mode.id}
          variant={selectedMode === mode.id ? 'default' : 'outline'}
          className={`flex-1 transition-all duration-200 ${selectedMode === mode.id ? 'shadow-lg' : ''}`}
          onClick={() => onSelectMode(mode.id)}
          disabled={isLoading}
          aria-pressed={selectedMode === mode.id}
          title={mode.label}
        >
          {mode.icon}
        </Button>
      ))}
    </div>
  );
}
