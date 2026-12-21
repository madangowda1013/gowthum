import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const COLORS = {
  Solar: "#14532D",
  Wind: "#0F766E",
  Hydropower: "#0369A1",
  Biomass: "#A16207",
};

export default function EnergyMap({ projects, onSelect }) {
  const node = useRef(null);
  const mapRef = useRef(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  useEffect(() => {
    if (!node.current || mapRef.current) return undefined;
    const map = L.map(node.current, { scrollWheelZoom: false }).setView([14.5, 76.2], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return undefined;
    const layer = L.layerGroup().addTo(map);
    const bounds = [];
    projects.forEach((project) => {
      if (!project.lat || !project.lng) return;
      const color = COLORS[project.type] || "#14532D";
      const icon = L.divIcon({
        className: "",
        html: `<span style="display:block;width:16px;height:16px;border-radius:999px;background:${color};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.25)"></span>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });
      const marker = L.marker([project.lat, project.lng], { icon });
      marker.bindPopup(
        `<strong>${escapeHtml(project.name)}</strong><br/>${escapeHtml(project.location)}<br/>${escapeHtml(project.type)} · ${project.capacityKw} kW<br/>${escapeHtml(project.status)}`
      );
      marker.on("click", () => selectRef.current?.(project));
      marker.addTo(layer);
      bounds.push([project.lat, project.lng]);
    });
    if (bounds.length) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 9 });
    return () => {
      layer.remove();
    };
  }, [projects]);

  return <div ref={node} className="h-[420px] overflow-hidden rounded-card" />;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
