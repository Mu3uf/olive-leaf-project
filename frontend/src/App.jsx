
import { useEffect, useState } from "react";
import "./index.css";
import "./App.css";
import Detect, { INFO } from "./Detect";

const PAGES = {
  home: "Home",
  diseases: "Leaf problems",
  detect: "Check a leaf",
  about: "About",
};

const LeafMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M4 26C4 12 14 5 28 5c0 14-8 22-20 22" fill="#3d5532" />
    <path
      d="M5 27C12 18 18 13 25 8"
      stroke="#f1e4bf"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const HeroArt = () => (
  <img
    src="https://www.growables.org/information/TropicalFruit/images/OliveEOL29.jpg"
    alt="Healthy green olive leaf"
  />
);

const Home = () => (
  <>
    <section className="hero">
      <div>
        <span className="eyebrow">AI for olive growers</span>
        <h1>Spot leaf problems early, protect the harvest</h1>
        <p className="lead">
          Upload a photo of an olive leaf. The model checks its condition and explains what the problem is and how to deal with it.
        </p>
        <div className="actions">
          <a className="btn" href="#detect">Check a leaf</a>
          <a className="btn ghost" href="#diseases">Leaf problems</a>
        </div>
      </div>
      <div className="hero-art">
        <HeroArt />
      </div>
    </section>

    <h2 style={{ marginTop: 20 }}>How it works</h2>
    <div className="grid steps">
      {[
        ["Upload", "Choose a clear photo of one olive leaf."],
        ["Analyze", "The server confirms it is an olive leaf, then the model classifies it."],
        ["Act", "Read the likely cause and the suggested steps."],
      ].map(([t, d], i) => (
        <article className="card" key={t}>
          <div className="num">{i + 1}</div>
          <h3>{t}</h3>
          <p>{d}</p>
        </article>
      ))}
    </div>

    <div className="band">
      <h2>Have a leaf to check?</h2>
      <a className="btn" href="#detect">Start now</a>
    </div>
  </>
);

// ==========================================
// LEAF PROBLEMS CARDS
// ==========================================

const DECK = [
  [
    "insect",
    "Insect pest",
    "Dasineura oleae",
    "Dasineura oleae",
    "The olive leaf gall midge. Its larvae cause small swellings (galls) on leaves.",
    "https://inaturalist-open-data.s3.amazonaws.com/photos/333572933/original.jpg",
  ],
  [
    "insect",
    "Insect pest",
    "Prays oleae",
    "Prays oleae",
    "The olive moth. Its larvae damage leaves, flowers and fruit.",
    "https://upload.wikimedia.org/wikipedia/commons/9/9a/Prays_oleae_1.jpg",
  ],
  [
    "soil",
    "Soil stress",
    "Salinity",
    "Salinity",
    "Too much salt in the soil. Leaf tips and edges can turn brown and dry.",
    "https://multisite-assets.icl-growingsolutions.com/wp-content/uploads/2022/02/19074640/olives-2-1024x768.jpg",
  ],
  [
    "nutri",
    "Nutrition",
    "Nutrient deficiency",
    "nutrient_deficiency",
    "Missing nutrients, often seen as yellowing and weak growth.",
    "https://thegardeningfix.com/wp-content/uploads/2023/03/oq1zh6i3hz181.jpg",
  ],
  [
    "ok",
    "Healthy leaf",
    "Healthy",
    "Healthy",
    "An even green leaf, silver-gray underneath, with no spots or damage.",
    "https://www.growables.org/information/TropicalFruit/images/OliveEOL29.jpg",
  ],
];

