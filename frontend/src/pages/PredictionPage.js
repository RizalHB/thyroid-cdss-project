import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

const fields = [
  { name: "Age", type: "number" },

  { name: "Gender", type: "select", options: ["F", "M"] },

  { name: "Smoking", type: "select", options: ["No", "Yes"] },
  { name: "Hx Smoking", type: "select", options: ["No", "Yes"] },
  { name: "Hx Radiothreapy", type: "select", options: ["No", "Yes"] },

  {
    name: "Thyroid Function",
    type: "select",
    options: [
      "Euthyroid",
      "Subclinical Hypothyroidism",
      "Clinical Hypothyroidism",
      "Subclinical Hyperthyroidism",
      "Clinical Hyperthyroidism"
    ]
  },

  {
    name: "Physical Examination",
    type: "select",
    options: [
      "Normal",
      "Single nodular goiter-left",
      "Single nodular goiter-right",
      "Multinodular goiter",
      "Diffuse goiter"
    ]
  },

  {
    name: "Adenopathy",
    type: "select",
    options: ["No", "Right", "Left", "Bilateral", "Posterior", "Extensive"]
  },

  {
    name: "Pathology",
    type: "select",
    options: ["Micropapillary", "Papillary", "Follicular", "Hurthel cell"]
  },

  { name: "Focality", type: "select", options: ["Uni-Focal", "Multi-Focal"] },

  { name: "Risk", type: "select", options: ["Low", "Intermediate", "High"] },

  {
    name: "T",
    type: "select",
    options: ["T1a", "T1b", "T2", "T3a", "T3b", "T4a", "T4b"]
  },

  { name: "N", type: "select", options: ["N0", "N1a", "N1b"] },
  { name: "M", type: "select", options: ["M0", "M1"] },

  {
    name: "Stage",
    type: "select",
    options: ["I", "II", "III", "IVA", "IVB"]
  },

  {
    name: "Response",
    type: "select",
    options: [
      "Excellent",
      "Indeterminate",
      "Biochemical Incomplete",
      "Structural Incomplete"
    ]
  }
];

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f4f8ff 0%, #eef7f7 100%)",
    padding: "32px"
  },
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.4fr 0.8fr",
    gap: "24px"
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 10px 30px rgba(31, 71, 136, 0.08)",
    border: "1px solid #e6eef8"
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700,
    color: "#16324f"
  },
  subtitle: {
    marginTop: "8px",
    color: "#5f7490",
    fontSize: "15px",
    marginBottom: "22px"
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px"
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#36506c"
  },
  input: {
    padding: "11px 12px",
    borderRadius: "12px",
    border: "1px solid #cfe0f2",
    background: "#fbfdff",
    fontSize: "14px",
    outline: "none"
  },
  button: {
    marginTop: "22px",
    background: "linear-gradient(135deg, #1f6feb 0%, #2d8cff 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    padding: "12px 18px",
    fontWeight: 700,
    cursor: "pointer"
  },
  resultBox: {
    background: "linear-gradient(135deg, #eff7ff 0%, #f7fffd 100%)",
    border: "1px solid #dbeafb",
    borderRadius: "18px",
    padding: "18px",
    marginTop: "16px"
  },
  resultLine: {
    marginBottom: "12px",
    color: "#183b56",
    fontSize: "15px"
  }
};

export default function PredictionPage() {
  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [formData, setFormData] = useState({});
  const [algorithm, setAlgorithm] = useState("");
  const [models, setModels] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/models/`)
      .then((res) => {
        setModels(res.data.available_models || []);
      })
      .catch((err) => {
        console.error("Gagal memuat model:", err);
      });
  }, []);

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePredict = async () => {
    if (loading) return;

    if (!patientName.trim()) {
      alert("Patient Name wajib diisi");
      return;
    }

    if (!algorithm) {
      alert("Pilih model terlebih dahulu");
      return;
    }

    for (const field of fields) {
      const value = formData[field.name];
      if (value === undefined || value === null || value === "") {
        alert(`Field "${field.name}" wajib diisi`);
        return;
      }
    }

    setLoading(true);

    const payload = {
      algorithm,
      data: formData,
      patient_name: patientName.trim(),
      patient_id: patientId
    };

    try {
      const res = await axios.post(`${API_URL}/predict/`, payload);
      setResult(res.data);
      setPatientId(res.data.patient_id || "");
    } catch (err) {
      console.error("Prediction error:", err);
      alert(err?.response?.data?.error || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>Thyroid Cancer Prediction</h1>
          <div style={styles.subtitle}>
            Input data klinis pasien dan jalankan prediksi dengan model yang dipilih.
          </div>

          <div style={styles.formGrid}>
            <div style={styles.fieldWrap}>
              <label style={styles.label}>Patient Name</label>
              <input
                style={styles.input}
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />
            </div>

            <div style={styles.fieldWrap}>
              <label style={styles.label}>Patient ID</label>
              <input style={styles.input} type="text" value={patientId} readOnly />
            </div>

            <div style={styles.fieldWrap}>
              <label style={styles.label}>Algorithm</label>
              <select
                style={styles.input}
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
              >
                <option value="">Select Model</option>
                {models.map((m) => (
                  <option key={m} value={m}>
                    {m.replaceAll("_", " ").toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {fields.map((f) => (
              <div key={f.name} style={styles.fieldWrap}>
                <label style={styles.label}>{f.name}</label>

                {f.type === "select" ? (
                  <select
                    style={styles.input}
                    value={formData[f.name] || ""}
                    onChange={(e) => handleChange(f.name, e.target.value)}
                  >
                    <option value="">Select</option>
                    {f.options.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    style={styles.input}
                    type="number"
                    value={formData[f.name] || ""}
                    onChange={(e) => handleChange(f.name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <button style={styles.button} onClick={handlePredict} disabled={loading}>
            {loading ? "Predicting..." : "Predict"}
          </button>
        </div>

        <div style={styles.card}>
          <h2 style={{ ...styles.title, fontSize: "24px" }}>Prediction Result</h2>
          <div style={styles.subtitle}>
            Hasil prediksi terbaru akan tampil di panel ini.
          </div>

          {result ? (
            <div style={styles.resultBox}>
              <div style={styles.resultLine}>
                <b>Patient ID:</b> {result.patient_id}
              </div>
              <div style={styles.resultLine}>
                <b>Patient Name:</b> {result.patient_name}
              </div>
              <div style={styles.resultLine}>
                <b>Algorithm:</b> {result.algorithm.replaceAll("_", " ").toUpperCase()}
              </div>
              <div style={styles.resultLine}>
                <b>Prediction:</b> {result.prediction}
              </div>
              <div style={styles.resultLine}>
                <b>Probability:</b>{" "}
                {result.probability !== null && result.probability !== undefined
                  ? `${(result.probability * 100).toFixed(2)}%`
                  : "-"}
              </div>
            </div>
          ) : (
            <div style={{ color: "#60758f" }}>No prediction yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}