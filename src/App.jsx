import { useEffect, useState } from "react";

const places = [
  ["Bodh Gaya", "Religious Places"],
  ["Nalanda University", "Historical Places"],
  ["Rajgir", "Historical Places"],
  ["Patna", "Museums and Culture"],
  ["Vaishali", "Historical Places"],
  ["Vikramshila", "Historical Places"],
  ["Valmiki National Park", "Nature and Wildlife"],
  ["Pawapuri", "Religious Places"],
  ["Kesaria Stupa", "Historical Places"],
  ["Barabar Caves", "Historical Places"],
  ["Rohtas Fort", "Historical Places"],
  ["Kakolat Waterfall", "Adventure Tourism"],
  ["Mundeshwari Temple", "Religious Places"],
  ["Patna Sahib", "Religious Places"],
  ["Bihar Museum", "Museums and Culture"],
];

const placeDetails = {
  "Bodh Gaya": {
    description: "Bodh Gaya is the holiest Buddhist pilgrimage site in the world.",
    image: "https://www.tusktravel.com/blog/wp-content/uploads/2020/01/Travel-Guide-Buddha-temple-Bodhgaya-Bihar.jpg",
    imageAlt: "Mahabodhi Temple at Bodh Gaya",
    famous: "Bodh Gaya is where Prince Siddhartha is believed to have attained enlightenment under the Bodhi Tree and become the Buddha. The Mahabodhi Temple Complex is a UNESCO World Heritage Site.",
    points: [
      "The Mahabodhi Temple is about 50 m high.",
      "The Bodhi Tree is believed to descend from the original tree.",
      "Buddhists from many countries visit to pray and meditate.",
      "It is one of the four holy sites linked to the Buddha's life.",
    ],
    attractions: ["Mahabodhi Temple", "Bodhi Tree", "Great Buddha Statue"],
  },
  "Nalanda University": {
    description: "Nalanda University is the ruined site of an ancient centre of learning.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMv8g2Z8cqXjQdW0wH3fwwqRxLviSVVOnjlM4h1-jHcgT9MWc3e1EQMRD5&s=10",
    imageAlt: "Ruins of ancient Nalanda University",
    famous: "Nalanda was founded in the 5th century CE under the Gupta dynasty. It is considered the earliest planned university of the Indian subcontinent and is a UNESCO World Heritage Site.",
    points: [
      "Founded by Kumaragupta I of the Gupta dynasty.",
      "It was a major Buddhist centre of learning.",
      "The site has monasteries and a tall brick stupa.",
      "The stupa was enlarged seven times.",
    ],
    attractions: ["Excavated monasteries", "Great stupa", "Nalanda Museum area"],
  },
  Rajgir: {
    description: "Rajgir is the ancient city of Rajagriha, surrounded by green hills.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-prKxSng5DkPbbjE6GEmOjXkFpZZ01ecNxiHnaMipaw&s=10",
    imageAlt: "Hills and ancient ruins at Rajgir",
    famous: "Rajgir was the first capital of the ancient kingdom of Magadha. It is important to Buddhism and Jainism and is known for its hot springs.",
    points: [
      "Gridhakuta (Vulture Peak) is where the Buddha stayed and taught.",
      "The Cyclopean Wall once surrounded the old city.",
      "Vishwa Shanti Stupa is a large white peace monument.",
      "The Mahabharata mentions the city through King Jarasandha.",
    ],
    attractions: ["Gridhakuta", "Cyclopean Wall", "Vishwa Shanti Stupa", "Hot springs", "Venuvan"],
  },
  Patna: {
    description: "Patna is Bihar's capital and one of the world's oldest continuously inhabited cities.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKcFfRretGWftfAsEGmwZ5-D7kfx8hr6x7xdlHJTsV0w&s=10",
    imageAlt: "Patna city landmark",
    famous: "Patna was ancient Pataliputra, a capital of mighty empires. Today it mixes ancient ruins, libraries, gurdwaras and museums.",
    points: [
      "Kumrahar contains ruins of ancient Pataliputra.",
      "Golghar is a famous historic granary.",
      "Khuda Bakhsh Oriental Library has rare manuscripts.",
      "Patna Sahib and Bihar Museum are nearby.",
    ],
    attractions: ["Golghar", "Kumrahar", "Khuda Bakhsh Library", "Patna Sahib"],
  },
  Vaishali: {
    description: "Vaishali is an ancient city linked with the Buddha and early republican government.",
    image: "https://www.shrineyatra.com/wp-content/uploads/2023/07/Places-to-Visit-in-Vaishali.jpg",
    imageAlt: "Ashoka Pillar at Vaishali",
    famous: "Vaishali was the capital of the Vajjika League, considered one of the first examples of a republic. The Buddha is said to have given his last sermon here.",
    points: [
      "The Ashoka Pillar topped with a lion stands here.",
      "The Relic Stupa is an important Buddhist site.",
      "Ananda Stupa was built by the Licchavis.",
      "It is also important in Jain tradition.",
    ],
    attractions: ["Ashoka Pillar", "Relic Stupa", "Ananda Stupa"],
  },
  Vikramshila: {
    description: "Vikramshila is the ruined site of an ancient Buddhist university.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVtZ_VGKtl4Oc3zp_yrXlR4Nf5pnMISTxzfglHdQQjgA&s=10",
    imageAlt: "Ruins of Vikramshila monastery",
    famous: "Vikramshila was founded by King Dharmapala of the Pala dynasty between the late 8th and early 9th centuries. It was a major centre of Buddhist learning.",
    points: [
      "It is at Antichak near Kahalgaon in Bhagalpur district.",
      "Excavations found a large square monastery.",
      "A cruciform stupa stands at its centre.",
      "The site also has a library building and votive stupas.",
    ],
    attractions: ["Monastery ruins", "Central stupa", "Votive stupas"],
  },
  "Valmiki National Park": {
    description: "Valmiki National Park is a forest reserve in West Champaran.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb6tzIGiI1qLEVHdjcShQlZWrmVurCmpNxuOFMJi81paWgnfFma89DhyM&s=10",
    imageAlt: "Forest at Valmiki National Park",
    famous: "It is Bihar's only tiger reserve and national park, part of the Himalayan Terai forests. Bihar government data records tigers rising from 10 in 2006 to 54 in 2023.",
    points: [
      "Tigers, leopards and sloth bears live here.",
      "It is in the north-western part of Bihar.",
      "It forms part of a large tiger conservation landscape.",
      "It is a good place for nature lovers.",
    ],
    attractions: ["Forest safari area", "Wildlife viewing", "Madanpur forest block"],
  },
  Pawapuri: {
    description: "Pawapuri is a sacred Jain pilgrimage place near Rajgir.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqfml1zufAV0KtWK6lQ9_J-Rk81uTqhSDJMlwsIATAYbj9v40lB6WN87w&s=10",
    imageAlt: "Jal Mandir at Pawapuri",
    famous: "Pawapuri is believed to be where Lord Mahavira, the 24th Tirthankara, attained nirvana. The white Jal Mandir stands in a lotus pond.",
    points: [
      "Jal Mandir marks the place linked with Mahavira's cremation.",
      "Mahavira's footprint (Charan Paduka) is worshipped here.",
      "Pawapuri is about 19 km from Rajgir.",
      "It is one of the holiest Jain sites.",
    ],
    attractions: ["Jal Mandir", "Lotus pond", "Samosharan Temple"],
  },
  "Kesaria Stupa": {
    description: "Kesaria Stupa is a giant Buddhist stupa in East Champaran.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDVE7g0HsECMzCPde9Lif_w7YgZePftDOHmPV4NUHU0w&s=10",
    imageAlt: "Kesaria Stupa",
    famous: "Bihar Tourism describes Kesaria as one of the tallest and largest Buddhist stupas in the world, about 104 feet high.",
    points: [
      "It was excavated by the Archaeological Survey of India.",
      "It has several tiers with Buddha figures.",
      "It stands near the Gandak River.",
      "It is on the Buddhist circuit.",
    ],
    attractions: ["Main stupa", "Excavated terraces", "Buddhist heritage area"],
  },
  "Barabar Caves": {
    description: "Barabar Caves are ancient caves cut into granite hills.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg0MZRodhSpY5a_027En5IzbLuZCOd7JeJzbDqGm2Qjw&s=10",
    imageAlt: "Lomas Rishi cave entrance",
    famous: "They are the oldest surviving rock-cut caves in India, from the Maurya period (322–185 BCE). Some have Ashokan inscriptions.",
    points: [
      "There are four caves: Karan Chaupar, Lomas Rishi, Sudama and Visvakarma.",
      "Sudama Cave was dedicated by Ashoka in 261 BCE.",
      "Lomas Rishi has a carved elephant frieze.",
      "The caves influenced later rock-cut architecture.",
    ],
    attractions: ["Lomas Rishi Cave", "Sudama Cave", "Karan Chaupar Cave"],
  },
  "Rohtas Fort": {
    description: "Rohtas Fort is a hill fort in the Son River valley.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZe9z2cTACvIOBXTdmr4bJxJ8iGU9lVB1hP_NIccLe3A&s=10",
    imageAlt: "Gateway of Rohtasgarh Fort",
    famous: "Rohtasgarh is an old hill fort in Rohtas district. In 1558 CE Raja Man Singh, Akbar's governor, made it his headquarters because of its natural defences.",
    points: [
      "Man Singh built the palace Mahal Sarai.",
      "He also repaired the fort and made Persian-style gardens.",
      "The fort's gateways have stone carvings of elephants.",
      "It is a good place for history and hill views.",
    ],
    attractions: ["Fort gateways", "Mahal Sarai", "Hilltop views"],
  },
  "Kakolat Waterfall": {
    description: "Kakolat Waterfall is a scenic waterfall in Nawada district.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2OtAFec9832OV4lE6i6zifkj68hzzRot3g8XcG9LloA&s=10",
    imageAlt: "Kakolat Waterfall",
    famous: "Water falls from about 150 to 160 feet and forms a natural pool below. Legend says the Pandavas visited during exile and freed a king cursed to live as a python.",
    points: [
      "It is near the Bihar–Jharkhand border.",
      "It is about 33 km from Nawada by Bihar Tourism's description.",
      "It is popular in summer.",
      "Be careful near slippery rocks and deep water.",
    ],
    attractions: ["Main waterfall", "Natural pool", "Hill forest"],
  },
  "Mundeshwari Temple": {
    description: "Mundeshwari Temple is an ancient hilltop temple in Kaimur.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToOiDzpM8MhNubwju3ATpbRvx65fjNGR3R1p-KcF65yA&s=10",
    imageAlt: "Mundeshwari Temple in Kaimur",
    famous: "It is called the oldest functional temple in the world. The Archaeological Survey of India dates it to 108 CE, and it has been a protected monument since 1915.",
    points: [
      "It is dedicated to Shiva and Shakti.",
      "It stands on Mundeshwari Hill near the Son River.",
      "The stone temple has an octagonal plan.",
      "Worship is said to have continued without a break.",
    ],
    attractions: ["Main temple", "Hill views", "Ancient stone carvings"],
  },
  "Patna Sahib": {
    description: "Takht Sri Patna Sahib is a major Sikh holy place in Patna.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_WHJGCs07QrrkP1aDStxcdon2L1w439M7Eev6s8zAQg&s=10",
    imageAlt: "Takht Sri Patna Sahib gurdwara",
    famous: "It marks the birthplace of Guru Gobind Singh, the tenth Sikh Guru, born here on 22 December 1666. It is one of the five Takhts (seats of authority) of Sikhism.",
    points: [
      "Guru Nanak and Guru Tegh Bahadur also visited Patna.",
      "The present shrine was built in the 1950s.",
      "It attracts Sikh pilgrims from many places.",
      "Respect temple customs and cover your head inside.",
    ],
    attractions: ["Takht Sri Harmandir Sahib", "Langar hall", "Heritage relics"],
  },
  "Bihar Museum": {
    description: "Bihar Museum is a modern museum on Bailey Road in Patna.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdqJF3W-iZBrRRNRmQIyvtwGHxf0Xj4tRKgJXja3T0Og&s=10",
    imageAlt: "Bihar Museum building in Patna",
    famous: "The museum opened in stages from 2015, and all galleries were open by October 2017. Its best-known object is the ancient Didarganj Yakshi sculpture.",
    points: [
      "It has history, art, regional and contemporary galleries.",
      "It also has a Bihari Diaspora gallery.",
      "There is a children's section.",
      "Gallery A covers the Mauryan period and Ashoka.",
    ],
    attractions: ["Didarganj Yakshi", "History galleries", "Children's gallery"],
  },
};

