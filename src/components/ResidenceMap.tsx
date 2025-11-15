import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Residence } from '@/data/residences';

// Fix for default marker icons in Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface ResidenceMapProps {
  residence: Residence;
  height?: string;
}

const ResidenceMap = ({ residence, height = "400px" }: ResidenceMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // ESI Rabat coordinates
    const esiCoords: [number, number] = [33.9799, -6.8490];
    const residenceCoords: [number, number] = [residence.coordinates.lat, residence.coordinates.lng];

    // Initialize map
    const map = L.map(mapRef.current).setView(residenceCoords, 14);
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom icon for ESI
    const esiIcon = L.divIcon({
      html: '<div style="background-color: #ef4444; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 10px;">ESI</div>',
      className: 'custom-div-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    // Custom icon for residence
    const residenceIcon = L.divIcon({
      html: '<div style="background-color: #2563eb; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
      className: 'custom-div-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    // Add ESI marker
    L.marker(esiCoords, { icon: esiIcon })
      .addTo(map)
      .bindPopup('<strong>ESI Rabat</strong><br/>École Supérieure d\'Informatique');

    // Add residence marker
    L.marker(residenceCoords, { icon: residenceIcon })
      .addTo(map)
      .bindPopup(`<strong>${residence.name}</strong><br/>${residence.address}`)
      .openPopup();

    // Draw line between ESI and residence
    L.polyline([esiCoords, residenceCoords], {
      color: '#2563eb',
      weight: 3,
      opacity: 0.6,
      dashArray: '10, 10',
    }).addTo(map);

    // Fit bounds to show both markers
    const bounds = L.latLngBounds([esiCoords, residenceCoords]);
    map.fitBounds(bounds, { padding: [50, 50] });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [residence]);

  return (
    <div 
      ref={mapRef} 
      style={{ height, width: '100%' }} 
      className="rounded-lg overflow-hidden shadow-card"
    />
  );
};

export default ResidenceMap;
