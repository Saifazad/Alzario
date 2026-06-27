"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Project } from "@/lib/types";

// Custom gold pin (avoids missing default marker images in bundlers)
const pin = L.divIcon({
  className: "",
  html: `<span style="display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#bb9645;border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.35)"></span>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

export default function SitesMap({ projects }: { projects: Project[] }) {
  const sites = projects.filter(
    (p) => p.status === "ongoing" && p.lat != null && p.lng != null
  );

  const center: [number, number] = sites.length
    ? [sites[0].lat as number, sites[0].lng as number]
    : [28.5469, 77.3036];

  return (
    <MapContainer
      center={center}
      zoom={11}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%" }}
      className="rounded-xl2 z-0"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {sites.map((p) => (
        <Marker key={p.id} position={[p.lat as number, p.lng as number]} icon={pin}>
          <Popup>
            <strong>{p.title}</strong>
            <br />
            {p.location}
            <br />
            {p.sizeSqft ? `${p.sizeSqft.toLocaleString()} sq.ft.` : ""}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
