import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY_COLORS } from "./data.js";

function pinIcon(color, number) {
  const label = number ? String(number) : "";
  return L.divIcon({
    className: "bm-pin-wrap",
    html: `<span class="bm-pin${number ? " bm-pin-on" : ""}" style="--pin:${color}">${label}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
  });
}

function buildPopup(name, type, inTrip, handlers) {
  const box = document.createElement("div");
  box.className = "bm-popup";

  const title = document.createElement("strong");
  title.textContent = name;
  const tag = document.createElement("span");
  tag.textContent = type;
  tag.style.color = CATEGORY_COLORS[type] || "inherit";

  const row = document.createElement("div");
  row.className = "bm-popup-actions";

  const open = document.createElement("button");
  open.type = "button";
  open.textContent = "Details";
  open.addEventListener("click", () => handlers.current.onOpen(name));

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = inTrip ? "bm-on" : "";
  toggle.textContent = inTrip ? "✓ In my trip (remove)" : "+ Add to my trip";
  toggle.addEventListener("click", () => handlers.current.onToggleTrip(name));

  row.append(open, toggle);
  box.append(title, tag, row);
  return box;
}

/**
 * Interactive map of every destination.
 * - pins are coloured by category
 * - pins in your trip show their visiting number and are joined by a dashed route
 * Plain Leaflet is used (no react-leaflet) to stay light and React 19 friendly.
 */
export default function BiharMap({ places, coords, trip, onOpen, onToggleTrip }) {
  const hostRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const lineRef = useRef(null);
  const prevTripLen = useRef(0);
  // Always call the latest callbacks without rebuilding the markers.
  const handlers = useRef({ onOpen, onToggleTrip });
  useEffect(() => {
    handlers.current = { onOpen, onToggleTrip };
  });

  // Create the map and the markers once.
  useEffect(() => {
    const map = L.map(hostRef.current, {
      scrollWheelZoom: false, // so the page can still scroll past the map
      zoomControl: true,
    }).setView([25.6, 85.5], 7);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const markers = {};
    places.forEach(([name, type]) => {
      const marker = L.marker(coords[name], {
        icon: pinIcon(CATEGORY_COLORS[type] || "#0f4c81", 0),
        title: name,
        keyboard: true,
        alt: name,
      }).addTo(map);
      marker.bindPopup(buildPopup(name, type, false, handlers));
      markers[name] = marker;
    });

    const bounds = L.latLngBounds(places.map(([n]) => coords[n]));
    map.fitBounds(bounds, { padding: [30, 30] });

    mapRef.current = map;
    markersRef.current = markers;
    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      lineRef.current = null;
    };
    // places and coords are constants, so this runs once.
    // eslint-disable-next-line
  }, []);

  // Update pin numbers, popups and the route line when the trip changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    places.forEach(([name, type]) => {
      const marker = markersRef.current[name];
      if (!marker) return;
      const idx = trip.indexOf(name);
      marker.setIcon(pinIcon(CATEGORY_COLORS[type] || "#0f4c81", idx + 1));
      marker.setPopupContent(buildPopup(name, type, idx !== -1, handlers));
      marker.setZIndexOffset(idx !== -1 ? 500 : 0);
    });

    if (lineRef.current) {
      lineRef.current.remove();
      lineRef.current = null;
    }
    if (trip.length >= 2) {
      const pts = trip.map((n) => coords[n]);
      lineRef.current = L.polyline(pts, {
        color: "#e8832a",
        weight: 4,
        opacity: 0.9,
        dashArray: "8 8",
      }).addTo(map);
      // Zoom to the trip only when stops are added or re-ordered, not on first load.
      if (prevTripLen.current !== trip.length || prevTripLen.current === 0) {
        map.fitBounds(lineRef.current.getBounds(), { padding: [50, 50], maxZoom: 10 });
      }
    }
    prevTripLen.current = trip.length;
  }, [trip, places, coords]);

  return (
    <div>
      <div
        ref={hostRef}
        className="bihar-map"
        role="region"
        aria-label="Map of Bihar destinations"
      />
      <ul className="bm-legend" aria-label="Map legend">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <li key={cat}>
            <span className="bm-dot" style={{ background: color }} />
            {cat}
          </li>
        ))}
        <li>
          <span className="bm-dot bm-dot-trip" />
          Numbered pin = stop in your trip
        </li>
      </ul>
    </div>
  );
}
