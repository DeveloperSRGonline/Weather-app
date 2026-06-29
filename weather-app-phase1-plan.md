# Weather App Phase 1 Implementation Plan

This plan covers setting up the React + Vite weather app from scratch and building the MVP with core features including home screen, location search, 7-day forecast, and Open-Meteo API integration.

## Step 1: Project Setup

### Initialize Vite + React Project
- Run `npm create vite@latest . -- --template react` in the workspace directory
- Install dependencies with `npm install`
- Install additional dependencies: `npm install zustand axios@1.18.1 sass`
- Install dev dependencies: `npm install -D eslint prettier`

### Configure ESLint & Prettier
- Create `.eslintrc.cjs` with React rules
- Create `.prettierrc` with formatting preferences
- Add scripts to `package.json` for linting

### Environment Setup
- Create `.env` file with API endpoint variables
- Create `.env.example` as template
- Add `.env` to `.gitignore`

## Step 2: Create Folder Structure

Build the production-ready folder structure as specified:
```
src/
├── components/
│   ├── Home/
│   ├── Search/
│   ├── Forecast7Day/
│   └── Common/
├── hooks/
├── services/
├── store/
├── utils/
├── styles/
├── App.jsx
└── main.jsx
```

## Step 3: Global Styles & SCSS Setup

### Create Style Files
- `styles/globals.scss` - Reset, base styles
- `styles/variables.scss` - Colors, spacing, fonts
- `styles/mixins.scss` - Responsive, flexbox utilities
- `styles/animations.scss` - Fade, slide, rotate animations

### Configure Vite for SCSS
- Update `vite.config.js` to handle SCSS modules

## Step 4: Utility Functions

### Create Core Utils
- `utils/weatherCodeMap.js` - WMO code to icon/label mapping
- `utils/formatters.js` - Temperature, date, time formatters
- `utils/constants.js` - API URLs, cache durations
- `utils/validators.js` - Input validation helpers

## Step 5: API Service Layer

### Create HTTP Client
- `services/httpClient.js` - Axios instance with base URL, interceptors, error handling

### Create API Services
- `services/weatherAPI.js` - Open-Meteo forecast endpoint
- `services/geocodingAPI.js` - Open-Meteo city search endpoint
- `services/cache.js` - LocalStorage caching with TTL

## Step 6: State Management (Zustand)

### Create Weather Store
- `store/weatherStore.js` with:
  - State: currentWeather, forecastData, locations, selectedLocation, loading, error, lastUpdated
  - Actions: fetchCurrentWeather, fetchForecast, switchLocation, saveLocation, deleteLocation

## Step 7: Custom Hooks

### Create Reusable Hooks
- `hooks/useWeather.js` - Weather fetching logic
- `hooks/useGeoLocation.js` - Browser geolocation
- `hooks/useLocalStorage.js` - LocalStorage persistence
- `hooks/useDebounce.js` - Debounce utility

## Step 8: Common Components

### Build Shared UI Components
- `components/Common/Header.jsx` - App header with navigation
- `components/Common/LoadingSkeleton.jsx` - Loading state placeholder
- `components/Common/ErrorFallback.jsx` - Error display with retry
- `components/Common/Toast.jsx` - Toast notification system

## Step 9: Home Screen Components

### Create Home Module
- `components/Home/Home.jsx` - Main home screen container
- `components/Home/CurrentWeatherCard.jsx` - Large temp display + weather icon
- `components/Home/MetricsGrid.jsx` - Grid of metric cards (humidity, wind, etc.)
- `components/Home/ForecastCard.jsx` - 7-day forecast horizontal scroll

## Step 10: Search Components

### Create Search Module
- `components/Search/Search.jsx` - Search container
- `components/Search/SearchInput.jsx` - Debounced input with autocomplete
- `components/Search/SearchResults.jsx` - City search results list
- `components/Search/SavedLocations.jsx` - Saved locations sidebar

## Step 11: 7-Day Forecast Components

### Create Forecast Module
- `components/Forecast7Day/Forecast7Day.jsx` - Forecast container
- `components/Forecast7Day/DayCard.jsx` - Individual day forecast card

## Step 12: App Integration

### Wire Everything Together
- Update `App.jsx` with routing (React Router)
- Integrate weather store with components
- Connect search to location switching
- Implement refresh functionality

## Step 13: Testing & Refinement

### Manual Testing Checklist
- Verify home screen loads with current weather
- Test city search and location switching
- Confirm 7-day forecast displays correctly
- Check geolocation "use my location" feature
- Validate saved locations persist
- Test error states and retry functionality
- Verify dark mode styling

## Step 14: Deployment Preparation

### Ready for Deployment
- Build production bundle: `npm run build`
- Test production build locally
- Prepare for Netlify/Vercel deployment
- Verify environment variables for production

## Order of Implementation

1. Project setup (Step 1-3)
2. Utilities & API layer (Step 4-5)
3. State management & hooks (Step 6-7)
4. Common components (Step 8)
5. Feature components (Step 9-11)
6. Integration (Step 12)
7. Testing (Step 13)
8. Deployment prep (Step 14)
