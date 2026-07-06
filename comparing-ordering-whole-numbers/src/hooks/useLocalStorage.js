import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;
      const parsed = JSON.parse(item);
      if (Date.now() - (parsed._timestamp || 0) > 86400000) return initialValue;
      return parsed;
    } catch { return initialValue; }
  });

  const setValue = (value) => {
    try {
      const valueToStore = typeof value === 'function' ? value(storedValue) : value;
      const withTimestamp = { ...valueToStore, _timestamp: Date.now() };
      setStoredValue(withTimestamp);
      window.localStorage.setItem(key, JSON.stringify(withTimestamp));
    } catch { /* ignore */ }
  };

  const clearValue = () => {
    try { window.localStorage.removeItem(key); } catch { /* ignore */ }
    setStoredValue(initialValue);
  };

  return [storedValue, setValue, clearValue];
}
