from django.db import models
import uuid


def generate_patient_id():
    return "PT-" + str(uuid.uuid4())[:8]


class Patient(models.Model):
    id = models.BigAutoField(primary_key=True)
    patient_id = models.CharField(max_length=50, unique=True, default=generate_patient_id)
    patient_name = models.CharField(max_length=100, null=True, blank=True)
    input_data = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.patient_id} - {self.patient_name or 'Unknown'}"


class PredictionResult(models.Model):
    id = models.BigAutoField(primary_key=True)
    patient = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name="predictions"
    )
    algorithm = models.CharField(max_length=50)
    prediction = models.CharField(max_length=50)
    probability = models.FloatField(default=0, null=True, blank=True)
    explanation = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("patient", "algorithm")

    def __str__(self):
        return f"{self.patient.patient_id} - {self.algorithm}"