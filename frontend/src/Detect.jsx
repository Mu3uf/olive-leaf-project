import { useState } from "react";
 
const label = (name) => {
  const t = name.replace("_", " ");
  return t[0].toUpperCase() + t.slice(1);
};
const pct = (p) => (p * 100).toFixed(1) + "%";
 
// Use the same host the page was opened from, so it also works from a phone on the same Wi-Fi
const API_URL = `https://declared-segments-mathematics-rotary.trycloudflare.com/predict`;
 
const TYPE = {
  Healthy: "Healthy leaf",
  "Dasineura oleae": "Insect pest",
  "Prays oleae": "Insect pest",
  Salinity: "Soil stress",
  nutrient_deficiency: "Nutrition",
};
 
export const INFO = {
  "Dasineura oleae": {
    about: "The larvae feed on the internal leaf tissues, causing swellings and galls on leaves, young shoots, and flowers. This leads to tissue damage, leaf deformation, and reduced plant functions. Each gall contains one larva. This is an insect pest, not a fungal or bacterial disease.",
    solutions: [
      ["Removing infected parts", "Cut off leaves and branches that show swellings or damage."],
      ["Disposing of infected parts", "Collect and destroy infected leaves and branches to reduce the spread of the insect."],
      ["Regular inspection", "Check olive trees regularly to find the insect early, especially on young leaves and new branches."],
      ["Protecting beneficial insects", "Protect natural insects that help reduce the number of pests."],
      ["Using suitable pesticides", "Apply approved insecticides when necessary and under the guidance of an agricultural expert."],
      ["Early treatment", "Start treatment early, before the larvae enter the leaf tissues, because they become harder to control later."],
    ],
  },
  "Prays oleae": {
    about: "The larvae attack different parts of the olive tree, including leaves, flowers, and fruits. They cause damage by feeding on leaf tissues, destroying flower buds, and entering young olive fruits. This can lead to reduced flowering, premature fruit drop, and significant crop losses.",
    solutions: [
      ["Removing infected parts", "Remove damaged leaves, flowers, and fallen fruits to reduce the spread of the insect."],
      ["Regular inspection", "Check olive trees regularly, especially during flowering and fruit development."],
      ["Collecting fallen fruits", "Collect and remove fallen olive fruits to reduce the number of insects."],
      ["Protecting beneficial insects", "Protect natural insects that help control the olive moth."],
      ["Using suitable pesticides", "Apply approved insecticides when necessary and under the guidance of an agricultural expert."],
      ["Early treatment", "Control the insect during its early stages, before the larvae enter the fruits, because they become harder to reach later."],
    ],
  },
  nutrient_deficiency: {
    about: "Nutrient deficiency happens when olive trees do not get enough important nutrients from the soil, such as nitrogen, potassium, iron, and phosphorus. These nutrients are needed for healthy growth and fruit production. A lack of nutrients can cause yellow leaves, weak branches, slow growth, and poor flowering. It can also reduce the number and size of olive fruits. If the problem continues for a long time, the tree may become weak and produce fewer olives. Providing the tree with the right fertilizers can help improve its health and growth.",
    solutions: [
      ["Using suitable fertilizers", "Add the right fertilizers to provide olive trees with the nutrients they need."],
      ["Soil testing", "Test the soil to identify which nutrients are missing."],
      ["Regular fertilization", "Apply fertilizers at the correct time and in suitable amounts to support healthy tree growth."],
      ["Adding organic matter", "Use natural fertilizers such as compost to improve soil quality and provide nutrients."],
      ["Leaf spraying", "Apply suitable nutrient sprays to the leaves when the tree needs quick nutrient support."],
      ["Regular monitoring", "Check the leaves and branches regularly to notice signs of nutrient deficiency early."],
    ],
  },
  Salinity: {
    about: "Soil salinity happens when too much salt builds up in the soil. High salt levels make it difficult for olive trees to absorb enough water and nutrients. This can cause the edges and tips of the leaves to turn brown and dry. In severe cases, the brown areas may spread across the leaves, causing them to dry out and fall off. High salinity can also cause weak growth, damage to the roots, and a decrease in olive fruit production. If the problem continues for a long time, it can affect the overall health of the tree.",
    solutions: [
      ["Soil washing", "Use enough water to wash away extra salts from the soil, while making sure the water can drain properly."],
      ["Improving soil drainage", "Make sure water does not collect around the tree roots, as poor drainage can increase salinity problems."],
      ["Using suitable irrigation water", "Use water with low salt levels to prevent more salt from building up in the soil."],
      ["Adding organic matter", "Add natural fertilizers, such as compost, to improve soil quality and help the soil hold water."],
      ["Using agricultural gypsum", "Add gypsum when needed, especially in soil with high sodium levels, based on soil test results."],
      ["Testing soil and water", "Test the soil and irrigation water regularly to check salt levels and choose the right treatment."],
    ],
  },
  Healthy: {
    about: "A healthy olive leaf is green on the upper side and silver-gray on the lower side. It has a long, narrow shape and a smooth surface. The leaf should be free from brown spots, holes, yellow areas, and damage. Healthy leaves help the olive tree grow properly, produce food, and maintain good fruit production.",
  },
};
 
export default function Detect() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
 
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
  const info = r && INFO[r.class];
  return (
    <>
      <header className="pagehead">
        <span className="eyebrow">Leaf check</span>
        <h1>Check an olive leaf</h1>
        <p className="lead">Upload a clear photo of a single leaf. The model estimates its condition and shows what you can do about it.</p>
      </header>
 
      <div className="workspace">
        <section className="panel">
          <label className="drop">
            {preview ? (
              <img src={preview} alt="Selected olive leaf" />
            ) : (
              <span><strong>Choose a leaf photo</strong>Close-up, good light, one leaf</span>
            )}
            <input type="file" accept="image/*" onChange={onSelect} />
          </label>
          <button className="btn" onClick={onPredict} disabled={!file || loading}>
            {loading ? "Analyzing..." : "Analyze leaf"}
          </button>
          <p className="hint">Tip: photograph the upper side of the leaf on a plain background.</p>
        </section>
 
        <section className="panel result" aria-live="polite">
          {error && <p className="alert">{error}</p>}
          {data && !data.accepted && <p className="alert">{data.message}</p>}
          {!data && !error && <p className="empty">Your result will appear here.</p>}
          {r && (
            <>
              <span className={"pill " + (r.class === "Healthy" ? "ok" : "warn")}>{TYPE[r.class]}</span>
              <h2>{label(r.class)}</h2>
              <p>Confidence: <strong>{pct(r.confidence)}</strong></p>
              <ul className="bars">
                {Object.entries(r.probabilities)
                  .sort((a, b) => b[1] - a[1])
                  .map(([name, p]) => (
                    <li key={name}>
                      <div className="bar-top"><span>{label(name)}</span><span>{pct(p)}</span></div>
                      <div className="track"><div className={"fill" + (name === r.class ? " top" : "")} style={{ width: p * 100 + "%" }} /></div>
                    </li>
                  ))}
              </ul>
              <p className="hint">A model estimate. Confirm with an agricultural specialist.</p>
            </>
          )}
        </section>
      </div>
 
      {info && (
        <section className="panel info">
          <div className="info-grid">
            <div>
              <h2>Description</h2>
              <p>{info.about}</p>
            </div>
            {info.solutions && (
              <div>
                <h2>Solutions</h2>
                <ol>
                  {info.solutions.map(([t, d]) => (
                    <li key={t}><strong>{t}:</strong> {d}</li>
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
 