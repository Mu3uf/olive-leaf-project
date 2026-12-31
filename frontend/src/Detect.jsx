import { useState } from "react";
import { CLS, INFO } from "./i18n";

const pct = (p) => (p * 100).toFixed(1) + "%";

// Use the same host the page was opened from, so it also works from a phone on the same Wi-Fi
const API_URL = `http://${window.location.hostname}:8000/predict`;

export default function Detect({ t, lang }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const d = t.det;

  const onSelect = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setData(null);
    setError("");
  };

  const onPredict = async () => {
    if (!file) return;
    setLoading(true);
    setData(null);
    setError("");
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch(API_URL, { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const r = data && data.accepted ? data.result : null;
  const info = r && INFO[lang][r.class];
  const nameOf = (k) => (CLS[lang][k] ? CLS[lang][k].name : k);

  return (
    <>
      <header className="pagehead">
        <span className="eyebrow">{d.eyebrow}</span>
        <h1>{d.h1}</h1>
        <p className="lead">{d.lead}</p>
      </header>

      <div className="workspace">
        <section className="panel">
          <label className="drop">
            {preview ? (
              <span className="scan-wrap">
                <img src={preview} alt={d.alt} />
                {loading && <span className="scan-line" aria-hidden="true" />}
              </span>
            ) : (
              <span><strong>{d.choose}</strong>{d.chooseSub}</span>
            )}
            <input type="file" accept="image/*" onChange={onSelect} />
          </label>
          <button className="btn" onClick={onPredict} disabled={!file || loading}>
            {loading ? d.analyzing : d.analyze}
          </button>
          <p className="hint">{d.tip}</p>
        </section>

        <section className="panel result" aria-live="polite">
          {error && <p className="alert">{error}</p>}
          {data && !data.accepted && <p className="alert">{data.message}</p>}
          {!data && !error && <p className="empty">{d.empty}</p>}
          {r && (
            <>
              <span className={"pill " + (r.class === "Healthy" ? "ok" : "warn")}>{CLS[lang][r.class].type}</span>
              <h2>{nameOf(r.class)}</h2>
              <p>{d.conf}: <strong>{pct(r.confidence)}</strong></p>
              <ul className="bars">
                {Object.entries(r.probabilities)
                  .sort((a, b) => b[1] - a[1])
                  .map(([name, p]) => (
                    <li key={name}>
                      <div className="bar-top"><span>{nameOf(name)}</span><span>{pct(p)}</span></div>
                      <div className="track"><div className={"fill" + (name === r.class ? " top" : "")} style={{ width: p * 100 + "%" }} /></div>
                    </li>
                  ))}
              </ul>
              <p className="hint">{d.note}</p>
            </>
          )}
        </section>
      </div>

      {info && (
        <section className="panel info">
          <div className="info-grid">
            <div>
              <h2>{d.desc}</h2>
              <p>{info.about}</p>
            </div>
            {info.solutions && (
              <div>
                <h2>{d.sol}</h2>
                <ol>
                  {info.solutions.map(([title, text]) => (
                    <li key={title}><strong>{title}:</strong> {text}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
