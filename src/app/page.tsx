"use client";

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import type { Theme, Location, Route, TransportMode } from '@/types';
import { ControlPanel } from '@/components/route-flow/control-panel';
import { ThemeToggleButton } from '@/components/route-flow/theme-toggle-button';
import { fetchRoute } from '@/lib/route-flow-api';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

const RouteFlowMap = dynamic(() => import('@/components/route-flow/route-flow-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-muted/50 animate-pulse" />
});

export default function Home() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [fromLocation, setFromLocation] = useState<Location | null>(null);
  const [toLocation, setToLocation] = useState<Location | null>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [transportMode, setTransportMode] = useState<TransportMode>('driving');
  const [isLoading, setIsLoading] = useState(false);
  const [isRouteCalculated, setIsRouteCalculated] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const handleGetDirections = useCallback(async () => {
    if (!fromLocation || !toLocation) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide both a source and a destination.",
      });
      return;
    }

    setIsLoading(true);
    setRoute(null);

    try {
      const newRoute = await fetchRoute(fromLocation.coords, toLocation.coords, transportMode);
      setRoute(newRoute);
      if (!isRouteCalculated) {
        setIsRouteCalculated(true);
      }
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: "destructive",
        title: "Routing Error",
        description: `Could not calculate route. ${errorMessage}`,
      });
    } finally {
      setIsLoading(false);
    }
  }, [fromLocation, toLocation, transportMode, toast, isRouteCalculated]);
  
  useEffect(() => {
    if (isRouteCalculated && fromLocation && toLocation) {
        handleGetDirections();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transportMode]);

  return (
    <main className={`relative h-screen w-screen overflow-hidden transition-colors duration-300 font-body bg-gradient-to-br ${theme === 'dark' ? 'from-[#0a0e27] to-[#1a1f3a]' : 'from-[#f0f4f8] to-[#e2e8f0]'}`}>
      <RouteFlowMap
        theme={theme}
        route={route}
        start={fromLocation}
        end={toLocation}
      />
      
      <ControlPanel
        fromLocation={fromLocation}
        setFromLocation={setFromLocation}
        toLocation={toLocation}
        setToLocation={setToLocation}
        transportMode={transportMode}
        setTransportMode={setTransportMode}
        handleGetDirections={handleGetDirections}
        isLoading={isLoading}
        isRouteCalculated={isRouteCalculated}
        route={route}
      />

      <ThemeToggleButton theme={theme} setTheme={setTheme} />
      <Toaster />
    </main>
  );
}
