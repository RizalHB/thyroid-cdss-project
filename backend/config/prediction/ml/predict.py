import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "..", "..", "models")

models = {
    "logistic_regression": joblib.load(os.path.join(MODEL_DIR, "logistic_regression.pkl")),
    "svm": joblib.load(os.path.join(MODEL_DIR, "svm.pkl")),
    "random_forest": joblib.load(os.path.join(MODEL_DIR, "random_forest.pkl")),
    "decision_tree": joblib.load(os.path.join(MODEL_DIR, "decision_tree.pkl")),
    "knn": joblib.load(os.path.join(MODEL_DIR, "knn.pkl")),
    "gradient_boosting": joblib.load(os.path.join(MODEL_DIR, "gradient_boosting.pkl")),
}

FEATURES = [
    "Age",
    "Gender",
    "Smoking",
    "Hx Smoking",
    "Hx Radiothreapy",
    "Thyroid Function",
    "Physical Examination",
    "Adenopathy",
    "Pathology",
    "Focality",
    "Risk",
    "T",
    "N",
    "M",
    "Stage",
    "Response"
]
GLOBAL_IMPORTANCE = {
    "Response": 40,
    "N": 25,
    "T": 20,
    "Stage": 15
}

RESPONSE_SCORES = {
    "Excellent": 10,
    "Indeterminate": 40,
    "Biochemical Incomplete": 75,
    "Structural Incomplete": 100
}

N_SCORES = {
    "N0": 10,
    "N1a": 60,
    "N1b": 100
}

T_SCORES = {
    "T1a": 10,
    "T1b": 20,
    "T2": 40,
    "T3a": 60,
    "T3b": 75,
    "T4a": 90,
    "T4b": 100
}

STAGE_SCORES = {
    "I": 10,
    "II": 30,
    "III": 55,
    "IVA": 85,
    "IVB": 100
}

def generate_xai_explanation(data, prediction, probability):
    response_value = data.get("Response")
    n_value = data.get("N")
    t_value = data.get("T")
    stage_value = data.get("Stage")

    response_score = RESPONSE_SCORES.get(response_value, 0)
    n_score = N_SCORES.get(n_value, 0)
    t_score = T_SCORES.get(t_value, 0)
    stage_score = STAGE_SCORES.get(stage_value, 0)

    drivers = [
        {
            "feature": "Response",
            "value": response_value,
            "impact": round((response_score / 100) * GLOBAL_IMPORTANCE["Response"], 2)
        },
        {
            "feature": "N",
            "value": n_value,
            "impact": round((n_score / 100) * GLOBAL_IMPORTANCE["N"], 2)
        },
        {
            "feature": "T",
            "value": t_value,
            "impact": round((t_score / 100) * GLOBAL_IMPORTANCE["T"], 2)
        },
        {
            "feature": "Stage",
            "value": stage_value,
            "impact": round((stage_score / 100) * GLOBAL_IMPORTANCE["Stage"], 2)
        }
    ]

    drivers = sorted(drivers, key=lambda x: x["impact"], reverse=True)

    if probability is None:
        risk_score = 0
    else:
        risk_score = round(probability * 100, 2)

    if prediction == "Yes":
        if risk_score >= 80:
            risk_level = "High Risk"
        elif risk_score >= 50:
            risk_level = "Moderate Risk"
        else:
            risk_level = "Low Risk"

    else:  # Prediction = No
        if risk_score >= 80:
            risk_level = "Low Risk"
        elif risk_score >= 50:
            risk_level = "Moderate Low Risk"
        else:
            risk_level = "Uncertain"

    if prediction == "Yes":
        summary = (
            f"High recurrence probability influenced primarily by {drivers[0]['feature']} "
            f"({drivers[0]['value']}) with advanced clinical staging patterns."
        )
    else:
        summary = (
            f"Lower recurrence likelihood due to less aggressive dominant factors, "
            f"with strongest influence from {drivers[0]['feature']} ({drivers[0]['value']})."
        )

    return {
        "risk_level": risk_level,
        "risk_score": risk_score,
        "drivers": drivers,
        "summary": summary
    }

def predict_patient(data, algorithm):
    if algorithm not in models:
        raise ValueError(f"Model {algorithm} tidak ditemukan")

    model = models[algorithm]

    cleaned_data = data.copy()

    if "Age" in cleaned_data and cleaned_data["Age"] != "":
        cleaned_data["Age"] = int(cleaned_data["Age"])

    df = pd.DataFrame([cleaned_data])
    df = df[FEATURES]

    prediction = model.predict(df)[0]

    # Fix: mapping 0/1 -> No/Yes jika model lama masih menghasilkan integer
    label_map = {0: "No", 1: "Yes"}
    if prediction in label_map:
        prediction = label_map[prediction]

        probability = None
    if hasattr(model, "predict_proba"):
        probability = model.predict_proba(df).max()

    probability_value = float(probability) if probability is not None else None

    explanation = generate_xai_explanation(
        cleaned_data,
        str(prediction),
        probability_value
    )

    return {
        "prediction": str(prediction),
        "probability": probability_value,
        "explanation": explanation
    }