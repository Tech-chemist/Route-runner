# **App Name**: RouteFlow

## Core Features:

- Map Integration: Display interactive map using Leaflet.js with OpenStreetMap tiles and the selected theme.
- Location Input: Implement source and destination address input fields with current location detection.
- Routing & Path Display: Calculate and display routes using OSRM API with visual customization, mode selector and route persistence. Estimated time calculation takes into account the selected travel mode and adjust the calculation accordingly.
- Journey Information Display: Show ETA, journey duration, and total distance in a glassmorphism card overlay and smoothly animated sidebar.
- Theme Toggle: Add a theme toggle button for switching between light and dark themes.
- Address Autocomplete Suggestions: Implement real-time search suggestions using Nominatim Autocomplete API. It incorporates an autocomplete UI which is a dropdown that appears below the input field, styled to match other design elements.

## Style Guidelines:

- Dark Theme: Deep dark blue/black gradient background (#0a0e27 to #1a1f3a).
- Glassmorphism Cards: rgba(255, 255, 255, 0.05) background, blur(10px) backdrop-filter, 1px solid rgba(255, 255, 255, 0.1) border in dark theme. rgba(255, 255, 255, 0.7) background, blur(10px) backdrop-filter, 1px solid rgba(0, 0, 0, 0.1) border in light theme.
- Accent Color: #4287f5 for buttons, active states, and the route line.
- Font: 'Inter' (sans-serif) for a modern look.
- Icons: Use lucide-react icons for a consistent and modern look.
- Full-screen map background with a glass control panel positioned in the top-center and a journey info card in the bottom-left.
- Smooth transitions on all interactive elements, route drawing animation using Leaflet's snakeIn option.