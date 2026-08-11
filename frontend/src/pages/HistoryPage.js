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
    margin: "0 auto"
  },
  headerCard: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px 28px",
    boxShadow: "0 10px 30px rgba(31, 71, 136, 0.08)",
    border: "1px solid #e6eef8",
    marginBottom: "24px"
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
    fontSize: "15px"
  },
  patientCard: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "22px",
    boxShadow: "0 10px 28px rgba(22, 50, 79, 0.08)",
    border: "1px solid #e5edf7",
    marginBottom: "20px"
  },
  patientTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "18px"
  },
  patientMeta: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "12px",
    marginBottom: "18px"
  },
  metaBox: {
    background: "#f7fbff",
    border: "1px solid #e1edf9",
    borderRadius: "14px",
    padding: "12px 14px"
  },
  metaLabel: {
    fontSize: "12px",
    color: "#6d8099",
    marginBottom: "6px"
  },
  metaValue: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#183b56"
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#183b56",
    marginBottom: "12px"
  },
  predictionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "12px",
    marginBottom: "20px"
  },
  predictionBox: {
  background: "linear-gradient(35deg, #eff7ff 0%, #f7fffd 100%)",
  border: "1px solid #dbeafb",
  borderRadius: "4px",
  padding: "2px 4px",
  fontSize: "6px",
  lineHeight: "1.1",
  minHeight: "unset",
  letterSpacing: "0.2px"
},
  predictionAlgo: {
    fontSize: "12px",
    color: "#5d7695",
    marginBottom: "6px",
    textTransform: "uppercase",
    fontWeight: 700
  },
  predictionValue: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#133b5c"
  },
  predictionProb: {
    marginTop: "6px",
    color: "#56718d",
    fontSize: "14px"
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
    marginBottom: "18px"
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
  algoPanel: {
    background: "#f8fbff",
    border: "1px solid #e2ecf7",
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "18px"
  },
  algoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "10px"
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#ffffff",
    border: "1px solid #dde9f5",
    borderRadius: "12px",
    padding: "10px 12px",
    color: "#26435f",
    fontSize: "14px",
    fontWeight: 500
  },
  actionRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },
  primaryButton: {
    background: "linear-gradient(135deg, #1f6feb 0%, #2d8cff 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    padding: "11px 18px",
    fontWeight: 700,
    cursor: "pointer"
  },
  secondaryButton: {
    background: "#edf4fb",
    color: "#26435f",
    border: "1px solid #d6e4f2",
    borderRadius: "12px",
    padding: "11px 18px",
    fontWeight: 700,
    cursor: "pointer"
  },
  dangerButton: {
    background: "#fff1f2",
    color: "#b42318",
    border: "1px solid #fecdd3",
    borderRadius: "12px",
    padding: "11px 18px",
    fontWeight: 700,
    cursor: "pointer"
  },
  empty: {
    textAlign: "center",
    background: "#ffffff",
    borderRadius: "18px",
    padding: "40px",
    color: "#60758f",
    border: "1px solid #e3ebf5"
  },
    riskBadge: {
    display: "inline-block",
    marginTop: "8px",
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
    background: "#fde68a",
    color: "#92400e"
  },

  riskBarWrap: {
    marginTop: "10px",
    background: "#e5edf7",
    borderRadius: "999px",
    height: "10px",
    overflow: "hidden"
  },

  riskBar: {
    height: "100%",
    borderRadius: "999px",
    background: "linear-gradient(90deg, #ef4444 0%, #f59e0b 50%, #10b981 100%)"
  },

  driverSection: {
    marginTop: "14px",
    paddingTop: "12px",
    borderTop: "1px solid #dbe7f3"
  },

  driverRow: {
    marginBottom: "10px"
  },

  driverTop: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    color: "#26435f",
    marginBottom: "4px"
  },

  driverBarBg: {
    width: "100%",
    height: "8px",
    background: "#e8eef7",
    borderRadius: "999px",
    overflow: "hidden"
  },

  driverBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #1f6feb 0%, #60a5fa 100%)"
  },

  summaryBox: {
    marginTop: "14px",
    background: "#f8fbff",
    border: "1px solid #dce8f5",
    borderRadius: "12px",
    padding: "12px",
    fontSize: "13px",
    color: "#36506c",
    lineHeight: 1.5
  }
};

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [models, setModels] = useState([]);
  const [editingPatientId, setEditingPatientId] = useState(null);
  const [editData, setEditData] = useState({});
  const [editPatientName, setEditPatientName] = useState("");
  const [editAlgorithms, setEditAlgorithms] = useState([]);
  const [saving, setSaving] = useState(false);

  const loadHistory = () => {
    axios
      .get(`${API_URL}/history/`)
      .then((res) => {
        setHistory(res.data || []);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const loadModels = () => {
    axios
      .get(`${API_URL}/models/`)
      .then((res) => {
        setModels(res.data.available_models || []);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    loadHistory();
    loadModels();
  }, []);

  const resetEditState = () => {
    setEditingPatientId(null);
    setEditPatientName("");
    setEditData({});
    setEditAlgorithms([]);
  };

  const handleDelete = async (patientId) => {
    const ok = window.confirm("Hapus seluruh riwayat pasien ini?");
    if (!ok) return;

    try {
      await axios.delete(`${API_URL}/history/patient/${patientId}/delete/`);
      loadHistory();
    } catch (err) {
      console.error(err);
      alert("Failed to delete patient history");
    }
  };

  const handleEditClick = (patient) => {
    setEditingPatientId(patient.patient_id);
    setEditPatientName(patient.patient_name || "");
    setEditData(patient.input_data || {});
    setEditAlgorithms((patient.predictions || []).map((item) => item.algorithm));
  };

  const handleEditChange = (field, value) => {
    setEditData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAlgorithmChange = (algorithm) => {
    setEditAlgorithms((prev) => {
      if (prev.includes(algorithm)) {
        return prev.filter((item) => item !== algorithm);
      }
      return [...prev, algorithm];
    });
  };

  const handleSaveEdit = async (patientId) => {
    if (saving) return;

    if (!editPatientName.trim()) {
      alert("Patient Name wajib diisi");
      return;
    }

    for (const field of fields) {
      const value = editData[field.name];
      if (value === undefined || value === null || value === "") {
        alert(`Field "${field.name}" wajib diisi`);
        return;
      }
    }

    if (!editAlgorithms.length) {
      alert("Pilih minimal 1 model");
      return;
    }

    setSaving(true);

    try {
      await axios.put(`${API_URL}/history/patient/${patientId}/edit/`, {
        patient_name: editPatientName.trim(),
        data: editData,
        algorithms: editAlgorithms
      });

      resetEditState();
      loadHistory();
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.error || "Failed to update patient data");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerCard}>
          <h1 style={styles.title}>Patient Prediction History</h1>
          <div style={styles.subtitle}>
            Kelola data pasien, sinkronkan model aktif, dan lakukan prediksi ulang
            secara otomatis.
          </div>
        </div>

        {!history.length ? (
          <div style={styles.empty}>Belum ada riwayat prediksi.</div>
        ) : (
          history.map((patient) => {
            const isEditing = editingPatientId === patient.patient_id;
            const data = isEditing ? editData : patient.input_data || {};

            return (
              <div key={patient.patient_id} style={styles.patientCard}>
                <div style={styles.patientTop}>
                  <div>
                    <div style={styles.sectionTitle}>
                      {isEditing ? "Edit Patient Record" : (patient.patient_name || "Unnamed Patient")}
                    </div>
                    <div style={{ color: "#6a7f98", fontSize: "14px" }}>
                      Patient ID: {patient.patient_id}
                    </div>
                  </div>

                  <div style={styles.actionRow}>
                    {isEditing ? (
                      <>
                        <button
                          style={styles.primaryButton}
                          onClick={() => handleSaveEdit(patient.patient_id)}
                          disabled={saving}
                        >
                          {saving ? "Saving..." : "Save Changes"}
                        </button>
                        <button style={styles.secondaryButton} onClick={resetEditState}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          style={styles.secondaryButton}
                          onClick={() => handleEditClick(patient)}
                        >
                          Edit
                        </button>
                        <button
                          style={styles.dangerButton}
                          onClick={() => handleDelete(patient.patient_id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div style={styles.patientMeta}>
                  <div style={styles.metaBox}>
                    <div style={styles.metaLabel}>Patient Name</div>
                    <div style={styles.metaValue}>
                      {isEditing ? (
                        <input
                          style={styles.input}
                          type="text"
                          value={editPatientName}
                          onChange={(e) => setEditPatientName(e.target.value)}
                        />
                      ) : (
                        patient.patient_name || "-"
                      )}
                    </div>
                  </div>

                  <div style={styles.metaBox}>
                    <div style={styles.metaLabel}>Total Predictions</div>
                    <div style={styles.metaValue}>
                      {(patient.predictions || []).length}
                    </div>
                  </div>

                  <div style={styles.metaBox}>
                    <div style={styles.metaLabel}>Algorithms Used</div>
                    <div style={styles.metaValue}>
                      {isEditing
                        ? editAlgorithms.length
                          ? editAlgorithms.map((item) => item.replaceAll("_", " ").toUpperCase()).join(", ")
                          : "-"
                        : (patient.predictions || [])
                            .map((item) => item.algorithm.replaceAll("_", " ").toUpperCase())
                            .join(", ")}
                    </div>
                  </div>
                </div>

                <div style={styles.sectionTitle}>Prediction Results</div>
                <div style={styles.predictionGrid}>
                  {(patient.predictions || []).length ? (
                    patient.predictions.map((item) => {
  const explanation = item.explanation || {};
  const drivers = explanation.drivers || [];
  const riskScore = explanation.risk_score || 0;

  return (
    <div key={item.id} style={styles.predictionBox}>
      <div style={styles.predictionAlgo}>
        {item.algorithm.replaceAll("_", " ")}
      </div>

      <div style={styles.predictionValue}>
        {item.prediction}
      </div>

      <div style={styles.predictionProb}>
        Probability:{" "}
        {item.probability !== null && item.probability !== undefined
          ? `${(item.probability * 100).toFixed(2)}%`
          : "-"}
      </div>

      {explanation.risk_level && (
        <>
          <div
  style={{
    ...styles.riskBadge,
    background:
      explanation.risk_level === "High Risk"
        ? "#fee2e2"
        : explanation.risk_level === "Moderate Risk"
        ? "#fef3c7"
        : "#dcfce7",
    color:
      explanation.risk_level === "High Risk"
        ? "#b91c1c"
        : explanation.risk_level === "Moderate Risk"
        ? "#92400e"
        : "#166534"
  }}
>
  {explanation.risk_level}
</div>

          <div style={styles.riskBarWrap}>
            <div
              style={{
                ...styles.riskBar,
                width: `${Math.min(riskScore, 100)}%`
              }}
            />
          </div>

          <div style={styles.driverSection}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "10px",
                color: "#183b56"
              }}
            >
              Driver Contribution
            </div>

            {drivers.map((driver, index) => (
              <div key={index} style={styles.driverRow}>
                <div style={styles.driverTop}>
                  <span>
                    {driver.feature}: {driver.value}
                  </span>
                  <span>+{driver.impact}%</span>
                </div>

                <div style={styles.driverBarBg}>
                  <div
                    style={{
                      ...styles.driverBarFill,
                      width: `${Math.min(driver.impact, 100)}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={styles.summaryBox}>
            <strong>Clinical Summary:</strong><br />
            {explanation.summary}
          </div>
        </>
      )}
    </div>
  );
})
                  ) : (
                    <div style={{ color: "#6a7f98" }}>Belum ada hasil prediksi.</div>
                  )}
                </div>

                {isEditing && (
                  <>
                    <div style={styles.sectionTitle}>Active Models</div>
                    <div style={styles.algoPanel}>
                      <div style={styles.algoGrid}>
                        {models.map((model) => (
                          <label key={model} style={styles.checkboxLabel}>
                            <input
                              type="checkbox"
                              checked={editAlgorithms.includes(model)}
                              onChange={() => handleAlgorithmChange(model)}
                            />
                            {model.replaceAll("_", " ").toUpperCase()}
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div style={styles.sectionTitle}>Clinical Input Data</div>
                <div style={styles.formGrid}>
                  {fields.map((field) => (
                    <div key={field.name} style={styles.fieldWrap}>
                      <label style={styles.label}>{field.name}</label>

                      {isEditing ? (
                        field.type === "select" ? (
                          <select
                            style={styles.input}
                            value={data[field.name] || ""}
                            onChange={(e) => handleEditChange(field.name, e.target.value)}
                          >
                            <option value="">Select</option>
                            {field.options.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            style={styles.input}
                            type="number"
                            value={data[field.name] || ""}
                            onChange={(e) => handleEditChange(field.name, e.target.value)}
                          />
                        )
                      ) : (
                        <div style={styles.metaBox}>
                          <div style={styles.metaValue}>{data[field.name] || "-"}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}