"use client";

import { useEffect, useRef } from 'react';
import type { Location, Route, Theme } from '@/types';

interface RouteFlowMapProps {
  theme: Theme;
  route: Route | null;
  start: Location | null;
  end: Location | null;
}

const createMarkerIcon = (label: string, color: string) => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="${color}">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        <text x="12" y="10.5" font-size="8" font-family="sans-serif" fill="white" text-anchor="middle" font-weight="bold">${label}</text>
      </svg>`;
    return new (window as any).L.DivIcon({
        html: svg,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
    });
};

const tileLayers = {
  dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  light: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
};

const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export default function RouteFlowMap({ theme, route, start, end }: RouteFlowMapProps) {
  const mapRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const routeLayerRef = useRef<any>(null);
  const startMarkerRef = useRef<any>(null);
  const endMarkerRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) {
      const L = (window as any).L;
      mapRef.current = L.map('map', { zoomControl: false }).setView([51.505, -0.09], 13);
      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);
    }
  }, []);

  useEffect(() => {
    if (mapRef.current) {
        const L = (window as any).L;
        const newUrl = tileLayers[theme];
        if (!tileLayerRef.current) {
            tileLayerRef.current = L.tileLayer(newUrl, { attribution, maxZoom: 19 }).addTo(mapRef.current);
        } else {
            tileLayerRef.current.setUrl(newUrl);
        }
    }
  }, [theme]);

  useEffect(() => {
    if (!mapRef.current) return;
    const L = (window as any).L;

    if (routeLayerRef.current) {
        const path = routeLayerRef.current.getElement();
        if(path) {
          path.classList.add('route-path-fade-out');
          setTimeout(() => {
            if(routeLayerRef.current) mapRef.current.removeLayer(routeLayerRef.current);
            routeLayerRef.current = null;
          }, 200);
        } else {
            mapRef.current.removeLayer(routeLayerRef.current);
            routeLayerRef.current = null;
        }
    }

    if (startMarkerRef.current) mapRef.current.removeLayer(startMarkerRef.current);
    if (endMarkerRef.current) mapRef.current.removeLayer(endMarkerRef.current);

    if (route && start && end) {
      const routeColor = 'hsl(var(--primary))';
      const polyline = L.polyline(route.geometry, { 
        color: routeColor, 
        weight: 6, 
        opacity: 0.9,
        className: 'route-path',
      });

      // Animate drawing
      const path = polyline.getElement();
      if(path) {
          path.style.strokeDasharray = '0';
          path.style.strokeDashoffset = '0';
          // Defer to allow DOM to update
          setTimeout(() => {
              const length = path.getTotalLength();
              path.style.strokeDasharray = String(length);
              path.style.strokeDashoffset = String(length);
              path.classList.add('animate-route-draw');
          }, 10);
      }
      
      routeLayerRef.current = polyline.addTo(mapRef.current);
      startMarkerRef.current = L.marker(start.coords, { icon: createMarkerIcon('A', '#22c55e') }).addTo(mapRef.current);
      endMarkerRef.current = L.marker(end.coords, { icon: createMarkerIcon('B', '#ef4444') }).addTo(mapRef.current);

      mapRef.current.flyToBounds(polyline.getBounds(), { padding: L.point(50, 50), duration: 0.8 });
    }
  }, [route, start, end]);

  return <div id="map" className="h-full w-full z-0" />;
}
