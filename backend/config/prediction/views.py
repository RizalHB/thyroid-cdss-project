from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Avg
from django.db import transaction

from .ml.predict import predict_patient
from .models import Patient, PredictionResult, generate_patient_id


AVAILABLE_MODELS = [
    "logistic_regression",
    #"svm",
    #"random_forest",
    #"decision_tree",
    #"knn",
    #"gradient_boosting"
]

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

FIELD_OPTIONS = {
    "Gender": ["F", "M"],
    "Smoking": ["No", "Yes"],
    "Hx Smoking": ["No", "Yes"],
    "Hx Radiothreapy": ["No", "Yes"],

    "Thyroid Function": [
        "Euthyroid",
        "Subclinical Hypothyroidism",
        "Clinical Hypothyroidism",
        "Subclinical Hyperthyroidism",
        "Clinical Hyperthyroidism"
    ],

    "Physical Examination": [
        "Normal",
        "Single nodular goiter-left",
        "Single nodular goiter-right",
        "Multinodular goiter",
        "Diffuse goiter"
    ],

    "Adenopathy": [
        "No",
        "Right",
        "Left",
        "Bilateral",
        "Posterior",
        "Extensive"
    ],

    "Pathology": [
        "Micropapillary",
        "Papillary",
        "Follicular",
        "Hurthel cell"
    ],

    "Focality": ["Uni-Focal", "Multi-Focal"],

    "Risk": ["Low", "Intermediate", "High"],

    "T": ["T1a", "T1b", "T2", "T3a", "T3b", "T4a", "T4b"],

    "N": ["N0", "N1a", "N1b"],
    "M": ["M0", "M1"],

    "Stage": ["I", "II", "III", "IVA", "IVB"],

    "Response": [
        "Excellent",
        "Indeterminate",
        "Biochemical Incomplete",
        "Structural Incomplete"
    ],

    "Recurred": ["No", "Yes"]
}


def validate_input_data(data):
    errors = {}

    for field in FEATURES:
        value = data.get(field)

        if value is None or value == "":
            errors[field] = f"{field} wajib diisi"
            continue

        if field == "Age":
            try:
                age = int(value)
                if age < 0:
                    errors[field] = "Age tidak boleh negatif"
            except (ValueError, TypeError):
                errors[field] = "Age harus berupa angka"
        elif field in FIELD_OPTIONS:
            if value not in FIELD_OPTIONS[field]:
                errors[field] = f"Nilai {field} tidak valid"

    return errors


def serialize_patient(patient):
    return {
        "patient_id": patient.patient_id,
        "patient_name": patient.patient_name,
        "created_at": patient.created_at,
        "input_data": patient.input_data,
        "predictions": [
            {
                "id": row.id,
                "algorithm": row.algorithm,
                "prediction": row.prediction,
                "probability": row.probability,
                "explanation": row.explanation
            }
            for row in patient.predictions.all().order_by("algorithm")
        ]
    }


@api_view(['GET'])
def models(request):
    return Response({
        "available_models": AVAILABLE_MODELS
    })


@api_view(['GET'])
def features(request):
    return Response({
        "features": FEATURES
    })


@api_view(['POST'])
def predict(request):
    payload = request.data

    algorithm = payload.get("algorithm")
    data = payload.get("data", {})
    patient_name = (payload.get("patient_name") or "").strip()
    patient_id = payload.get("patient_id")

    if algorithm not in AVAILABLE_MODELS:
        return Response({"error": "Algorithm tidak valid"}, status=400)

    errors = validate_input_data(data)
    if errors:
        return Response({"error": "Validasi gagal", "details": errors}, status=400)

    if not patient_id:
        patient_id = generate_patient_id()

    patient, created = Patient.objects.get_or_create(
        patient_id=patient_id,
        defaults={
            "patient_name": patient_name,
            "input_data": data
        }
    )

    if not created:
        patient.patient_name = patient_name or patient.patient_name
        patient.input_data = data
        patient.save()

    result = predict_patient(data.copy(), algorithm)

    prediction_row, _ = PredictionResult.objects.update_or_create(
        patient=patient,
        algorithm=algorithm,
        defaults={
            "prediction": result["prediction"],
            "probability": result["probability"],
            "explanation": result["explanation"]
        }
    )

    return Response({
        "patient_id": patient.patient_id,
        "patient_name": patient.patient_name,
        "algorithm": algorithm,
        "input_data": patient.input_data,
        "prediction": prediction_row.prediction,
        "probability": prediction_row.probability,
        "explanation": prediction_row.explanation
    })


@api_view(['GET'])
def history(request):
    patients = Patient.objects.all().prefetch_related("predictions").order_by("-created_at")
    return Response([serialize_patient(patient) for patient in patients])


@api_view(['DELETE'])
def delete_history(request, id):
    deleted_count, _ = PredictionResult.objects.filter(id=id).delete()
    return Response({
        "message": "deleted",
        "deleted_count": deleted_count
    })


@api_view(['DELETE'])
def delete_patient_history(request, patient_id):
    deleted_count, _ = Patient.objects.filter(patient_id=patient_id).delete()
    return Response({
        "message": "deleted",
        "deleted_count": deleted_count
    })


@api_view(['PUT'])
def update_patient_history(request, patient_id):
    try:
        patient = Patient.objects.get(patient_id=patient_id)
    except Patient.DoesNotExist:
        return Response({"error": "Patient not found"}, status=404)

    patient_name = (request.data.get("patient_name") or "").strip()
    data = request.data.get("data", {})
    algorithms = request.data.get("algorithms", [])

    if not isinstance(algorithms, list):
        return Response({"error": "Algorithms harus berupa list"}, status=400)

    invalid_algorithms = [algo for algo in algorithms if algo not in AVAILABLE_MODELS]
    if invalid_algorithms:
        return Response({
            "error": "Ada algorithm tidak valid",
            "details": invalid_algorithms
        }, status=400)

    errors = validate_input_data(data)
    if errors:
        return Response({"error": "Validasi gagal", "details": errors}, status=400)

    with transaction.atomic():
        patient.patient_name = patient_name
        patient.input_data = data
        patient.save()

        PredictionResult.objects.filter(patient=patient).exclude(
            algorithm__in=algorithms
        ).delete()

        updated_predictions = []
        for algorithm in algorithms:
            result = predict_patient(data.copy(), algorithm)

            prediction_row, _ = PredictionResult.objects.update_or_create(
                patient=patient,
                algorithm=algorithm,
                defaults={
                    "prediction": result["prediction"],
                    "probability": result["probability"],
                    "explanation": result["explanation"]
                }
            )

            updated_predictions.append({
                "id": prediction_row.id,
                "algorithm": prediction_row.algorithm,
                "prediction": prediction_row.prediction,
                "probability": prediction_row.probability
            })

    refreshed_patient = Patient.objects.prefetch_related("predictions").get(patient_id=patient_id)
    return Response(serialize_patient(refreshed_patient))


@api_view(['GET'])
def performance(request):
    result = []

    for algo in AVAILABLE_MODELS:
        rows = PredictionResult.objects.filter(algorithm=algo)
        total = rows.count()
        total_yes = rows.filter(prediction__iexact="Yes").count()
        total_no = rows.filter(prediction__iexact="No").count()
        avg_probability = rows.aggregate(avg=Avg("probability"))["avg"] or 0

        result.append({
            "algorithm": algo,
            "total_predictions": total,
            "total_yes": total_yes,
            "total_no": total_no,
            "average_probability": round(avg_probability * 100, 2)
        })

    return Response(result)