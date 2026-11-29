import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGoogleMapsKey, setGoogleMapsKey, hasGoogleMapsKey } from '../utils/config';
import { Key, MapPin, Save, CheckCircle } from 'lucide-react';

export default function Settings() {
  const [key, setKey] = useState(getGoogleMapsKey());
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setGoogleMapsKey(key.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h2 className="text-3xl font-serif text-imperial-blue mb-6">Settings</h2>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <Key className="w-6 h-6 text-imperial-blue" />
          <h3 className="text-xl font-semibold text-gray-800">Google Maps API Key</h3>
        </div>
        <p className="text-gray-600 mb-6 text-sm">
          Enter your Google Maps API key to enable Google Maps view. Without a key, the app uses OpenStreetMap.
          Get a key from <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-imperial-blue underline">Google Cloud Console</a>.
        </p>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
            <input
              type="text"
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-imperial-blue focus:border-transparent"
            />
          </div>
          <button type="submit" className="bg-imperial-blue text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-900 transition-colors flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Key
          </button>
          {saved && (
            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
              <CheckCircle className="w-4 h-4" /> API key saved successfully!
            </div>
          )}
        </form>
        {hasGoogleMapsKey() && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
            <MapPin className="w-4 h-4 inline mr-1" /> Google Maps is enabled on the Map page.
          </div>
        )}
      </div>
    </div>
  );
}