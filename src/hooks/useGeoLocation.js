import { useState, useCallback } from 'react';
import useWeatherStore from '../store/weatherStore';

export const useGeoLocation = () => {
  const [permissionState, setPermissionState] = useState('default');
  const { setCurrentLocation, loading, error } = useWeatherStore();

  const getCurrentLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      throw new Error('Geolocation is not supported by your browser');
    }

    // Check permission state
    if (navigator.permissions) {
      try {
        const permission = await navigator.permissions.query({
          name: 'geolocation',
        });
        setPermissionState(permission.state);
      } catch (err) {
        console.warn('Could not check geolocation permission:', err);
      }
    }

    return await setCurrentLocation();
  }, [setCurrentLocation]);

  const requestPermission = useCallback(async () => {
    try {
      await getCurrentLocation();
      return true;
    } catch (err) {
      setPermissionState('denied');
      throw err;
    }
  }, [getCurrentLocation]);

  return {
    getCurrentLocation,
    requestPermission,
    permissionState,
    loading,
    error,
  };
};
