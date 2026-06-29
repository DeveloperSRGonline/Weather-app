import { useState, useEffect, useCallback } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
      }
    },
    [key, storedValue]
  );

  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
};

export const useLocalStorageObject = (key, initialObject = {}) => {
  const [value, setValue, removeValue] = useLocalStorage(key, initialObject);

  const updateObject = useCallback(
    (updates) => {
      setValue((prev) => ({ ...prev, ...updates }));
    },
    [setValue]
  );

  const removeObjectKey = useCallback(
    (keyToRemove) => {
      setValue((prev) => {
        const newObj = { ...prev };
        delete newObj[keyToRemove];
        return newObj;
      });
    },
    [setValue]
  );

  return [value, updateObject, removeObjectKey, removeValue];
};