const cityPlaces = {
  Patna: ["Golghar", "Kumrahar", "Khuda Bakhsh Library", "Patna Sahib", "Bihar Museum"],
  Rajgir: ["Gridhakuta", "Cyclopean Wall", "Vishwa Shanti Stupa", "Hot springs", "Venuvan"],
};

const categories = [
  "All",
  "Historical Places",
  "Religious Places",
  "Nature and Wildlife",
  "Adventure Tourism",
  "Museums and Culture",
];

const coords = {
  "Bodh Gaya": [24.6961, 84.9869],
  "Nalanda University": [25.1357, 85.4438],
  Rajgir: [25.0278, 85.4208],
  Patna: [25.5941, 85.1376],
  Vaishali: [25.9960, 85.1280],
  Vikramshila: [25.3250, 87.2733],
  "Valmiki National Park": [27.4333, 84.0833],
  Pawapuri: [25.0833, 85.5333],
  "Kesaria Stupa": [26.3453, 84.8606],
  "Barabar Caves": [25.0050, 85.0633],
  "Rohtas Fort": [24.9506, 84.0314],
  "Kakolat Waterfall": [24.7239, 85.7625],
  "Mundeshwari Temple": [24.9967, 83.6175],
  "Patna Sahib": [25.6094, 85.2280],
  "Bihar Museum": [25.6018, 85.1180],
};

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

