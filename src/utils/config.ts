const GOOGLE_MAPS_KEY = 'nammaguard_google_maps_key';

export const getGoogleMapsKey = (): string => {
  try {
    const stored = localStorage.getItem(GOOGLE_MAPS_KEY);
    if (stored) return stored;
    // Fallback to Vite env variable
    return import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  } catch {
    return import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  }
};

export const setGoogleMapsKey = (key: string): void => {
  try {
    localStorage.setItem(GOOGLE_MAPS_KEY, key);
  } catch {
    // ignore
  }
};

export const hasGoogleMapsKey = (): boolean => {
  return !!getGoogleMapsKey();
};