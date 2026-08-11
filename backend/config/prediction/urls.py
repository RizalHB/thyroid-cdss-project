from django.urls import path
from . import views

urlpatterns = [
    path('models/', views.models),
    path('predict/', views.predict),
    path('features/', views.features),
    path('history/', views.history),
    path('history/<int:id>/', views.delete_history),
    path('history/patient/<str:patient_id>/delete/', views.delete_patient_history),
    path('history/patient/<str:patient_id>/edit/', views.update_patient_history),
    path('performance/', views.performance),
]