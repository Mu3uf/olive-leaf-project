import { useEffect, useState } from "react";
import "./index.css";
import "./App.css";
import Detect from "./Detect";
import { STR, CLS, INFO } from "./i18n";

const PAGE_IDS = ["home", "diseases", "detect", "about"];

const LeafMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M4 26C4 12 14 5 28 5c0 14-8 22-20 22" fill="#3d5532" />
    <path d="M5 27C12 18 18 13 25 8" stroke="#f1e4bf" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

const HeroArt = ({ alt }) => <img src={img(IMG.Salinity)} alt={alt} />;
const IMG = {
  "Dasineura oleae": "Dasineura oleae.png",
  "Prays oleae": "Prays.png",
  Salinity: "Salinity.png",
  nutrient_deficiency: "nutrient_deficiency.png",
  Healthy: "Healthy.png",
};
const img = (file) => `${import.meta.env.BASE_URL}images/${encodeURIComponent(file)}`;
const Home = ({ t }) => (
  <>
    <section className="hero">
      <div>
        <span className="eyebrow">{t.home.eyebrow}</span>
        <h1>{t.home.h1}</h1>
        <p className="lead">{t.home.lead}</p>
        <div className="actions">
          <a className="btn" href="#detect">{t.home.cta1}</a>
          <a className="btn ghost" href="#diseases">{t.home.cta2}</a>
        </div>
      </div>
      <div className="hero-art"><HeroArt alt={t.home.art} /></div>
    </section>

    <h2 style={{ marginTop: 20 }}>{t.home.how}</h2>
    <div className="grid steps">
      {t.home.steps.map(([title, text], i) => (
        <article className="card" key={title}>
          <div className="num">{i + 1}</div>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>

    <div className="band">
      <h2>{t.home.bandH}</h2>
      <a className="btn" href="#detect">{t.home.bandBtn}</a>
    </div>
  </>
);

const DECK = [
  ["insect", "Dasineura oleae"],
  ["insect", "Prays oleae"],
  ["soil", "Salinity"],
  ["nutri", "nutrient_deficiency"],
  ["ok", "Healthy"],
];

const TINT = { insect: "#6f8a4b", soil: "#9a8a5a", nutri: "#b9a93f", ok: "#4f7f45" };

const CardArt = ({ kind }) => (
  <svg viewBox="0 0 160 110" aria-hidden="true" className="card-art">
    <g transform="rotate(-25 80 55)">
      <path d="M10 55Q80 -5 150 55Q80 115 10 55Z" fill={TINT[kind]} />
      <path d="M10 55H150" stroke="#fffefa" strokeOpacity=".6" strokeWidth="3" />
      {kind === "insect" && [[55, 42], [85, 66], [110, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#f1e4bf" />)}
      {kind === "soil" && <path d="M120 40q12 6 22 15M118 62q12 4 22 12" stroke="#5b4a2c" strokeWidth="5" fill="none" strokeLinecap="round" />}
    </g>
  </svg>
);

function PlayCard({ kind, k, t, lang }) {
  const [on, setOn] = useState(false);
  const c = CLS[lang][k];
  const info = INFO[lang][k];
  return (
    <button className={"flip" + (on ? " on" : "")} onClick={() => setOn(!on)} aria-pressed={on} aria-label={c.name + ": " + t.dis.aria}>
      <span className="flip-in">
        <span className="face front">
          <span className="corner"><span className={"tag " + (kind === "ok" ? "" : kind)}>{c.type}</span></span>
          <img className="card-photo" src={img(IMG[k])} alt={c.name} loading="lazy" />
          <span className="cname">{c.name}</span>
          <span className="flip-hint">{t.dis.flipHint}</span>
        </span>
        <span className="face back">
          <span className="cname">{c.name}</span>
          <span className="btext">{c.short}</span>
          {info.solutions ? (
            <>
              <span className="bhead">{t.dis.helps}</span>
              <span className="blist">{info.solutions.map(([title]) => <span key={title}>{title}</span>)}</span>
            </>
          ) : (
            <span className="btext">{t.dis.keep}</span>
          )}
        </span>
      </span>
    </button>
  );
}

const Diseases = ({ t, lang }) => (
  <>
    <header className="pagehead">
      <span className="eyebrow">{t.dis.eyebrow}</span>
      <h1>{t.dis.h1}</h1>
      <p className="lead hide-m">{t.dis.lead}</p>
    </header>
    <p className="swipe-hint">{t.dis.swipe}</p>
    <div className="deck">
      {DECK.map(([kind, k]) => (
        <PlayCard key={k} kind={kind} k={k} t={t} lang={lang} />
      ))}
    </div>
  </>
);

const About = ({ t }) => {
  const a = t.about;
  return (
    <>
      <header className="pagehead">
        <span className="eyebrow">{a.eyebrow}</span>
        <h1>{a.h1}</h1>
        <p className="lead">{a.lead}</p>
      </header>

      <section style={{ marginBottom: 28 }}>
        <h2>{a.whyH}</h2>
        <p className="lead">{a.why}</p>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2>{a.whoH}</h2>
        <article className="card">
          <p style={{ marginBottom: 12 }}>{a.who}</p>
          <ul style={{ margin: 0, paddingInlineStart: 20, color: "var(--ink)" }}>
            {a.team.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </article>
      </section>

      <div className="cols">
        <article className="card">
          <h3>{a.dataH}</h3>
          <p>{a.data}</p>
        </article>
        <article className="card">
          <h3>{a.relyH}</h3>
          <p>{a.rely}</p>
        </article>
        <article className="card">
          <h3>{a.impH}</h3>
          <p>{a.imp}</p>
        </article>
      </div>

      <div className="band">
        <h2>{a.bandH}</h2>
        <a className="btn" href="mailto:202120474@ammanu.edu.jo">{a.bandBtn}</a>
      </div>
    </>
  );
};

const current = () => (PAGE_IDS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home");

const savedLang = () => {
  try { return localStorage.getItem("lang") === "ar" ? "ar" : "en"; } catch { return "en"; }
};

export default function App() {
  const [page, setPage] = useState(current);
  const [lang, setLang] = useState(savedLang);
  const t = STR[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const change = () => { setPage(current()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try { localStorage.setItem("lang", lang); } catch { /* storage may be blocked */ }
  }, [lang, dir]);

  const View = { home: Home, diseases: Diseases, about: About }[page];

  return (
    <div className={"app " + page} dir={dir} lang={lang}>
      <div className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#home"><LeafMark />{t.brand}</a>
          <nav className="links" aria-label="Main">
            {PAGE_IDS.map((id) => (
              <a key={id} href={"#" + id} aria-current={page === id ? "page" : undefined}>{t.nav[id]}</a>
            ))}
            <button className="langbtn" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{t.langBtn}</button>
          </nav>
        </div>
      </div>
      <main className="page">
        <div hidden={page !== "detect"}><Detect t={t} lang={lang} /></div>
        {View && <View t={t} lang={lang} />}
      </main>
      <footer className="foot">{t.foot}</footer>
    </div>
  );
}
