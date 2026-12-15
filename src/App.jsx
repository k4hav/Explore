import { useState } from "react";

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
    description:
      "Bodh Gaya is a major Buddhist pilgrimage destination associated with the enlightenment of Gautama Buddha.",
    attractions: [
      "Mahabodhi Temple",
      "Bodhi Tree",
      "Great Buddha Statue",
      "Buddhist monasteries",
    ],
  },

  "Nalanda University": {
    description:
      "Explore the archaeological ruins of ancient Nalanda, a renowned centre of Buddhist learning. This destination refers to the ancient university ruins.",
    attractions: [
      "Ancient university ruins",
      "Nalanda Archaeological Museum",
      "Xuanzang Memorial",
    ],
  },

  "Rajgir": {
    description:
      "Rajgir brings together historic monuments, Buddhist heritage, hills and scenic experiences.",
    attractions: [
      "Vishwa Shanti Stupa",
      "Gridhakuta Hill",
      "Venuvana",
      "Ghora Katora Lake",
    ],
  },

  "Patna": {
    description:
      "Explore Bihar's capital through its museums, historic landmarks and spiritual destinations.",
    attractions: [
      "Golghar",
      "Bihar Museum",
      "Buddha Smriti Park",
      "Patna Sahib",
    ],
  },

  "Vaishali": {
    description:
      "Vaishali is an important heritage destination with Buddhist archaeological sites and an Ashokan pillar at Kolhua.",
    attractions: [
      "Ashokan Pillar at Kolhua",
      "Buddha Relic Stupa",
      "World Peace Pagoda",
      "Vaishali Archaeological Museum",
    ],
  },

  "Vikramshila": {
    description:
      "Visit the archaeological remains of Vikramshila, an important ancient Buddhist centre of learning.",
    attractions: [
      "Ancient university ruins",
      "Excavated monastic remains",
      "Archaeological site",
    ],
  },

  "Valmiki National Park": {
    description:
      "Discover the forest and wildlife landscapes of the Valmiki protected area. Check official permissions and current visitor arrangements before travelling.",
    attractions: [
      "Valmiki Tiger Reserve",
      "Forest landscapes",
      "Permitted wildlife-viewing experiences",
    ],
  },

  "Pawapuri": {
    description:
      "Pawapuri is a major Jain pilgrimage destination associated with Mahavira's nirvana. Jal Mandir is one of its best-known landmarks.",
    attractions: [
      "Jal Mandir",
      "Samosaran Temple",
      "Jain pilgrimage sites",
    ],
  },

  "Kesaria Stupa": {
    description:
      "Kesaria Stupa is a major Buddhist archaeological monument. Explore its historic setting and surviving brick structures.",
    attractions: [
      "Kesaria Stupa",
      "Ancient brick terraces",
      "Buddhist archaeological remains",
    ],
  },

  "Barabar Caves": {
    description:
      "Explore ancient rock-cut caves associated with the Mauryan period and known for their stone craftsmanship.",
    attractions: [
      "Rock-cut cave entrances",
      "Polished stone interiors",
      "Ancient cave architecture",
    ],
  },

  "Rohtas Fort": {
    description:
      "Explore Rohtas Fort as a heritage destination. Confirm current access arrangements and local visitor guidance before your trip.",
    attractions: [
      "Fort architecture",
      "Historic fortifications",
      "Heritage exploration",
    ],
  },

  "Kakolat Waterfall": {
    description:
      "Kakolat Waterfall is a nature and adventure destination in Bihar. Check current access and local safety guidance before visiting.",
    attractions: [
      "Waterfall views",
      "Surrounding natural scenery",
      "Nature photography",
    ],
  },

  "Mundeshwari Temple": {
    description:
      "Mundeshwari Temple is a historic Hindu temple in Kaimur, known for its distinctive octagonal architecture.",
    attractions: [
      "Mundeshwari Temple",
      "Octagonal temple architecture",
      "Mundeshwari Hill",
    ],
  },

  "Patna Sahib": {
    description:
      "Takhat Sri Harimandir Ji Patna Sahib is a major Sikh pilgrimage destination marking the birthplace of Guru Gobind Singh Ji.",
    attractions: [
      "Takhat Sri Harimandir Ji",
      "Gurudwara architecture",
      "Sikh spiritual heritage",
    ],
  },

  "Bihar Museum": {
    description:
      "Bihar Museum in Patna presents the state's cultural, artistic and historical heritage through its galleries and collections.",
    attractions: [
      "History galleries",
      "Art and sculpture collections",
      "Cultural exhibits",
    ],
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
        <div
          className="overlay"
          onClick={() => setSelected(null)}
        >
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

            <h2
              id="destination-title"
              style={{ marginTop: "18px" }}
            >
              {selected.name}
            </h2>

            <p>
              {placeDetails[selected.name]?.description ||
                "Destination information is being updated."}
            </p>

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