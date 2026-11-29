export const getGoogleMapsKey = (): string => {
  try {
    const stored = localStorage.getItem('nammaguard_google_maps_key');
    if (stored) return stored;

    // Use type assertion to avoid TS errors with import.meta
    const env = (import.meta as any).env;
    return env?.VITE_GOOGLE_MAPS_API_KEY || '';
  } catch {
    return '';
  }
};

export const setGoogleMapsKey = (key: string): void => {
  try {
    localStorage.setItem('nammaguard_google_maps_key', key);
  } catch {}
};

export const hasGoogleMapsKey = (): boolean => {
  return !!getGoogleMapsKey();
};