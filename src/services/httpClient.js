import axios from 'axios';
import { API_BASE_URL, ERROR_MESSAGES } from '../utils/constants';

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
httpClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed in the future
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
httpClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      switch (error.response.status) {
        case 400:
          error.message = ERROR_MESSAGES.UNKNOWN;
          break;
        case 401:
          error.message = ERROR_MESSAGES.PERMISSION_DENIED;
          break;
        case 404:
          error.message = ERROR_MESSAGES.LOCATION_NOT_FOUND;
          break;
        case 500:
          error.message = ERROR_MESSAGES.WEATHER_DATA_ERROR;
          break;
        default:
          error.message = ERROR_MESSAGES.UNKNOWN;
      }
    } else if (error.request) {
      // Request made but no response
      error.message = ERROR_MESSAGES.NETWORK_ERROR;
    } else {
      // Error in request setup
      error.message = ERROR_MESSAGES.UNKNOWN;
    }

    return Promise.reject(error);
  }
);

export default httpClient;
