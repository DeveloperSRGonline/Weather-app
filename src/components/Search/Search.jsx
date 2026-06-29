import React, { useState } from 'react';
import { useGeoLocation } from '../../hooks/useGeoLocation';
import SearchInput from './SearchInput';
import SavedLocations from './SavedLocations';
import Toast from '../Common/Toast';
import './Search.scss';

const Search = () => {
  const { getCurrentLocation, loading: geoLoading, error: geoError } = useGeoLocation();
  const [toast, setToast] = useState(null);

  const handleLocationSelect = async (location) => {
    try {
      // This will be handled by the parent component or store
      // For now, we'll emit an event or use a callback
      window.dispatchEvent(
        new CustomEvent('locationSelected', { detail: location })
      );
      setToast({
        message: `Switched to ${location.name}`,
        type: 'success',
      });
    } catch (error) {
      setToast({
        message: 'Failed to switch location',
        type: 'error',
      });
    }
  };

  const handleCurrentLocation = async () => {
    try {
      await getCurrentLocation();
      setToast({
        message: 'Location updated successfully',
        type: 'success',
      });
    } catch (error) {
      setToast({
        message: geoError || 'Failed to get your location',
        type: 'error',
      });
    }
  };

  return (
    <>
      <div className="search">
        <div className="search__container">
          <SearchInput onLocationSelect={handleLocationSelect} />
          <button
            className="search__geo-btn"
            onClick={handleCurrentLocation}
            disabled={geoLoading}
            aria-label="Use my current location"
          >
            <span className="search__geo-icon">📍</span>
            <span className="search__geo-text">
              {geoLoading ? 'Locating...' : 'Use my location'}
            </span>
          </button>
        </div>
        <SavedLocations />
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default Search;