function answerQuestion(q) {
  const text = q.toLowerCase();
  const names = places.map(([n]) => n);
  const hit = names.find((n) =>
    n.toLowerCase().split(" ").some((w) => w.length > 3 && text.includes(w))
  );
  const has = (...w) => w.some((x) => text.includes(x));

  if (has("price", "cost", "budget", "rate", "van", "taxi", "hotel")) {
    return "Use the Trip Cost Calculator section on this page. Enter the hotel and van rates you get from the owner, and it gives the total and the cost per person. Each destination also has links to find hotels and transport nearby.";
  }
  if (has("weather", "rain", "safe", "when", "temperature")) {
    return hit
      ? `Open ${hit} and scroll to the 5-day forecast, or check the Travel Weather section. It marks each place Good, Caution or Avoid.`
      : "See the Travel Weather section. It shows a 5-day forecast for every destination and marks each one Good, Caution or Avoid.";
  }
  if (hit) {
    const d = placeDetails[hit];
    if (has("visit", "see", "explore", "attraction", "things", "do")) {
      return `At ${hit} you can see: ${d.attractions.join(", ")}.`;
    }
    if (has("where", "location", "reach", "map", "route")) {
      return `Open ${hit} and use the Location box to get directions on Google Maps.`;
    }
    return `${d.description} ${d.famous}`;
  }
  const cats = {
    historical: "Historical Places",
    history: "Historical Places",
    religious: "Religious Places",
    temple: "Religious Places",
    pilgrim: "Religious Places",
    wildlife: "Nature and Wildlife",
    nature: "Nature and Wildlife",
    waterfall: "Adventure Tourism",
    adventure: "Adventure Tourism",
    museum: "Museums and Culture",
    culture: "Museums and Culture",
  };
  const key = Object.keys(cats).find((k) => text.includes(k));
  if (key) {
    const list = places.filter(([, t]) => t === cats[key]).map(([n]) => n);
    return `${cats[key]} in this guide: ${list.join(", ")}.`;
  }
  if (has("hello", "hi", "namaste", "hey")) {
    return "Namaste! Ask me about any Bihar destination, what to see, or how to plan costs and weather.";
  }
  return "I can answer about the destinations in this site, for example: What is Bodh Gaya famous for? What can I see in Rajgir? Which are religious places?";
}

