from django.urls import path
from .views import (
    ApplicantListView,
    ApplicantDetailView,
    ApplicantSyncView,
    PositionListView,
    OCMemberListCreateView,
    OCMemberDeleteView,
)


urlpatterns = [
    path("applicants/", ApplicantListView.as_view(), name="applicant-list"),
    path("applicants/<int:pk>/", ApplicantDetailView.as_view(), name="applicant-detail"),
    path("applicants/sync/", ApplicantSyncView.as_view(), name="applicant-sync"),

    path("positions/", PositionListView.as_view(), name="position-list"),
    path("oc-members/", OCMemberListCreateView.as_view(), name="oc-member-list-create"),
    path("oc-members/<int:pk>/", OCMemberDeleteView.as_view(), name="oc-member-delete"),
]