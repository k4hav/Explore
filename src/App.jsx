import { useEffect, useRef, useState } from "react";
import "./features.css";
import BiharMap from "./BiharMap.jsx";
import TripPlanner from "./TripPlanner.jsx";
import { places, placeDetails, categories, coords } from "./data.js";
import {
  driveHours,
  formatHours,
  haversineKm,
  nearbyPlaces,
  optimiseOrder,
  pathKm,
  roadKm,
  splitIntoDays,
  tripFromHash,
} from "./planner.js";

const placeNames = places.map(([n]) => n);

const weatherText = (code) => {
  if (code === 0) return "Clear";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code >= 95) return "Thunderstorm";
  return "Mixed";
};

const weatherIcon = (code) => {
  if (code === 0) return "☀️";
  if (code <= 2) return "⛅";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 95) return "⛈️";
  return "🌤️";
};

function dayStatus(w, i) {
  const code = w.weather_code[i];
  const rain = w.precipitation_probability_max[i] ?? 0;
  const tmax = w.temperature_2m_max[i];
  const gust = w.wind_gusts_10m_max[i] ?? 0;
  if (code >= 95 || code === 65 || code === 67 || code === 82) {
    return { level: 2, label: "Avoid", note: "Storm or heavy rain" };
  }
  if (rain >= 70) return { level: 1, label: "Caution", note: "High rain chance" };
  if (tmax >= 40) return { level: 1, label: "Caution", note: "Very hot" };
  if (code === 45 || code === 48) return { level: 1, label: "Caution", note: "Fog" };
  if (gust >= 50) return { level: 1, label: "Caution", note: "Strong wind" };
  return { level: 0, label: "Good", note: "Fine for travel" };
}

function placeStatus(w) {
  let worst = { level: 0, label: "Good", note: "Fine for travel" };
  w.time.forEach((_, i) => {
    const d = dayStatus(w, i);
    if (d.level > worst.level) worst = d;
  });
  return worst;
}

const dayName = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

