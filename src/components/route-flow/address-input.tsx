"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, MapPin, X, LocateFixed } from 'lucide-react';
import { useDebounce } from '@/hooks/use-debounce';
import { fetchAddressSuggestions, reverseGeocode } from '@/lib/route-flow-api';
import type { Location, Suggestion } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface AddressInputProps {
  placeholder: string;
  location: Location | null;
  onLocationSelect: (location: Location | null) => void;
  isSource?: boolean;
}

export function AddressInput({ placeholder, location, onLocationSelect, isSource = false }: AddressInputProps) {
  const [inputValue, setInputValue] = useState(location?.address || '');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debouncedSearch = useDebounce(inputValue, 300);
  const containerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setInputValue(location?.address || '');
  }, [location]);

  useEffect(() => {
    if (debouncedSearch.length > 2 && isSuggesting) {
      const getSuggestions = async () => {
        try {
          const results = await fetchAddressSuggestions(debouncedSearch);
          setSuggestions(results);
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
          setSuggestions([]);
        }
      };
      getSuggestions();
    } else {
      setSuggestions([]);
    }
  }, [debouncedSearch, isSuggesting]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleSelectSuggestion = (suggestion: Suggestion) => {
    onLocationSelect(suggestion);
    setInputValue(suggestion.address);
    setSuggestions([]);
  };

  const handleDetectLocation = async () => {
    setIsDetecting(true);
    if (!navigator.geolocation) {
      toast({ variant: 'destructive', title: 'Geolocation is not supported by your browser.' });
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const address = await reverseGeocode({ lat: latitude, lng: longitude });
          onLocationSelect({ address, coords: { lat: latitude, lng: longitude } });
          setInputValue(address);
        } catch (error) {
          toast({ variant: 'destructive', title: 'Could not find address for your location.' });
        } finally {
          setIsDetecting(false);
        }
      },
      () => {
        toast({ variant: 'destructive', title: 'Unable to retrieve your location.', description: 'Please enable location permissions in your browser settings.' });
        setIsDetecting(false);
      }
    );
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if(suggestions.length > 0) {
      if(e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === 'Enter' && activeIndex > -1) {
        e.preventDefault();
        handleSelectSuggestion(suggestions[activeIndex]);
      } else if (e.key === 'Escape') {
        setSuggestions([]);
      }
    }
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <div className="relative">
        <Input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setIsSuggesting(true);
            if(e.target.value === '') {
              onLocationSelect(null);
            }
          }}
          onFocus={() => setIsSuggesting(true)}
          onKeyDown={handleKeyDown}
          className="glass-card !bg-transparent text-foreground h-12 pl-4 pr-10"
        />
        {inputValue && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
            onClick={() => { setInputValue(''); onLocationSelect(null); setSuggestions([]); }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        {isSource && !inputValue && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
            onClick={handleDetectLocation}
            disabled={isDetecting}
          >
            {isDetecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
          </Button>
        )}
      </div>
      {suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-2 glass-card overflow-hidden">
          <ul>
            {suggestions.map((s, i) => (
              <li key={i}>
                <button
                  className={`w-full text-left p-3 text-sm flex items-center gap-3 transition-colors ${activeIndex === i ? 'bg-primary/20' : ''} hover:bg-primary/10`}
                  onClick={() => handleSelectSuggestion(s)}
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="truncate">{s.address}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
