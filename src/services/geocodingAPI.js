import httpClient from './httpClient';
import { GEOCODING_API_URL, GEOCODING_ENDPOINT, GEOCODING_PARAMS } from '../utils/constants';

// Create a separate instance for geocoding API since it has a different base URL
const geocodingClient = httpClient.create({
  baseURL: GEOCODING_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const searchCities = async (query) => {
  try {
    const params = {
      name: query,
      count: GEOCODING_PARAMS.count,
      language: GEOCODING_PARAMS.language,
      format: GEOCODING_PARAMS.format,
    };

    const response = await geocodingClient.get(GEOCODING_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const searchCitiesByCoordinates = async (latitude, longitude) => {
  try {
    const params = {
      latitude,
      longitude,
      count: 1,
      language: GEOCODING_PARAMS.language,
      format: GEOCODING_PARAMS.format,
    };

    const response = await geocodingClient.get(GEOCODING_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};