function AskBihar() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Namaste! Ask me about Bihar destinations, for example: What can I see in Rajgir?" },
  ]);
  const [input, setInput] = useState("");

  function send(e) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: "me", text: q }, { from: "bot", text: answerQuestion(q) }]);
    setInput("");
  }

  return (
    <div className="chat">
      <div className="chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`bubble ${m.from}`}>{m.text}</p>
        ))}
      </div>
      <form onSubmit={send} className="chat-form">
        <input
          aria-label="Ask a question"
          placeholder="Ask about a place, what to see, weather or cost..."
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
  const [cityView, setCityView] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);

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

  const filtered = places.filter(([name, type]) => {
    return (
      name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || type === category)
    );
  });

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
              Plan your trip with live weather and a cost calculator.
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

                <button
                  className="button secondary"
                  onClick={() => {
                    setShareMessage("");
                    setSelected({ name, type });
                  }}
                >
                  View destination →
                </button>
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
                    <button
                      className="button secondary"
                      onClick={() => {
                        setShareMessage("");
                        setSelected({ name, type: places[i][1] });
                      }}
                    >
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
          <TripCalculator />
        </section>

        <section id="ask" className="content">
          <h2>Ask about Bihar</h2>
          <p className="muted">
            A simple guide that answers from the destination information on this site.
          </p>
          <AskBihar />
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
              information, accounts, maps and secure booking integrations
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

            <p className="muted">
              Please check current opening hours, entry fees and
              access rules before visiting. Online bookings and package
              prices are not available in this version.
            </p>

            <div className="actions">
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

      {cityView && cityPlaces[cityView] && (
        <div
          className="overlay"
          style={{ zIndex: 60 }}
          onClick={() => setCityView(null)}
        >
          <section
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="city-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setCityView(null);
              }
            }}
          >
            <h2 id="city-title">Places in {cityView}</h2>

            <ul>
              {cityPlaces[cityView].map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>

            <div className="actions">
              <button
                autoFocus
                type="button"
                className="button"
                onClick={() => setCityView(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}