function ForecastRow({ w }) {
  return (
    <div className="forecast">
      {w.time.map((t, i) => {
        const st = dayStatus(w, i);
        return (
          <div className={`fday lvl${st.level}`} key={t}>
            <strong>{dayName(t)}</strong>
            <span className="ficon">{weatherIcon(w.weather_code[i])}</span>
            <span>{weatherText(w.weather_code[i])}</span>
            <span>
              {Math.round(w.temperature_2m_max[i])}° / {Math.round(w.temperature_2m_min[i])}°C
            </span>
            <span>Rain {w.precipitation_probability_max[i] ?? 0}%</span>
            <span className="fbadge">{st.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function TripCalculator() {
  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem("bihar-calc")) || {};
    } catch {
      return {};
    }
  })();
  const [f, setF] = useState({
    people: 2,
    days: 3,
    rooms: 1,
    hotel: "",
    vans: 1,
    van: "",
    food: "",
    entry: "",
    other: "",
    ...saved,
  });

  useEffect(() => {
    localStorage.setItem("bihar-calc", JSON.stringify(f));
  }, [f]);

  const n = (v) => Math.max(0, Number(v) || 0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const nights = Math.max(1, n(f.days) - 1);
  const hotelTotal = n(f.hotel) * n(f.rooms) * nights;
  const vanTotal = n(f.van) * n(f.vans) * n(f.days);
  const foodTotal = n(f.food) * n(f.people) * n(f.days);
  const entryTotal = n(f.entry) * n(f.people);
  const total = hotelTotal + vanTotal + foodTotal + entryTotal + n(f.other);
  const money = (v) => "₹" + Math.round(v).toLocaleString("en-IN");

  const fields = [
    ["people", "People"],
    ["days", "Days"],
    ["rooms", "Rooms"],
    ["hotel", "Hotel price per room / night (₹)"],
    ["vans", "Number of vans / taxis"],
    ["van", "Van price per day (₹)"],
    ["food", "Food per person / day (₹)"],
    ["entry", "Entry tickets per person, total trip (₹)"],
    ["other", "Other costs, total (₹)"],
  ];

  return (
    <div className="calc">
      <div className="calc-form">
        {fields.map(([k, label]) => (
          <label key={k}>
            {label}
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={f[k]}
              placeholder="0"
              onChange={set(k)}
            />
          </label>
        ))}
      </div>
      <div className="calc-result">
        <h3>Estimated trip cost</h3>
        <p>Hotel ({nights} nights): <strong>{money(hotelTotal)}</strong></p>
        <p>Tourist van ({n(f.days)} days): <strong>{money(vanTotal)}</strong></p>
        <p>Food: <strong>{money(foodTotal)}</strong></p>
        <p>Entry tickets: <strong>{money(entryTotal)}</strong></p>
        <p>Other: <strong>{money(n(f.other))}</strong></p>
        <p className="total">Total: {money(total)}</p>
        <p>Per person: <strong>{money(n(f.people) ? total / n(f.people) : 0)}</strong></p>
        <p className="muted">
          Enter the latest prices you get from the hotel or van owner. Your numbers are saved in this browser.
        </p>
      </div>
    </div>
  );
}

// Other names people use for each destination. Longest match wins, so
// "patna sahib" is found before "patna".
const ALIASES = {
  "bodhgaya": "Bodh Gaya",
  "mahabodhi": "Bodh Gaya",
  "bodhi tree": "Bodh Gaya",
  "nalanda": "Nalanda University",
  "rajagriha": "Rajgir",
  "gridhakuta": "Rajgir",
  "vishwa shanti stupa": "Rajgir",
  "takht": "Patna Sahib",
  "gurdwara": "Patna Sahib",
  "didarganj": "Bihar Museum",
  "golghar": "Patna",
  "kumrahar": "Patna",
  "pataliputra": "Patna",
  "valmiki": "Valmiki National Park",
  "valmiki tiger reserve": "Valmiki National Park",
  "jal mandir": "Pawapuri",
  "kesaria": "Kesaria Stupa",
  "barabar": "Barabar Caves",
  "rohtas": "Rohtas Fort",
  "rohtasgarh": "Rohtas Fort",
  "kakolat": "Kakolat Waterfall",
  "mundeshwari": "Mundeshwari Temple",
};

// Find destinations mentioned in a question, in the order they were written.
function findPlaces(text) {
  let t = " " + text.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
  const keys = [...placeNames.map((n) => n.toLowerCase()), ...Object.keys(ALIASES)].sort(
    (a, b) => b.length - a.length
  );
  const found = [];
  for (const k of keys) {
    const needle = " " + k + " ";
    const idx = t.indexOf(needle);
    if (idx === -1) continue;
    const name = ALIASES[k] || placeNames.find((n) => n.toLowerCase() === k);
    if (name && !found.some((f) => f.name === name)) found.push({ name, idx });
    t = t.slice(0, idx) + " ".repeat(needle.length) + t.slice(idx + needle.length);
  }
  return found.sort((a, b) => a.idx - b.idx).map((f) => f.name);
}

const CATEGORY_WORDS = {
  historical: "Historical Places",
  history: "Historical Places",
  ancient: "Historical Places",
  religious: "Religious Places",
  temple: "Religious Places",
  temples: "Religious Places",
  pilgrim: "Religious Places",
  pilgrimage: "Religious Places",
  wildlife: "Nature and Wildlife",
  nature: "Nature and Wildlife",
  waterfall: "Adventure Tourism",
  waterfalls: "Adventure Tourism",
  adventure: "Adventure Tourism",
  museum: "Museums and Culture",
  museums: "Museums and Culture",
  culture: "Museums and Culture",
};

// Returns { text, add? }. "add" is a list of places the chat can add to the trip.
function answerQuestion(q) {
  const lower = q.toLowerCase();
  const words = new Set(lower.match(/[a-z]+/g) || []);
  const has = (...w) => w.some((x) => (x.includes(" ") ? lower.includes(x) : words.has(x)));
  const hits = findPlaces(q);
  const km = (n) => Math.round(n);

  // 1. Distance and travel time
  if ((hits.length >= 2 && has("far", "distance", "km", "kilometres", "kilometers", "between")) ||
      (hits.length === 1 && has("far", "distance"))) {
    const [a, b] = hits.length >= 2 ? [hits[0], hits[1]] : ["Patna", hits[0]];
    if (a === b) {
      return { text: "Patna is the usual starting point. Ask about another destination, for example: How far is Rajgir from Patna?" };
    }
    const road = roadKm(coords[a], coords[b]);
    const straight = haversineKm(coords[a], coords[b]);
    return {
      text: `${a} to ${b}: about ${km(road)} km by road (${km(straight)} km in a straight line), roughly ${formatHours(driveHours(road))} of driving. These are estimates from map coordinates, so check Google Maps for the live route.`,
    };
  }

  // 2. Trip planning
  if (has("plan", "itinerary", "trip", "route", "tour", "schedule")) {
    if (hits.length >= 2) {
      const order = optimiseOrder(hits, coords, hits[0]);
      const total = pathKm(order, coords);
      const days = splitIntoDays(order, coords, { maxDriveHours: 5, dayHours: 10 });
      return {
        text: `Suggested order: ${order.join(" → ")}. About ${km(total)} km and ${formatHours(driveHours(total))} of driving in total, which fits ${days.length} day${days.length > 1 ? "s" : ""} at a balanced pace. These are estimates.`,
        add: order,
      };
    }
    if (hits.length === 1) {
      const near = nearbyPlaces(hits[0], coords, { limit: 3, maxKm: 150 });
      return {
        text: near.length
          ? `Good idea. ${hits[0]} goes well with ${near.map((p) => p.name).join(", ")}. Add them in the Trip Planner and press Optimise route to get the order, distance and days.`
          : `Add ${hits[0]} in the Trip Planner, then add other stops and press Optimise route.`,
        add: [hits[0], ...near.map((p) => p.name)],
      };
    }
    return {
      text: "Use the Trip Planner section: add destinations, press Optimise route, and it gives the order, distance, driving time and a day-by-day plan. You can also ask me, for example: Plan a trip to Rajgir, Nalanda and Bodh Gaya.",
    };
  }

  // 3. What is near a place
  if (has("near", "nearby", "around", "close", "nearest") && hits.length === 1) {
    const near = nearbyPlaces(hits[0], coords, { limit: 4, maxKm: 150 });
    return {
      text: near.length
        ? `Near ${hits[0]}: ${near.map((p) => `${p.name} (about ${km(p.km * 1.3)} km by road)`).join(", ")}.`
        : `No other destination in this guide is within about 150 km of ${hits[0]}.`,
    };
  }
  if (has("near me", "nearest to me", "close to me")) {
    return { text: "Press the Near me button in the Destinations section. It sorts the places by distance from your location. Your location stays in your browser." };
  }

  // 4. Tickets and timings for a place, then general costs
  if (hits.length && has("ticket", "tickets", "entry", "fee", "fees", "timing", "timings", "hours", "open", "closed")) {
    return { text: `Entry fees and opening hours at ${hits[0]} can change. Please check the official Bihar Tourism website (tourism.bihar.gov.in) before you go.` };
  }
  if (has("price", "prices", "cost", "budget", "rate", "rates", "van", "taxi", "hotel", "hotels", "cheap", "expensive")) {
    return { text: "Use the Trip Cost Calculator section on this page. Enter the hotel and van rates you get from the owner, and it gives the total and the cost per person. The Trip Planner can set the number of days for you." };
  }

  // 5. Best season and weather
  if (has("best time", "when to visit", "season", "month", "months")) {
    return { text: "Bihar is generally most comfortable from October to March. Summers can pass 40°C and the monsoon brings heavy rain, so check the live 5-day forecast in the Travel Weather section before you go." };
  }
  if (has("weather", "rain", "safe", "temperature", "forecast", "hot", "cold", "fog")) {
    return {
      text: hits.length
        ? `Open ${hits[0]} and scroll to the 5-day forecast, or check the Travel Weather section. It marks each place Good, Caution or Avoid.`
        : "See the Travel Weather section. It shows a 5-day forecast for every destination and marks each one Good, Caution or Avoid.",
    };
  }

  // 6. A specific place
  if (hits.length) {
    const d = placeDetails[hits[0]];
    if (has("visit", "see", "explore", "attraction", "attractions", "things", "places", "highlights")) {
      return { text: `At ${hits[0]} you can see: ${d.attractions.join(", ")}.` };
    }
    if (has("where", "location", "reach", "map", "directions", "address")) {
      return { text: `Find ${hits[0]} on the Map section, or open it and use the Location box to get directions on Google Maps.` };
    }
    return { text: `${d.description} ${d.famous}` };
  }

  // 7. A category
  const key = Object.keys(CATEGORY_WORDS).find((k) => words.has(k));
  if (key) {
    const list = places.filter(([, t]) => t === CATEGORY_WORDS[key]).map(([n]) => n);
    return { text: `${CATEGORY_WORDS[key]} in this guide: ${list.join(", ")}.` };
  }

  if (words.has("bihar")) {
    return { text: `Bihar is a centre of Buddhism and Jainism, home to the ancient universities of Nalanda and Vikramshila, and also has wildlife, waterfalls, forts, museums and Sikh heritage. This guide covers ${places.length} destinations. Ask about any of them.` };
  }
  if (has("hello", "hi", "hey", "namaste")) {
    return { text: "Namaste! Ask me about any Bihar destination, how far places are, what is nearby, or ask me to plan a short trip." };
  }
  return {
    text: "I can answer from the destinations on this site. Try: What is Bodh Gaya famous for? How far is Rajgir from Patna? What is near Vaishali? Plan a trip to Rajgir, Nalanda and Bodh Gaya.",
  };
}

const CHAT_SUGGESTIONS = [
  "What is Bodh Gaya famous for?",
  "How far is Rajgir from Patna?",
  "What is near Vaishali?",
  "Plan a trip to Rajgir, Nalanda and Bodh Gaya",
];

function AskBihar({ onAddToTrip }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Namaste! Ask me about Bihar destinations, distances, nearby places, or ask me to plan a short trip." },
  ]);
  const [input, setInput] = useState("");

  function ask(q) {
    const clean = q.trim();
    if (!clean) return;
    const reply = answerQuestion(clean);
    setMessages((m) => [...m, { from: "me", text: clean }, { from: "bot", ...reply }]);
    setInput("");
  }

  function send(e) {
    e.preventDefault();
    ask(input);
  }

  return (
    <div className="chat">
      <div className="chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`bubble ${m.from}`}>
            {m.text}
            {m.add && (
              <button
                type="button"
                className="button bubble-action"
                onClick={() => onAddToTrip(m.add)}
              >
                Add these {m.add.length} places to my trip
              </button>
            )}
          </p>
        ))}
      </div>
      <div className="trip-presets" style={{ marginBottom: 12 }}>
        {CHAT_SUGGESTIONS.map((s) => (
          <button key={s} type="button" className="chip" onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>
      <form onSubmit={send} className="chat-form">
        <input
          aria-label="Ask a question"
          placeholder="Ask about a place, distance, what is nearby, or plan a trip..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="button">Ask</button>
      </form>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);
  const [calcKey, setCalcKey] = useState(0);
  const [userPos, setUserPos] = useState(null);
  const [nearMe, setNearMe] = useState(false);
  const [geoMsg, setGeoMsg] = useState("");
  const dialogRef = useRef(null);

  // The trip lives in state, is saved in this browser, and can come from a share link (#trip=...).
  const [trip, setTrip] = useState(() => {
    const fromLink = tripFromHash(window.location.hash, placeNames);
    if (fromLink.length) return fromLink;
    try {
      const saved = JSON.parse(localStorage.getItem("bihar-trip"));
      if (Array.isArray(saved)) return saved.filter((n) => placeNames.includes(n));
    } catch {
      /* ignore broken saved data */
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem("bihar-trip", JSON.stringify(trip));
    } catch {
      /* storage may be blocked */
    }
  }, [trip]);

  // Opened from a share link: jump to the planner.
  useEffect(() => {
    if (tripFromHash(window.location.hash, placeNames).length) {
      setTimeout(() => document.getElementById("trip")?.scrollIntoView(), 300);
    }
  }, []);

  // Escape closes the destination window wherever the focus is.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
        setShareMessage("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  // When another destination is opened from inside the window, start at the top.
  useEffect(() => {
    dialogRef.current?.scrollTo?.(0, 0);
  }, [selected?.name]);

  useEffect(() => {
    const list = places.map(([n]) => coords[n]);
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      list.map((c) => c[0]).join(",") +
      "&longitude=" +
      list.map((c) => c[1]).join(",") +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_gusts_10m_max&timezone=Asia%2FKolkata&forecast_days=5";
    fetch(url)
      .then((r) => r.json())
      .then((data) => setWeather(Array.isArray(data) ? data.map((d) => d.daily) : null))
      .catch(() => setWeatherError(true));
  }, []);

  async function shareDestination() {
    if (!selected) return;

    setShareMessage("");

    const message = `Explore ${selected.name}, Bihar, India.`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: selected.name,
          text: message,
        });

        setShareMessage("Sharing completed.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);

        setShareMessage("Destination name copied. Paste it into a message.");
      } else {
        setShareMessage(`Copy this text: ${message}`);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setShareMessage(`Sharing is unavailable. Copy this text: ${message}`);
      }
    }
  }

  const typeOf = (name) => places.find(([n]) => n === name)?.[1] || "";
  const openPlace = (name) => {
    setShareMessage("");
    setSelected({ name, type: typeOf(name) });
  };
  const toggleTrip = (name) =>
    setTrip((t) => (t.includes(name) ? t.filter((n) => n !== name) : [...t, name]));
  const addManyToTrip = (names) => {
    setTrip((t) => [...t, ...names.filter((n) => !t.includes(n))]);
    document.getElementById("trip")?.scrollIntoView({ behavior: "smooth" });
  };

  function applyToCalculator({ days }) {
    try {
      const saved = JSON.parse(localStorage.getItem("bihar-calc")) || {};
      localStorage.setItem("bihar-calc", JSON.stringify({ ...saved, days }));
    } catch {
      /* storage may be blocked */
    }
    setCalcKey((k) => k + 1); // remount the calculator so it reads the new days
    document.getElementById("plan")?.scrollIntoView({ behavior: "smooth" });
  }

  function toggleNearMe() {
    if (nearMe) {
      setNearMe(false);
      setGeoMsg("");
      return;
    }
    if (!navigator.geolocation) {
      setGeoMsg("Your browser cannot share its location.");
      return;
    }
    setGeoMsg("Finding your location...");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setUserPos([p.coords.latitude, p.coords.longitude]);
        setNearMe(true);
        setGeoMsg("Sorted by distance from you. Your location stays in your browser.");
      },
      () => setGeoMsg("Could not get your location. Allow location access and try again."),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  const filtered = places
    .filter(([name, type]) => {
      return (
        name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || type === category)
      );
    })
    .sort((a, b) =>
      nearMe && userPos
        ? haversineKm(userPos, coords[a[0]]) - haversineKm(userPos, coords[b[0]])
        : 0
    );

  const nearby = selected ? nearbyPlaces(selected.name, coords, { limit: 3, maxKm: 150 }) : [];

  return (
    <div className={`tourism ${darkMode ? "dark" : ""}`}>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap");
        .tourism {
          --primary: #0f4c81;
          --primary-dark: #0b2f52;
          --accent: #e8832a;
          --bg: #f5f8fc;
          --card: #ffffff;
          --text: #1b2b3a;
          --muted: #5f7184;
          --line: #e1e8f0;
          --shadow: 0 10px 30px rgba(11, 47, 82, 0.08);
        }
        .tourism.dark {
          --primary: #7fbcf0;
          --primary-dark: #07182b;
          --bg: #0e1824;
          --card: #172536;
          --text: #e7eef8;
          --muted: #b3c1d3;
          --line: #2e4058;
          --shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
          color-scheme: dark;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        #root { max-width: none; margin: 0; padding: 0; width: 100%; }
        .tourism {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: "Poppins", "Segoe UI", Arial, sans-serif;
          text-align: left;
          line-height: 1.65;
        }
        .tourism h1, .tourism h2, .tourism h3, .tourism h4 { line-height: 1.25; }
        .tourism a { color: inherit; }
        .tourism section[id] { scroll-margin-top: 80px; }

        .tourism header {
          position: sticky;
          top: 0;
          z-index: 20;
          background: color-mix(in srgb, var(--card) 92%, transparent);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        .tourism nav {
          max-width: 1200px;
          margin: auto;
          padding: 12px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .tourism .brand {
          color: var(--primary);
          font-size: 22px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: 0.5px;
        }
        .tourism .brand span { color: var(--accent); }
        .tourism .links { display: flex; gap: 20px; flex-wrap: wrap; }
        .tourism .links a {
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          padding: 4px 0;
          border-bottom: 2px solid transparent;
        }
        .tourism .links a:hover { color: var(--accent); border-color: var(--accent); }

        .tourism .button {
          display: inline-block;
          background: var(--accent);
          color: #fff;
          border: none;
          border-radius: 999px;
          padding: 12px 24px;
          font: inherit;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .tourism .button:hover { transform: translateY(-2px); box-shadow: 0 8px 18px rgba(232, 131, 42, 0.35); }
        .tourism .secondary {
          background: transparent;
          color: var(--primary);
          border: 2px solid var(--primary);
          padding: 10px 22px;
        }
        .tourism .secondary:hover { box-shadow: none; background: var(--primary); color: #fff; }
        .tourism.dark .secondary:hover { color: #07182b; }

        .tourism .hero {
          position: relative;
          background:
            linear-gradient(120deg, rgba(7, 24, 43, 0.92), rgba(15, 76, 129, 0.8)),
            url("https://www.tusktravel.com/blog/wp-content/uploads/2020/01/Travel-Guide-Buddha-temple-Bodhgaya-Bihar.jpg") center / cover;
          color: #fff;
          padding: 120px 24px 90px;
        }
        .tourism .container { max-width: 1152px; margin: auto; }
        .tourism .eyebrow {
          color: #ffd27b;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 13px;
          font-weight: 600;
          margin: 0;
        }
        .tourism .hero h1 {
          font-size: clamp(36px, 6vw, 68px);
          max-width: 820px;
          color: #fff;
          margin: 16px 0;
          font-weight: 800;
        }
        .tourism .hero h1 span { color: #ffb86b; }
        .tourism .subtitle { color: #dcecff; font-size: 19px; max-width: 620px; }
        .tourism .actions { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 28px; }
        .tourism .hero .secondary { color: #fff; border-color: #fff; }
        .tourism .hero .secondary:hover { background: #fff; color: var(--primary-dark); }
        .tourism .hero-stats {
          display: flex;
          gap: 34px;
          flex-wrap: wrap;
          margin-top: 50px;
          padding-top: 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.25);
        }
        .tourism .hero-stats strong { display: block; font-size: 30px; color: #ffd27b; }
        .tourism .hero-stats span { font-size: 13px; color: #cfe3fa; }

        .tourism section.content { max-width: 1200px; margin: auto; padding: 64px 24px; }
        .tourism .section-head { text-align: center; max-width: 700px; margin: 0 auto 32px; }
        .tourism .section-head .eyebrow { color: var(--accent); }
        .tourism h2 { font-size: 32px; margin: 8px 0 10px; color: var(--text); }
        .tourism .muted { color: var(--muted); }

        .tourism .filters { display: flex; gap: 14px; flex-wrap: wrap; margin: 24px 0; }
        .tourism input, .tourism select {
          padding: 13px 16px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--card);
          color: var(--text);
          font: inherit;
          max-width: 100%;
        }
        .tourism input { flex: 1; min-width: 200px; }

        .tourism .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 24px;
        }
        .tourism article {
          background: var(--card);
          padding: 22px;
          border-radius: 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow);
          transition: transform 0.2s;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }
        .tourism article:hover { transform: translateY(-6px); }
        .tourism .card-img {
          width: calc(100% + 44px);
          height: 170px;
          object-fit: cover;
          margin: -22px -22px 16px;
          border-radius: 18px 18px 0 0;
          background: var(--line);
        }
        .tourism article h3 { font-size: 20px; margin: 10px 0 12px; }
        .tourism article button { margin-top: auto; }
        .tourism .tag {
          display: inline-block;
          color: #a74b10;
          background: #fff0df;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
        }
        .tourism.dark .tag { background: #3a2a18; color: #ffc58a; }
        .tourism .tag.lvl0 { background: #dff5e3; color: #176b2c; }
        .tourism .tag.lvl1 { background: #fff0cf; color: #8a5a00; }
        .tourism .tag.lvl2 { background: #fde0e0; color: #a11d1d; }

        .tourism .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 20px;
        }
        .tourism .feature {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 18px;
          padding: 26px;
          box-shadow: var(--shadow);
        }
        .tourism .feature .ficon-big { font-size: 34px; }
        .tourism .feature h3 { margin: 10px 0 6px; }
        .tourism .feature p { margin: 0; color: var(--muted); font-size: 14px; }

        .tourism .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 14px;
          margin-top: 22px;
        }
        .tourism .stats div {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 18px;
          text-align: center;
        }
        .tourism .stats h3 { margin: 0; font-size: 32px; color: var(--primary); }
        .tourism .stats p { margin: 4px 0 0; color: var(--muted); font-size: 14px; }

        .tourism .forecast {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 10px;
          margin: 10px 0 18px;
          width: 100%;
        }
        .tourism .fday {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 10px;
          border-radius: 12px;
          border: 1px solid var(--line);
          font-size: 13px;
          text-align: center;
        }
        .tourism .ficon { font-size: 26px; }
        .tourism .fbadge { font-weight: 700; margin-top: 4px; }
        .tourism .fday.lvl0 { background: #eaf8ed; color: #176b2c; }
        .tourism .fday.lvl1 { background: #fff6e0; color: #8a5a00; }
        .tourism .fday.lvl2 { background: #fdeaea; color: #a11d1d; }

        .tourism .calc {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 22px;
        }
        .tourism .calc-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px;
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 18px;
          padding: 24px;
          box-shadow: var(--shadow);
        }
        .tourism .calc-form label { display: grid; gap: 6px; font-weight: 500; font-size: 13px; }
        .tourism .calc-result {
          background: linear-gradient(140deg, var(--primary-dark), #0f4c81);
          color: #fff;
          border-radius: 18px;
          padding: 26px;
        }
        .tourism .calc-result h3 { margin-top: 0; }
        .tourism .calc-result p { margin: 6px 0; }
        .tourism .calc-result .muted { color: #b9d4f0; font-size: 13px; }
        .tourism .calc-result .total { font-size: 28px; font-weight: 800; color: #ffd27b; }

        .tourism .chat {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 18px;
          padding: 20px;
          box-shadow: var(--shadow);
          max-width: 820px;
          margin: auto;
        }
        .tourism .chat-log {
          max-height: 340px;
          overflow: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 14px;
        }
        .tourism .bubble { margin: 0; padding: 10px 14px; border-radius: 16px; max-width: 85%; font-size: 14px; }
        .tourism .bubble.bot { background: var(--bg); border: 1px solid var(--line); align-self: flex-start; }
        .tourism .bubble.me { background: var(--accent); color: #fff; align-self: flex-end; }
        .tourism .chat-form { display: flex; gap: 10px; }

        .tourism .about {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 34px;
          box-shadow: var(--shadow);
        }

        .tourism footer { background: var(--primary-dark); color: #cfe0f3; padding: 50px 24px 24px; }
        .tourism .footer-grid {
          max-width: 1152px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 30px;
        }
        .tourism footer h4 { color: #fff; margin: 0 0 12px; }
        .tourism footer a { display: block; text-decoration: none; margin: 6px 0; font-size: 14px; }
        .tourism footer a:hover { color: #ffd27b; }
        .tourism footer p { margin: 6px 0; font-size: 14px; }
        .tourism .copyright {
          max-width: 1152px;
          margin: 30px auto 0;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          text-align: center;
          font-size: 13px;
        }

        .tourism .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 18, 36, 0.72);
          display: grid;
          place-items: center;
          padding: 20px;
          z-index: 50;
        }
        .tourism .dialog {
          background: var(--card);
          color: var(--text);
          border-radius: 22px;
          padding: 30px;
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow: auto;
        }
        .tourism .dialog.big { max-width: 900px; position: relative; }
        .tourism .close-x {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 50%;
          background: var(--accent);
          color: #fff;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
        }
        .tourism .d-header {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          background: var(--primary-dark);
          margin-bottom: 20px;
          min-height: 160px;
        }
        .tourism .d-header img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
          opacity: 0.6;
        }
        .tourism .d-header-text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 22px 26px;
          color: #fff;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.78));
        }
        .tourism .d-header-text h2 { color: #fff; margin: 8px 0 4px; }
        .tourism .d-header-text p { margin: 0; color: #e6f1ff; }
        .tourism .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 14px;
          margin-bottom: 14px;
        }
        .tourism .info-box {
          display: flex;
          gap: 12px;
          padding: 14px;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--bg);
        }
        .tourism .info-box p { margin: 4px 0 0; font-size: 14px; }
        .tourism .info-box a, .tourism .place-card a { color: var(--primary); font-weight: 600; text-decoration: none; }
        .tourism .info-box a:hover, .tourism .place-card a:hover { text-decoration: underline; }
        .tourism .info-icon { font-size: 24px; }
        .tourism .places-title span { color: var(--accent); letter-spacing: 3px; font-size: 12px; font-weight: 700; }
        .tourism .places-title h3 { margin: 2px 0 0; }
        .tourism .places-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 14px;
          margin: 12px 0 18px;
        }
        .tourism .place-card {
          padding: 16px;
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--card);
        }
        .tourism .place-card h4 { margin: 0 0 8px; font-size: 16px; }

        .tourism button:focus-visible,
        .tourism a:focus-visible,
        .tourism input:focus-visible,
        .tourism select:focus-visible {
          outline: 3px solid #eaa52d;
          outline-offset: 3px;
        }
        @media (max-width: 700px) {
          .tourism .hero { padding: 80px 20px 60px; }
          .tourism .links { gap: 14px; }
          .tourism section.content { padding: 44px 18px; }
          .tourism select { width: 100%; }
          .tourism .d-header img { height: 220px; }
          .tourism .dialog { padding: 20px; }
        }
      `}</style>

      <header>
        <nav>
          <a href="#home" className="brand">
            EXPLORE<span>BIHAR</span>
          </a>

          <div className="links">
            <a href="#home">Home</a>
            <a href="#intro">Introduction</a>
            <a href="#destinations">Destinations</a>
            <a href="#map">Map</a>
            <a href="#trip">Trip{trip.length ? ` (${trip.length})` : ""}</a>
            <a href="#weather">Weather</a>
            <a href="#plan">Cost</a>
            <a href="#ask">Ask</a>
            <a href="#about">About</a>
          </div>

          <button
            type="button"
            className="button secondary"
            aria-pressed={darkMode}
            onClick={() => setDarkMode((current) => !current)}
          >
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container">
            <p className="eyebrow">Bihar Tourism – Explore Bihar</p>

            <h1>
              Discover the Beauty of <span>Bihar</span>
            </h1>

            <p className="subtitle">
              Ancient universities, sacred temples, wildlife and rich culture.
              Plan your trip with an interactive map, a route planner, live weather and a cost calculator.
            </p>

            <div className="actions">
              <a href="#destinations" className="button">
                Explore Destinations
              </a>

              <a href="#plan" className="button secondary">
                Plan Your Trip
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>{places.length}</strong>
                <span>Destinations</span>
              </div>
              <div>
                <strong>{categories.length - 1}</strong>
                <span>Travel categories</span>
              </div>
              <div>
                <strong>5-day</strong>
                <span>Live weather</span>
              </div>
            </div>
          </div>
        </section>

        <section id="intro" className="content">
          <div className="section-head">
            <p className="eyebrow">Introduction</p>
            <h2>Introduction to Bihar</h2>
          </div>
          <p>
            Bihar is one of India's most historically and culturally important
            states. It is a centre of Buddhism and Jainism, home to ancient
            universities such as Nalanda and Vikramshila, and also has
            wildlife, waterfalls, forts, museums and Sikh heritage.
          </p>
          <div className="stats">
            <div><h3>{places.length}</h3><p>Destinations in this guide</p></div>
            <div><h3>{categories.length - 1}</h3><p>Travel categories</p></div>
            <div><h3>5-day</h3><p>Weather forecast</p></div>
          </div>
        </section>

        <section id="destinations" className="content">
          <h2>Find your next destination</h2>

          <p className="muted">
            Search our destination collection or choose a category.
          </p>

          <div className="filters">
            <input
              type="search"
              aria-label="Search destinations"
              placeholder="Search Bodh Gaya, Rajgir, Patna..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              aria-label="Destination category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filters" style={{ margin: "0 0 12px" }}>
            <button
              type="button"
              className={`button secondary${nearMe ? " is-on" : ""}`}
              aria-pressed={nearMe}
              onClick={toggleNearMe}
            >
              {nearMe ? "📍 Near me: on" : "📍 Near me"}
            </button>
          </div>
          <p role="status" aria-live="polite" className="muted" style={{ margin: "0 0 8px" }}>
            {geoMsg}
          </p>

          <p className="muted">{filtered.length} destinations found</p>

          <div className="grid">
            {filtered.map(([name, type]) => (
              <article key={name}>
                {placeDetails[name]?.image && (
                  <img
                    className="card-img"
                    src={placeDetails[name].image}
                    alt={placeDetails[name].imageAlt || name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <span className="tag">{type}</span>

                <h3>{name}</h3>
                {nearMe && userPos && (
                  <p className="near-badge">
                    ≈ {Math.round(roadKm(userPos, coords[name]))} km from you by road
                  </p>
                )}

                <div className="card-actions">
                  <button className="button secondary" onClick={() => openPlace(name)}>
                    View destination →
                  </button>
                  <button
                    type="button"
                    className={`button${trip.includes(name) ? " is-on" : ""}`}
                    aria-pressed={trip.includes(name)}
                    onClick={() => toggleTrip(name)}
                  >
                    {trip.includes(name) ? "✓ In trip" : "+ Add to trip"}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p>No destinations match. Try a different search.</p>
          )}
        </section>

        <section className="content" id="why">
          <div className="section-head">
            <p className="eyebrow">Why Bihar?</p>
            <h2>Experience Something Special</h2>
          </div>
          <div className="features">
            <div className="feature">
              <span className="ficon-big">🏛️</span>
              <h3>Rich History</h3>
              <p>Nalanda and Vikramshila universities, Mauryan and Gupta heritage, stupas, forts and museums.</p>
            </div>
            <div className="feature">
              <span className="ficon-big">🛕</span>
              <h3>Spirituality</h3>
              <p>Buddhist, Jain, Hindu and Sikh holy places, from Mahabodhi Temple to Takht Sri Patna Sahib.</p>
            </div>
            <div className="feature">
              <span className="ficon-big">🌳</span>
              <h3>Nature</h3>
              <p>Valmiki tiger reserve, waterfalls, hills and scenic river landscapes.</p>
            </div>
            <div className="feature">
              <span className="ficon-big">🍲</span>
              <h3>Food and Culture</h3>
              <p>Litti Chokha, sattu dishes, thekua, Madhubani art, folk music and festivals.</p>
            </div>
          </div>
        </section>

        <section id="map" className="content">
          <div className="section-head">
            <p className="eyebrow">Interactive map</p>
            <h2>All destinations on one map</h2>
            <p className="muted">
              Tap a pin for details or to add it to your trip. Pins in your trip are numbered
              and joined by a dashed route.
            </p>
          </div>
          <BiharMap
            places={places}
            coords={coords}
            trip={trip}
            onOpen={openPlace}
            onToggleTrip={toggleTrip}
          />
        </section>

        <section id="trip" className="content">
          <div className="section-head">
            <p className="eyebrow">Trip planner</p>
            <h2>Plan your route</h2>
            <p className="muted">
              Build a list of stops. We find a short route, estimate the distance and driving
              time, and split it into days.
            </p>
          </div>
          <TripPlanner
            trip={trip}
            setTrip={setTrip}
            allNames={placeNames}
            coords={coords}
            onOpen={openPlace}
            onApplyToCalculator={applyToCalculator}
          />
        </section>

        <section id="weather" className="content">
          <h2>Travel weather: where can I go?</h2>
          <p className="muted">
            Live 5-day forecast for every destination. Each place is marked Good, Caution or Avoid using rain chance, storms, heat, fog and wind.
          </p>
          {weatherError && <p>Weather could not be loaded. Check your internet connection and refresh.</p>}
          {!weather && !weatherError && <p>Loading forecast...</p>}
          {weather && (
            <div className="grid">
              {places.map(([name], i) => {
                const st = placeStatus(weather[i]);
                return (
                  <article key={name}>
                    <span className={`tag lvl${st.level}`}>{st.label}</span>
                    <h3>{name}</h3>
                    <p className="muted">{st.note}</p>
                    <button className="button secondary" onClick={() => openPlace(name)}>
                      See forecast →
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="plan" className="content">
          <h2>Trip cost calculator</h2>
          <p className="muted">
            Add your hotel, tourist van, food and ticket prices to estimate the total.
          </p>
          <TripCalculator key={calcKey} />
        </section>

        <section id="ask" className="content">
          <h2>Ask about Bihar</h2>
          <p className="muted">
            Ask about places, distances, nearby stops, or have a short trip planned. Answers come from the data on this site, not from an AI model.
          </p>
          <AskBihar onAddToTrip={addManyToTrip} />
        </section>

        <section id="about" className="content">
          <div className="about">
            <h2>About Explore Bihar</h2>

            <p>
              A student tourism project designed to help visitors explore
              destinations across Bihar.
            </p>

            <p className="muted">
              This is the first frontend version. Photos, verified travel
              information, accounts and secure booking integrations
              will be added separately. Bookings and payments are not
              available yet.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-grid">
          <div>
            <h4>EXPLORE BIHAR</h4>
            <p>Discover the history, spirituality, nature and culture of Bihar.</p>
          </div>
          <div>
            <h4>Quick links</h4>
            <a href="#home">Home</a>
            <a href="#intro">Introduction</a>
            <a href="#destinations">Destinations</a>
            <a href="#map">Map</a>
            <a href="#trip">Trip planner</a>
            <a href="#weather">Weather</a>
            <a href="#plan">Cost calculator</a>
            <a href="#ask">Ask about Bihar</a>
          </div>
          <div>
            <h4>Official information</h4>
            <a
              href="https://tourism.bihar.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bihar Tourism website
            </a>
            <p>📍 Bihar, India</p>
          </div>
        </div>
        <div className="copyright">
          © 2026 Explore Bihar | Independent student project. Check opening
          hours, fees and prices with the official source before travelling.
        </div>
      </footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <section
            ref={dialogRef}
            className="dialog big"
            role="dialog"
            aria-modal="true"
            aria-labelledby="destination-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setSelected(null);
              }
            }}
          >
            <button
              type="button"
              className="close-x"
              aria-label="Close"
              onClick={() => {
                setSelected(null);
                setShareMessage("");
              }}
            >
              ×
            </button>

            <div className="d-header">
              {placeDetails[selected.name]?.image && (
                <img
                  src={placeDetails[selected.name].image}
                  alt={placeDetails[selected.name].imageAlt || selected.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}
              <div className="d-header-text">
                <span className="tag">{selected.type}</span>
                <h2 id="destination-title">{selected.name}</h2>
                <p>
                  {placeDetails[selected.name]?.description ||
                    "Destination information is being updated."}
                </p>
              </div>
            </div>

            <div className="info-grid">
              <div className="info-box">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Location</strong>
                  <p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        selected.name === "Nalanda University"
                          ? "Ancient Nalanda University Ruins Bihar India"
                          : `${selected.name} Bihar India`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open {selected.name} on Google Maps
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-box">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Tourism contact</strong>
                  <p>
                    <a
                      href="https://tourism.bihar.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Bihar Tourism official website
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-box">
                <span className="info-icon">🏨</span>
                <div>
                  <strong>Hotels</strong>
                  <p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `hotels near ${selected.name} Bihar India`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Find hotels nearby
                    </a>
                  </p>
                </div>
              </div>

              <div className="info-box">
                <span className="info-icon">🚐</span>
                <div>
                  <strong>Tourist van / taxi</strong>
                  <p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `taxi and tour operators near ${selected.name} Bihar India`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Find transport nearby
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {placeDetails[selected.name]?.famous && (
              <>
                <h3>Why it is famous</h3>
                <p>{placeDetails[selected.name].famous}</p>
              </>
            )}

            {placeDetails[selected.name]?.points && (
              <>
                <h3>Important points</h3>
                <ul>
                  {placeDetails[selected.name].points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            )}

            {weather && (
              <>
                <h3>5-day weather</h3>
                <ForecastRow w={weather[places.findIndex(([n]) => n === selected.name)]} />
              </>
            )}

            <div className="places-title">
              <span>EXPLORE</span>
              <h3>Places to visit</h3>
            </div>

            <div className="places-grid">
              {(placeDetails[selected.name]?.attractions || []).map(
                (attraction) => (
                  <div className="place-card" key={attraction}>
                    <h4>{attraction}</h4>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${attraction} ${selected.name} Bihar India`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📍 View location
                    </a>
                  </div>
                )
              )}
            </div>

            {nearby.length > 0 && (
              <>
                <h3>Nearby destinations</h3>
                <div className="nearby-list">
                  {nearby.map((p) => (
                    <button key={p.name} type="button" onClick={() => openPlace(p.name)}>
                      {p.name}
                      <small>about {Math.round(p.km * 1.3)} km by road</small>
                    </button>
                  ))}
                </div>
              </>
            )}

            <p className="muted">
              Please check current opening hours, entry fees and
              access rules before visiting. Online bookings and package
              prices are not available in this version.
            </p>

            <div className="actions">
              <button
                type="button"
                className={`button${trip.includes(selected.name) ? " is-on" : ""}`}
                aria-pressed={trip.includes(selected.name)}
                onClick={() => toggleTrip(selected.name)}
              >
                {trip.includes(selected.name) ? "✓ In my trip (remove)" : "+ Add to my trip"}
              </button>

              <button
                type="button"
                className="button secondary"
                onClick={shareDestination}
              >
                Share destination
              </button>

              <button
                autoFocus
                type="button"
                className="button"
                onClick={() => {
                  setSelected(null);
                  setShareMessage("");
                }}
              >
                Close
              </button>
            </div>

            <p role="status" aria-live="polite" className="muted">
              {shareMessage}
            </p>
          </section>
        </div>
      )}

    </div>
  );
}