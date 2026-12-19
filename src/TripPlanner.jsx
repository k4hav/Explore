import { useMemo, useState } from "react";
import {
  MAX_GOOGLE_STOPS,
  encodeTrip,
  formatHours,
  googleDirectionsUrl,
  optimiseOrder,
  pathKm,
  splitIntoDays,
  driveHours,
} from "./planner.js";

const PRESETS = [
  {
    label: "Buddhist circuit",
    stops: ["Bodh Gaya", "Rajgir", "Nalanda University", "Vaishali", "Kesaria Stupa"],
  },
  {
    label: "Nalanda, Rajgir and Pawapuri",
    stops: ["Nalanda University", "Rajgir", "Pawapuri"],
  },
  {
    label: "Patna heritage day",
    stops: ["Bihar Museum", "Patna", "Patna Sahib"],
  },
  {
    label: "Ancient caves and Bodh Gaya",
    stops: ["Barabar Caves", "Bodh Gaya", "Rajgir"],
  },
];

const PACES = [
  { id: "relaxed", label: "Relaxed (up to 4 h driving a day)", maxDriveHours: 4, dayHours: 9 },
  { id: "balanced", label: "Balanced (up to 5 h driving a day)", maxDriveHours: 5, dayHours: 10 },
  { id: "packed", label: "Packed (up to 7 h driving a day)", maxDriveHours: 7, dayHours: 12 },
];

/**
 * Trip planner: build a list of stops, optimise the order, and see the
 * estimated distance, driving time and a day-by-day plan.
 */
export default function TripPlanner({
  trip,
  setTrip,
  allNames,
  coords,
  onOpen,
  onApplyToCalculator,
}) {
  const [pace, setPace] = useState("balanced");
  const [startName, setStartName] = useState("");
  const [note, setNote] = useState("");

  const paceCfg = PACES.find((p) => p.id === pace) || PACES[1];
  const available = allNames.filter((n) => !trip.includes(n));
  const start = trip.includes(startName) ? startName : trip[0] || "";

  const days = useMemo(
    () => splitIntoDays(trip, coords, paceCfg),
    [trip, coords, paceCfg]
  );
  const totalKm = useMemo(() => pathKm(trip, coords), [trip, coords]);
  const totalDrive = driveHours(totalKm);
  const directionsUrl = googleDirectionsUrl(trip, coords);

  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= trip.length) return;
    const next = [...trip];
    [next[i], next[j]] = [next[j], next[i]];
    setTrip(next);
    setNote("");
  };

  const remove = (name) => {
    setTrip(trip.filter((n) => n !== name));
    setNote("");
  };

  function optimise() {
    const before = pathKm(trip, coords);
    const next = optimiseOrder(trip, coords, start);
    const after = pathKm(next, coords);
    setTrip(next);
    const saved = Math.round(before - after);
    setNote(
      saved > 1
        ? `Route re-ordered. About ${saved} km shorter than before.`
        : "Your order is already close to the shortest route."
    );
  }

  async function copyLink() {
    const url = `${window.location.origin}${window.location.pathname}#trip=${encodeTrip(trip)}`;
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied. Anyone who opens it sees this trip.");
    } catch {
      setNote(`Copy this link: ${url}`);
    }
  }

  function applyToCalculator() {
    const dayCount = Math.max(1, days.length);
    onApplyToCalculator({ days: dayCount });
    setNote(`Cost calculator set to ${dayCount} day${dayCount > 1 ? "s" : ""}. Add your prices there.`);
  }

  return (
    <div className="trip">
      <div className="trip-top">
        <div className="trip-add">
          <label>
            Add a destination
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  setTrip([...trip, e.target.value]);
                  setNote("");
                }
              }}
              disabled={available.length === 0}
            >
              <option value="">
                {available.length === 0 ? "All destinations added" : "Choose a destination..."}
              </option>
              {available.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            Pace
            <select value={pace} onChange={(e) => setPace(e.target.value)}>
              {PACES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="trip-presets">
          <span className="muted">Quick start:</span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="chip"
              onClick={() => {
                setTrip(p.stops);
                setNote("");
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {trip.length === 0 ? (
        <p className="trip-empty">
          Your trip is empty. Pick a quick start above, use the map pins, or press
          "+ Add to trip" on any destination card.
        </p>
      ) : (
        <div className="trip-body">
          <ol className="trip-stops">
            {trip.map((name, i) => (
              <li key={name}>
                <span className="trip-num">{i + 1}</span>
                <button type="button" className="trip-name" onClick={() => onOpen(name)}>
                  {name}
                </button>
                <span className="trip-ctrls">
                  <button
                    type="button"
                    aria-label={`Move ${name} up`}
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${name} down`}
                    onClick={() => move(i, 1)}
                    disabled={i === trip.length - 1}
                  >
                    ▼
                  </button>
                  <button type="button" aria-label={`Remove ${name}`} onClick={() => remove(name)}>
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ol>

          <div className="trip-summary">
            <h3>Trip summary</h3>
            <div className="trip-figures">
              <div>
                <strong>{trip.length}</strong>
                <span>stops</span>
              </div>
              <div>
                <strong>~{Math.round(totalKm)} km</strong>
                <span>by road</span>
              </div>
              <div>
                <strong>~{formatHours(totalDrive)}</strong>
                <span>driving</span>
              </div>
              <div>
                <strong>{Math.max(1, days.length)}</strong>
                <span>{days.length > 1 ? "days" : "day"}</span>
              </div>
            </div>

            {trip.length >= 3 && (
              <label className="trip-start">
                Start from
                <select value={start} onChange={(e) => setStartName(e.target.value)}>
                  {trip.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <div className="actions">
              {trip.length >= 2 && (
                <button type="button" className="button" onClick={optimise}>
                  ⚡ Optimise route
                </button>
              )}
              {directionsUrl && (
                <a
                  className="button secondary"
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              )}
              <button type="button" className="button secondary" onClick={copyLink}>
                Copy share link
              </button>
              <button type="button" className="button secondary" onClick={applyToCalculator}>
                Use in cost calculator
              </button>
              <button
                type="button"
                className="button secondary"
                onClick={() => {
                  setTrip([]);
                  setNote("");
                }}
              >
                Clear
              </button>
            </div>
            <p role="status" aria-live="polite" className="muted trip-note">
              {note}
            </p>
            {trip.length > MAX_GOOGLE_STOPS && (
              <p className="muted trip-note">
                Google Maps accepts at most {MAX_GOOGLE_STOPS} stops in one link, so the link
                covers the first {MAX_GOOGLE_STOPS}.
              </p>
            )}
          </div>
        </div>
      )}

      {days.length > 0 && (
        <div className="trip-days">
          <h3>Day by day plan</h3>
          <div className="trip-day-grid">
            {days.map((d, i) => (
              <div className="trip-day" key={i}>
                <h4>
                  Day {i + 1}
                  <span>
                    ~{Math.round(d.km)} km · ~{formatHours(d.driveHours)} driving
                  </span>
                </h4>
                <ul>
                  {d.stops.map((s, k) => (
                    <li key={s.name}>
                      {s.legKm > 0 && (
                        <span className="trip-leg">
                          {k === 0 ? "Morning drive" : "Drive"}: ~{Math.round(s.legKm)} km, ~
                          {formatHours(s.legHours)}
                        </span>
                      )}
                      <strong>{s.name}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="muted trip-disclaimer">
        Distances are estimates: straight-line distance × 1.3 for roads, at about 45 km/h, with
        about 2.5 hours at each stop. Real routes and times vary with roads and traffic, so
        check the route in Google Maps before you travel.
      </p>
    </div>
  );
}
