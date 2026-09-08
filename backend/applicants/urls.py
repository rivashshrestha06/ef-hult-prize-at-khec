from django.urls import path
from .views import (
    ApplicantListView,
    ApplicantDetailView,
    ApplicantSyncView,
)


urlpatterns = [
    path("applicants/", ApplicantListView.as_view(), name="applicant-list"),
    path("applicants/<int:pk>/", ApplicantDetailView.as_view(), name="applicant-detail"),
    path("applicants/sync/", ApplicantSyncView.as_view(), name="applicant-sync"),
]