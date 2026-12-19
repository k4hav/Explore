// Trip planning helpers for Explore Bihar.
// Everything here is pure logic with no React, so it is easy to test.
//
// IMPORTANT: distances are ESTIMATES. We use straight-line distance between
// destination coordinates multiplied by a road factor, then divide by an
// average speed. Real routes and times vary, so the UI labels them "approx".

export const ROAD_FACTOR = 1.3; // roads are longer than a straight line
export const AVG_SPEED_KMH = 45; // average speed on Bihar roads incl. traffic
export const VISIT_HOURS = 2.5; // time spent at each stop
export const MAX_GOOGLE_STOPS = 11; // Google Maps directions link: origin + 9 waypoints + destination

const toRad = (d) => (d * Math.PI) / 180;

/** Straight-line distance in km between two [lat, lng] points. */
export function haversineKm([lat1, lon1], [lat2, lon2]) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Estimated road distance in km. */
export const roadKm = (a, b) => haversineKm(a, b) * ROAD_FACTOR;

/** Estimated driving time in hours for a road distance in km. */
export const driveHours = (km) => km / AVG_SPEED_KMH;

/** Total estimated road km for a list of place names visited in order. */
export function pathKm(names, coords) {
  let total = 0;
  for (let i = 1; i < names.length; i++) {
    total += roadKm(coords[names[i - 1]], coords[names[i]]);
  }
  return total;
}

/**
 * Re-order stops to keep the trip short.
 * The start stop stays first. Uses nearest-neighbour, then 2-opt to improve it.
 * With the 15 destinations in this app this is instant.
 */
export function optimiseOrder(names, coords, startName) {
  if (names.length < 3) {
    return startName && names.includes(startName)
      ? [startName, ...names.filter((n) => n !== startName)]
      : [...names];
  }
  const start = names.includes(startName) ? startName : names[0];
  const left = names.filter((n) => n !== start);
  let route = [start];
  while (left.length) {
    const last = route[route.length - 1];
    let best = 0;
    for (let i = 1; i < left.length; i++) {
      if (
        haversineKm(coords[last], coords[left[i]]) <
        haversineKm(coords[last], coords[left[best]])
      ) {
        best = i;
      }
    }
    route.push(left.splice(best, 1)[0]);
  }

  // 2-opt for an open path with a fixed first stop.
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 1; i < route.length - 1; i++) {
      for (let j = i + 1; j < route.length; j++) {
        const candidate = [
          ...route.slice(0, i),
          ...route.slice(i, j + 1).reverse(),
          ...route.slice(j + 1),
        ];
        if (pathKm(candidate, coords) + 1e-9 < pathKm(route, coords)) {
          route = candidate;
          improved = true;
        }
      }
    }
  }
  return route;
}

/**
 * Split an ordered list of stops into days.
 * A new day starts when driving or total hours would go over the daily limit.
 * The drive to a stop is counted on the day you arrive there.
 */
export function splitIntoDays(
  names,
  coords,
  { maxDriveHours = 5, dayHours = 10, visitHours = VISIT_HOURS } = {}
) {
  const days = [];
  let day = null;
  names.forEach((name, i) => {
    const legKm = i === 0 ? 0 : roadKm(coords[names[i - 1]], coords[name]);
    const legHours = driveHours(legKm);
    const needsNewDay =
      !day ||
      day.driveHours + legHours > maxDriveHours ||
      day.totalHours + legHours + visitHours > dayHours;
    if (needsNewDay && day && day.stops.length > 0) {
      days.push(day);
      day = null;
    }
    if (!day) day = { stops: [], km: 0, driveHours: 0, totalHours: 0 };
    day.stops.push({ name, legKm, legHours });
    day.km += legKm;
    day.driveHours += legHours;
    day.totalHours += legHours + visitHours;
  });
  if (day) days.push(day);
  return days;
}

/** Closest destinations to a place, within maxKm (straight line). */
export function nearbyPlaces(name, coords, { limit = 3, maxKm = 150 } = {}) {
  if (!coords[name]) return [];
  return Object.keys(coords)
    .filter((n) => n !== name)
    .map((n) => ({ name: n, km: haversineKm(coords[name], coords[n]) }))
    .filter((p) => p.km <= maxKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}

/** Format hours like "2 h 30 min". */
export function formatHours(h) {
  const totalMin = Math.round(h * 60);
  const hh = Math.floor(totalMin / 60);
  const mm = totalMin % 60;
  if (hh === 0) return `${mm} min`;
  if (mm === 0) return `${hh} h`;
  return `${hh} h ${mm} min`;
}

/** Google Maps directions link for an ordered trip. Returns null for fewer than 2 stops. */
export function googleDirectionsUrl(names, coords) {
  const stops = names.slice(0, MAX_GOOGLE_STOPS).map((n) => coords[n]);
  if (stops.length < 2) return null;
  const pt = (c) => `${c[0]},${c[1]}`;
  const params = new URLSearchParams({
    api: "1",
    origin: pt(stops[0]),
    destination: pt(stops[stops.length - 1]),
    travelmode: "driving",
  });
  if (stops.length > 2) {
    params.set("waypoints", stops.slice(1, -1).map(pt).join("|"));
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** Share link helpers: the trip lives in the URL hash as #trip=Name~Name~Name */
export const encodeTrip = (names) => encodeURIComponent(names.join("~"));

export function decodeTrip(raw, validNames) {
  if (!raw) return [];
  let text = raw;
  try {
    text = decodeURIComponent(raw);
  } catch {
    /* keep raw text */
  }
  const seen = new Set();
  return text
    .split("~")
    .map((s) => s.trim())
    .filter((n) => validNames.includes(n) && !seen.has(n) && seen.add(n));
}

export function tripFromHash(hash, validNames) {
  const m = /[#&]trip=([^&]*)/.exec(hash || "");
  return m ? decodeTrip(m[1], validNames) : [];
}
