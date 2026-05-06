"use client";

import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer, Circle } from "react-leaflet";
import L from "leaflet";

const center = [51.8787, -0.4200];

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconAnchor: [12, 41]
});

const points = [
  { label: "LU1", position: [51.8787, -0.4200] },
  { label: "LU2", position: [51.9014, -0.3955] },
  { label: "LU3", position: [51.8980, -0.4455] },
  { label: "LU4", position: [51.8598, -0.4518] }
];

export function LutonMap() {
  const markers = useMemo(() => points, []);

  return (
    <div className="h-[420px] overflow-hidden rounded-[28px] border border-stroke shadow-soft">
      <MapContainer center={center} zoom={12} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Circle center={center} radius={6500} pathOptions={{ color: "#2370ca", weight: 2, fillOpacity: 0.08 }} />
        {markers.map((marker) => (
          <Marker key={marker.label} position={marker.position} icon={icon}>
            <Popup>{marker.label}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
