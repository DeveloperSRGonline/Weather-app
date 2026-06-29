import { CACHE_DURATION } from '../utils/constants';

class CacheService {
  constructor() {
    this.cache = new Map();
  }

  set(key, data, duration = CACHE_DURATION.MEDIUM) {
    const item = {
      data,
      timestamp: Date.now(),
      duration,
    };
    this.cache.set(key, item);
    
    // Also persist to localStorage for larger data
    try {
      localStorage.setItem(key, JSON.stringify(item));
    } catch (error) {
      console.warn('Failed to save to localStorage:', error);
    }
  }

  get(key) {
    // Try memory cache first
    let item = this.cache.get(key);
    
    // If not in memory, try localStorage
    if (!item) {
      try {
        const stored = localStorage.getItem(key);
        if (stored) {
          item = JSON.parse(stored);
          // Restore to memory cache
          this.cache.set(key, item);
        }
      } catch (error) {
        console.warn('Failed to read from localStorage:', error);
      }
    }

    if (!item) return null;

    const now = Date.now();
    const isExpired = now - item.timestamp > item.duration;

    if (isExpired) {
      this.delete(key);
      return null;
    }

    return item.data;
  }

  has(key) {
    return this.get(key) !== null;
  }

  delete(key) {
    this.cache.delete(key);
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn('Failed to delete from localStorage:', error);
    }
  }

  clear() {
    this.cache.clear();
    try {
      // Clear only weather app related items
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith('weather_cache_')) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }

  generateKey(prefix, params) {
    const paramString = Object.keys(params)
      .sort()
      .map((key) => `${key}=${params[key]}`)
      .join('&');
    return `weather_cache_${prefix}_${paramString}`;
  }

  getStats() {
    return {
      memorySize: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }
}

export const cacheService = new CacheService();

export default cacheService;
