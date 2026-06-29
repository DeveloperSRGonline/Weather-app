import React, { useEffect } from 'react';
import { useWeather } from '../../hooks/useWeather';
import { useGeoLocation } from '../../hooks/useGeoLocation';
import { DEFAULT_LOCATION } from '../../utils/constants';
import CurrentWeatherCard from './CurrentWeatherCard';
import MetricsGrid from './MetricsGrid';
import ForecastCard from './ForecastCard';
import SearchInput from '../Search/SearchInput';
import ErrorFallback from '../Common/ErrorFallback';
import LoadingSkeleton from '../Common/LoadingSkeleton';
import './Home.scss';

const Home = () => {
  const { currentWeather, loading, error, switchLocation, clearError, setCurrentLocation } = useWeather();
  const { location: geoLocation, loading: geoLoading, error: geoError } = useGeoLocation();

  useEffect(() => {
    // Try to get user's actual location first
    if (geoLocation && !currentWeather && !loading) {
      setCurrentLocation({
        name: 'Your Location',
        latitude: geoLocation.latitude,
        longitude: geoLocation.longitude,
        country: 'Detected',
      });
    }
    // Fallback to default location if geolocation fails or is denied
    else if (!geoLocation && !geoLoading && !currentWeather && !loading) {
      switchLocation(DEFAULT_LOCATION);
    }
  }, [geoLocation, geoLoading, currentWeather, loading, switchLocation, setCurrentLocation]);

  const handleRetry = () => {
    clearError();
    if (currentWeather) {
      switchLocation(DEFAULT_LOCATION);
    }
  };

  const handleLocationSelect = async (location) => {
    await switchLocation(location);
  };

  if (error) {
    return <ErrorFallback error={error} onRetry={handleRetry} />;
  }

  if (loading && !currentWeather) {
    return (
      <div className="home">
        <LoadingSkeleton type="weather" count={1} />
      </div>
    );
  }

  return (
    <div className="home">
      <div className="container">
        <div className="home__search">
          <SearchInput onLocationSelect={handleLocationSelect} />
        </div>
        <CurrentWeatherCard />
        <MetricsGrid />
        <ForecastCard />
      </div>
    </div>
  );
};

export default Home;
