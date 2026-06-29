import React, { useState } from 'react';
import { useWeather } from '../../hooks/useWeather';
import Toast from '../Common/Toast';
import './SavedLocations.scss';

const SavedLocations = () => {
  const { locations, switchLocation, deleteLocation, saveLocation, selectedLocation } = useWeather();
  const [toast, setToast] = useState(null);

  const handleLocationClick = (location) => {
    switchLocation(location);
  };

  const handleDeleteLocation = (e, locationId) => {
    e.stopPropagation();
    deleteLocation(locationId);
    setToast({
      message: 'Location deleted successfully',
      type: 'success',
    });
  };

  const handleSaveCurrentLocation = () => {
    if (selectedLocation) {
      const result = saveLocation(selectedLocation);
      if (result.success) {
        setToast({
          message: result.message,
          type: 'success',
        });
      } else {
        setToast({
          message: result.message,
          type: 'warning',
        });
      }
    }
  };

  return (
    <>
      <div className="saved-locations">
        <div className="saved-locations__header">
          <h3 className="saved-locations__title">Saved Locations</h3>
          {selectedLocation && (
            <button
              className="saved-locations__add-btn"
              onClick={handleSaveCurrentLocation}
              aria-label="Save current location"
            >
              + Add Current
            </button>
          )}
        </div>
        {locations.length === 0 ? (
          <p className="saved-locations__empty">No saved locations yet</p>
        ) : (
          <div className="saved-locations__list">
            {locations.map((location) => (
              <div
                key={location.id || `${location.latitude}-${location.longitude}`}
                className={`saved-locations__item ${
                  selectedLocation?.latitude === location.latitude &&
                  selectedLocation?.longitude === location.longitude
                    ? 'saved-locations__item--active'
                    : ''
                }`}
                onClick={() => handleLocationClick(location)}
              >
                <div className="saved-locations__info">
                  <span className="saved-locations__name">{location.name}</span>
                  <span className="saved-locations__country">
                    {location.country}
                  </span>
                </div>
                <button
                  className="saved-locations__delete-btn"
                  onClick={(e) => handleDeleteLocation(e, location.id)}
                  aria-label="Delete location"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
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

export default SavedLocations;
