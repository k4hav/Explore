import { useState } from "react";
import TripTools from "./TripTools";
import SiteExtras from "./SiteExtras";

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
export default function App() {
  const [search, setSearch] = useState("");
  async function shareDestination() {
    if (!selected) return;

    setShareMessage("");

    const message =
      `Explore ${selected.name}, Bihar, India.`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: selected.name,
          text: message,
        });

        setShareMessage("Sharing completed.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);

        setShareMessage(
          "Destination name copied. Paste it into a message."
        );
      } else {
        setShareMessage(
          `Copy this text: ${message}`
        );
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setShareMessage(
          `Sharing is unavailable. Copy this text: ${message}`
        );
      }
    }
  }
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [cityView, setCityView] = useState(null);
  const categories = [
    "All",
    "Historical Places",
    "Religious Places",
    "Nature and Wildlife",
    "Adventure Tourism",
    "Museums and Culture",
  ];

  const filtered = places.filter(([name, type]) => {
    return (
      name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || type === category)
    );
  });

  return (
    <div className={`tourism ${darkMode ? "dark" : ""}`}>
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        #root { max-width: none; margin: 0; padding: 0; }
        .tourism {
          min-height: 100vh;
          background: #f3f7fc;
          color: #12324f;
          font-family: Arial, sans-serif;
          text-align: left;
          line-height: 1.6;
        }
        .tourism header {
          position: sticky;
          top: 0;
          z-index: 10;
          background: white;
          border-bottom: 1px solid #dfe7ef;
        }
        .tourism nav {
          max-width: 1180px;
          margin: auto;
          padding: 18px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .tourism .brand {
          color: #125ca1;
          font-size: 23px;
          font-weight: 800;
          text-decoration: none;
        }
        .tourism .links { display: flex; gap: 22px; }
        .tourism .links a {
          color: #12324f;
          text-decoration: none;
          font-weight: 600;
        }
        .tourism .hero {
          background: linear-gradient(120deg, #082b51, #126db4);
          color: white;
          padding: 95px 24px;
        }
        .tourism .container {
          max-width: 1132px;
          margin: auto;
        }
        .tourism .eyebrow {
          color: #ffd27b;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 13px;
        }
        .tourism h1 {
          font-size: clamp(36px, 6vw, 70px);
          line-height: 1.12;
          max-width: 850px;
          color: white;
          margin: 20px 0;
        }
        .tourism .subtitle { color: #d8eaff; font-size: 20px; }
        .tourism .actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 30px;
        }
        .tourism .button {
          display: inline-block;
          background: #ed7b29;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 14px 22px;
          font: inherit;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
        }
        .tourism .secondary { background: white; color: #125ca1; }
        .tourism section.content {
          max-width: 1180px;
          margin: auto;
          padding: 55px 24px;
        }
        .tourism h2 { font-size: 30px; margin: 0 0 12px; }
        .tourism .muted { color: #607287; }
        .tourism .filters {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin: 28px 0;
        }
        .tourism input, .tourism select {
          padding: 15px;
          border: 1px solid #cbd8e6;
          border-radius: 10px;
          background: white;
          color: #12324f;
          font: inherit;
          max-width: 100%;
        }
        .tourism input { flex: 1; min-width: 200px; }
        .tourism .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 22px;
        }
        .tourism article {
          background: white;
          padding: 26px;
          border-radius: 16px;
          border: 1px solid #e0e8f1;
          box-shadow: 0 8px 24px #12324f08;
          transition: transform .2s;
        }
        .tourism article:hover { transform: translateY(-5px); }
        .tourism .tag {
          color: #a74b10;
          background: #fff0df;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 12px;
        }
        .tourism article h3 { font-size: 22px; margin: 18px 0; }
        .tourism .about {
          background: #e7eff8;
          border-radius: 18px;
          padding: 30px;
        }
        .tourism footer {
          background: #082b51;
          color: #d8eaff;
          padding: 35px 24px;
          text-align: center;
        }
          .tourism.dark {
  background: #101a28;
  color: #e7eef8;
  color-scheme: dark;
}

.tourism.dark header,
.tourism.dark article,
.tourism.dark .dialog {
  background: #19283c;
  border-color: #34465e;
}

.tourism.dark .brand,
.tourism.dark .links a {
  color: #b9ddff;
}

.tourism.dark .muted {
  color: #bdcadd;
}

.tourism.dark .about {
  background: #19283c;
}

.tourism.dark input,
.tourism.dark select {
  background: #19283c;
  color: #e7eef8;
  border-color: #526780;
}

.tourism.dark .secondary {
  background: #293e59;
  color: #d9edff;
}

.tourism button:focus-visible,
.tourism a:focus-visible,
.tourism input:focus-visible,
.tourism select:focus-visible {
  outline: 3px solid #eaa52d;
  outline-offset: 4px;
}
        .tourism .overlay {
          position: fixed;
          inset: 0;
          background: #00172bbd;
          display: grid;
          place-items: center;
          padding: 20px;
          z-index: 50;
        }
        .tourism .dialog {
          background: white;
          border-radius: 20px;
          padding: 30px;
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow: auto;
        }
                  .tourism .place-photo { margin: 16px 0; }
        .tourism .place-photo img {
          width: 100%;
          max-height: 260px;
          object-fit: cover;
          border-radius: 12px;
          display: block;
        }
        .tourism .place-photo figcaption {
          font-size: 12px;
          opacity: 0.7;
          margin-top: 4px;
        }
        @media (max-width: 600px) {
          .tourism .hero { padding: 60px 24px; }
          .tourism .links { gap: 14px; font-size: 14px; }
          .tourism select { width: 100%; }
        }
      `}</style>

      <header>
        <nav>
          <a href="#home" className="brand">
            EXPLORE BIHAR
          </a>

          <div className="links">
            <a href="#home">Home</a>
            <a href="#destinations">Destinations</a>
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

            <h1>Discover the Beauty of Bihar.</h1>

            <p className="subtitle">
              Explore history, culture, spirituality and nature.
            </p>

            <div className="actions">
              <a href="#destinations" className="button">
                Explore Now
              </a>

              <a href="#about" className="button secondary">
                About This Project
              </a>
            </div>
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
        Bihar Tourism – Explore Bihar | Independent student project
      </footer>
      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <section
            className="dialog"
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
            <span className="tag">{selected.type}</span>

            <h2 id="destination-title" style={{ marginTop: "18px" }}>
              {selected.name}
            </h2>

            <p>
              {placeDetails[selected.name]?.description ||
                "Destination information is being updated."}
            </p>

            {placeDetails[selected.name]?.image && (
              <figure className="place-photo">
                <img
                  src={placeDetails[selected.name].image}
                  alt={
                    placeDetails[selected.name].imageAlt || selected.name
                  }
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </figure>
            )}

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

            <h3>What to explore</h3>

            <ul>
              {(placeDetails[selected.name]?.attractions || []).map(
                (attraction) => (
                  <li key={attraction}>{attraction}</li>
                )
              )}
            </ul>

            <p className="muted">
              Please check current opening hours, entry fees and
              access rules before visiting.
            </p>

            <div className="actions">
              <a
                className="button"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selected.name === "Nalanda University"
                    ? "Ancient Nalanda University Ruins Bihar India"
                    : `${selected.name} Bihar India`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Find on Google Maps
              </a>

              <a
                className="button secondary"
                href="https://tourism.bihar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bihar Tourism website
              </a>
            </div>
            {cityPlaces[selected.name] && (
              <button
                type="button"
                className="button"
                onClick={() => setCityView(selected.name)}
              >
                See all places in {selected.name} →
              </button>
            )}

            <p className="muted">
              Online bookings and package prices are not
              available in this version.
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
    </div>
  );
}