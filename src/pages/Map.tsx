import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { getReports } from '../utils/storage';
import { getGoogleMapsKey } from '../utils/config';
import 'leaflet/dist/leaflet.css';

export default function MapPage() {
  const reports = getReports();
  const [filter, setFilter] = useState('all');
  const [useGoogle, setUseGoogle] = useState(!!getGoogleMapsKey());
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);

  const filtered = filter === 'all' ? reports : reports.filter(r => r.category === filter);

  useEffect(() => {
    const key = getGoogleMapsKey();
    if (!key || !mapRef.current) return;

    const loadGoogleMaps = () => {
      if ((window as any).google && (window as any).google.maps) {
        initMap();
        return;
      }
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}`;
      script.async = true;
      script.onload = initMap;
      script.onerror = () => setUseGoogle(false);
      document.head.appendChild(script);
    };

    const initMap = () => {
      if (!mapRef.current) return;
      const google = (window as any).google;
      googleMapRef.current = new google.maps.Map(mapRef.current, {
        center: { lat: 12.9716, lng: 77.5946 },
        zoom: 12,
      });
      filtered.forEach(r => {
        const marker = new google.maps.Marker({
          position: { lat: r.location.lat, lng: r.location.lng },
          map: googleMapRef.current,
        });
        const infoWindow = new google.maps.InfoWindow({
          content: `<div style="font-family:Inter,sans-serif"><strong style="color:#021F94">${r.id}</strong><br/><span style="text-transform:capitalize">${r.category}</span><br/>${r.description}<br/><small style="color:#888">${new Date(r.timestamp).toLocaleString()}</small></div>`,
        });
        marker.addListener('click', () => infoWindow.open(googleMapRef.current, marker));
      });
    };

    loadGoogleMaps();
  }, [filtered, useGoogle]);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h2 className="text-3xl font-serif text-imperial-blue mb-6">Explore Bengaluru Map</h2>
      <div className="flex gap-2 mb-4 flex-wrap">
        {['all', 'flood', 'waste', 'traffic'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${filter === f ? 'bg-imperial-blue text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'}`}>
            {f}
          </button>
        ))}
        <button onClick={() => setUseGoogle(!useGoogle)} className={`px-4 py-2 rounded-full text-sm font-medium ${useGoogle ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
          {useGoogle ? 'Google Maps' : 'OpenStreetMap'}
        </button>
      </div>
      <div className="h-[600px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
        {useGoogle && getGoogleMapsKey() ? (
          <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
        ) : (
          <MapContainer {...({ center: [12.9716, 77.5946], zoom: 12, style: { height: '600px', width: '100%' } } as any)}>
            <TileLayer {...({ url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", attribution: '&copy; OpenStreetMap contributors' } as any)} />
            {filtered.map(r => (
              <Marker key={r.id} position={[r.location.lat, r.location.lng]}>
                <Popup>
                  <div className="text-sm">
                    <strong className="text-imperial-blue">{r.id}</strong><br />
                    <span className="capitalize">{r.category}</span><br />
                    {r.description}<br />
                    <span className="text-xs text-gray-500">{new Date(r.timestamp).toLocaleString()}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No reports on the map yet.</p>
      )}
    </div>
  );
}