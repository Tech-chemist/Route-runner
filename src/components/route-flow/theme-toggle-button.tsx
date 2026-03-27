"use client";

import { Button } from '@/components/ui/button';
import type { Theme } from '@/types';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleButtonProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export function ThemeToggleButton({ theme, setTheme }: ThemeToggleButtonProps) {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-[1000] h-12 w-12 glass-card !bg-transparent text-foreground"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Moon className="h-6 w-6" />
      ) : (
        <Sun className="h-6 w-6" />
      )}
    </Button>
  );
}
