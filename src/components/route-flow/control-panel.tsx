"use client";

import { AddressInput } from './address-input';
import { TransportModeSelector } from './transport-mode-selector';
import { RouteDetails } from './route-details';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { Location, Route, TransportMode } from '@/types';
import { Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface ControlPanelProps {
  fromLocation: Location | null;
  setFromLocation: (location: Location | null) => void;
  toLocation: Location | null;
  setToLocation: (location: Location | null) => void;
  transportMode: TransportMode;
  setTransportMode: (mode: TransportMode) => void;
  handleGetDirections: () => void;
  isLoading: boolean;
  isRouteCalculated: boolean;
  route: Route | null;
}

export function ControlPanel({
  fromLocation,
  setFromLocation,
  toLocation,
  setToLocation,
  transportMode,
  setTransportMode,
  handleGetDirections,
  isLoading,
  isRouteCalculated,
  route,
}: ControlPanelProps) {

  const panelClasses = isRouteCalculated
    ? "left-4 top-4 transform-none"
    : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2";
  
  return (
    <Card className={`glass-card fixed z-[1000] p-6 w-[90vw] max-w-md md:w-96 transition-all duration-700 ease-in-out ${panelClasses}`}>
      <div className="flex flex-col gap-4">
        <h1 className="text-xl font-bold text-foreground">Plan Your Route</h1>
        <AddressInput
          placeholder="Choose starting point"
          location={fromLocation}
          onLocationSelect={setFromLocation}
          isSource
        />
        <AddressInput
          placeholder="Choose destination"
          location={toLocation}
          onLocationSelect={setToLocation}
        />
        <TransportModeSelector selectedMode={transportMode} onSelectMode={setTransportMode} isLoading={isLoading} />
        <Button onClick={handleGetDirections} disabled={isLoading} size="lg" className="w-full">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {isRouteCalculated ? 'Update Route' : 'Get Directions'}
        </Button>

        {isRouteCalculated && route && (
          <>
            <Separator className="my-2 bg-white/10" />
            <RouteDetails route={route} transportMode={transportMode} />
          </>
        )}
      </div>
    </Card>
  );
}