function PlayCard({ kind, tag, title, infoKey, text, image }) {
  const [on, setOn] = useState(false);
  const info = INFO[infoKey];

  return (
    <button
      className={"flip" + (on ? " on" : "")}
      onClick={() => setOn(!on)}
      aria-pressed={on}
      aria-label={title + ": tap to flip the card"}
      type="button"
    >
      <span className="flip-in">
        <span className="face front">
          <span className="corner">
            <span className={"tag " + (kind === "ok" ? "" : kind)}>{tag}</span>
          </span>

          <img
            className="card-photo"
            src={image}
            alt={title}
            loading="lazy"
          />

          <span className="cname">{title}</span>
          <span className="flip-hint">Tap to flip</span>
        </span>

        <span className="face back">
          <span className="cname">{title}</span>
          <span className="btext">{text}</span>

          {info.solutions ? (
            <>
              <span className="bhead">What helps</span>
              <span className="blist">
                {info.solutions.map(([t]) => (
                  <span key={t}>{t}</span>
                ))}
              </span>
            </>
          ) : (
            <span className="btext">
              Keep inspecting trees regularly to catch problems early.
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

const Diseases = () => (
  <>
    <header className="pagehead">
      <span className="eyebrow">Reference</span>
      <h1>Leaf problems the model recognizes</h1>
      <p className="lead hide-m">
        Two are insect pests, one comes from the soil and one from nutrition. A healthy leaf is the fifth class. Tap a card to flip it.
      </p>
    </header>

    <p className="swipe-hint">Swipe to browse, tap a card to flip it</p>

    <div className="deck">
      {DECK.map(([kind, tag, title, infoKey, text, image]) => (
        <PlayCard
          key={title}
          kind={kind}
          tag={tag}
          title={title}
          infoKey={infoKey}
          text={text}
          image={image}
        />
      ))}
    </div>
  </>
);

// ==========================================
// ABOUT PAGE
// ==========================================

const TEAM = [
  "Musab Fares Fawaz Al-Hamad",
  "Mohammad Haitham Abdulkareem Al-Najdawi",
  "Mohammad Yousef Suleiman Obeidat",
  "Hussein Mohammad Hussein Al-Khazaleh",
];

const About = () => (
  <>
    <header className="pagehead">
      <span className="eyebrow">About</span>
      <h1>About Olive Leaf Detection</h1>
      <p className="lead">
        A free tool that helps olive growers notice leaf problems early, using just a photo.
      </p>
    </header>

    <section style={{ marginBottom: 28 }}>
      <h2>Why we built it</h2>
      <p className="lead">
        Olive trees are a cornerstone of Jordanian agriculture and rural life.
        Many leaf problems look alike in the early stages, and a specialist is
        not always nearby. We built this tool to give growers a quick first
        check, so they can ask the right questions before the harvest is affected.
      </p>
    </section>

    <section style={{ marginBottom: 28 }}>
      <h2>Who is behind it</h2>
      <article className="card">
        <p style={{ marginBottom: 12 }}>
          Olive Leaf Detection is a graduation project by students of the
          Department of Data Science and Artificial Intelligence, Faculty of
          Information Technology, Al-Ahliyya Amman University, supervised by
          Dr. Mohammad Alhawarat.
        </p>

        <ul style={{ margin: 0, paddingLeft: 20, color: "var(--ink)" }}>
          {TEAM.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </article>
    </section>

    <div className="cols">
      <article className="card">
        <h3>Where the knowledge comes from</h3>
        <p>
          We collected hundreds of olive-leaf photos from groves in Mafraq,
          Salt, and Irbid. The samples were examined in the laboratory with
          the support of the Faculty of Agriculture at Al-Ahliyya Amman
          University, and the labels were checked against two plant-disease apps.
        </p>
      </article>

      <article className="card">
        <h3>How much can you rely on it</h3>
        <p>
          The EfficientNetB0 model achieved 91.1% accuracy on a separate test
          set of 112 images. It works best with a clear photo of a single leaf.
          Some conditions, such as nutrient deficiency, are harder to identify
          than others.
        </p>
      </article>

      <article className="card">
        <h3>Important</h3>
        <p>
          This tool gives an estimate, not a diagnosis. Before applying any
          treatment, please confirm with an agricultural engineer.
        </p>
      </article>
    </div>

    <div className="band">
      <h2>Questions or feedback?</h2>
      <a className="btn" href="mailto:202120474@ammanu.edu.jo">
        Contact us
      </a>
    </div>
  </>
);

// ==========================================
// PAGE NAVIGATION
// ==========================================

const current = () =>
  PAGES[location.hash.slice(1)] ? location.hash.slice(1) : "home";

export default function App() {
  const [page, setPage] = useState(current);

  useEffect(() => {
    const change = () => {
      setPage(current());
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  const View = {
    home: Home,
    diseases: Diseases,
    about: About,
  }[page];

  return (
    <div className={"app " + page}>
      <div className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#home">
            <LeafMark />
            Olive Leaf Detection
          </a>

          <nav className="links" aria-label="Main">
            {Object.entries(PAGES).map(([id, name]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={page === id ? "page" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <main className="page">
        <div hidden={page !== "detect"}>
          <Detect />
        </div>
        {View && <View />}
      </main>

      <footer className="foot">
        Olive leaf project · Results are model estimates, not a replacement for an agricultural specialist.
      </footer>
    </div>
  );
}
