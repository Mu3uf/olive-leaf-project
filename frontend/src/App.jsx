import { useState } from "react";

const API_URL = "http://localhost:8000/predict";

export default function App() {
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

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>Olive Leaf Disease Detection</h2>

      <input type="file" accept="image/*" onChange={onSelect} />

      {preview && (
        <div style={{ marginTop: 16 }}>
          <img src={preview} alt="preview" style={{ maxWidth: "100%", maxHeight: 300 }} />
        </div>
      )}

      {file && (
        <button onClick={onPredict} disabled={loading} style={{ marginTop: 16 }}>
          {loading ? "Analyzing..." : "Predict Disease"}
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && !data.accepted && <p style={{ color: "red" }}>{data.message}</p>}

      {data && data.accepted && (
        <div style={{ marginTop: 16 }}>
          <h3>
            {data.result.class.replace("_", " ")} ({(data.result.confidence * 100).toFixed(1)}%)
          </h3>
          {Object.entries(data.result.probabilities)
            .sort((a, b) => b[1] - a[1])
            .map(([name, p]) => (
              <div key={name}>
                {name.replace("_", " ")}: {(p * 100).toFixed(1)}%
              </div>
            ))}
        </div>
      )}
    </div>
  );
}