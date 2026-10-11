from rest_framework.permissions import IsAuthenticated
import logging
from datetime import datetime

from django.conf import settings
from django.utils import timezone
from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status

from .models import Applicant, Position, PositionPreference, OCMember, GraphicsTask, GraphicsSubmission
from .serializers import ApplicantSerializer, PositionSerializer, OCMemberSerializer, GraphicsTaskSerializer, GraphicsSubmissionSerializer


logger = logging.getLogger(__name__)


class ApplicantListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Applicant.objects.all().order_by("-id")
    serializer_class = ApplicantSerializer


class ApplicantDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Applicant.objects.all()
    serializer_class = ApplicantSerializer


class ApplicantSyncView(generics.GenericAPIView):
    serializer_class = ApplicantSerializer

    def post(self, request):
        sync_token = request.headers.get("X-Sync-Token")

        if sync_token != settings.GOOGLE_SYNC_TOKEN:
            return Response(
                {"error": "Unauthorized."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        data = request.data

        email = str(data.get("email", "")).strip().lower()

        if not email:
            return Response(
                {"error": "Email is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        timestamp = data.get("timestamp")

        if not timestamp:
            timestamp = timezone.now()

        elif isinstance(timestamp, str):
            timestamp = timestamp.strip()

            parsed_timestamp = None

            timestamp_formats = [
                "%m/%d/%Y %H:%M:%S",
                "%d/%m/%Y %H:%M:%S",
                "%Y-%m-%d %H:%M:%S",
                "%Y-%m-%dT%H:%M:%S.%fZ",
                "%Y-%m-%dT%H:%M:%SZ",
            ]

            for timestamp_format in timestamp_formats:
                try:
                    parsed_timestamp = datetime.strptime(
                        timestamp,
                        timestamp_format,
                    )
                    break
                except ValueError:
                    continue

            if parsed_timestamp is None:
                return Response(
                    {"error": f"Invalid timestamp format: {timestamp}"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            timestamp = timezone.make_aware(parsed_timestamp)

        try:
            applicant, created = Applicant.objects.update_or_create(
                email=email,
                defaults={
                    "timestamp": timestamp,
                    "name": data.get("name", ""),
                    "phone_number": data.get("phone_number", ""),
                    "linkedin_url": data.get("linkedin_url", ""),
                    "department": data.get("department", ""),
                    "semester": data.get("semester", ""),
                    "college_roll_number": data.get(
                        "college_roll_number", ""
                    ),
                    "cv_url": data.get("cv_url", ""),
                    "criticism_feedback": data.get(
                        "criticism_feedback", ""
                    ),
                    "disagreement_approach": data.get(
                        "disagreement_approach", ""
                    ),
                    "personal_improvement": data.get(
                        "personal_improvement", ""
                    ),
                    "helping_team_member": data.get(
                        "helping_team_member", ""
                    ),
                    "assigned_role_response": data.get(
                        "assigned_role_response", ""
                    ),
                    "disagreement_with_director": data.get(
                        "disagreement_with_director", ""
                    ),
                    "motivation": data.get("motivation", ""),
                    "relevant_experience": data.get(
                        "relevant_experience", ""
                    ),
                    "graphics_portfolio_url": data.get(
                        "graphics_portfolio_url", ""
                    ),
                    "photography_portfolio_url": data.get(
                        "photography_portfolio_url", ""
                    ),
                    "content_portfolio_url": data.get(
                        "content_portfolio_url", ""
                    ),
                    "available_consistently": data.get(
                        "available_consistently", ""
                    ),
                    "expected_impact": data.get(
                        "expected_impact", ""
                    ),
                    "improvement_suggestions": data.get(
                        "improvement_suggestions", ""
                    ),
                    "questions_suggestions": data.get(
                        "questions_suggestions", ""
                    ),
                },
            )

            positions = data.get("positions", [])

            PositionPreference.objects.filter(
                applicant=applicant
            ).delete()

            for index, position_name in enumerate(
                positions,
                start=1,
            ):
                position_name = str(position_name).strip()

                if not position_name:
                    continue

                position = Position.objects.filter(
                    name__iexact=position_name
                ).first()

                if position:
                    PositionPreference.objects.create(
                        applicant=applicant,
                        position=position,
                        preference_order=index,
                    )

        except Exception:
            logger.exception("Applicant sync failed")

            return Response(
                {"error": "Applicant sync failed."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        return Response(
            {
                "success": True,
                "created": created,
                "applicant_id": applicant.id,
                "message": (
                    "Applicant created successfully."
                    if created
                    else "Applicant updated successfully."
                ),
            },
            status=(
                status.HTTP_201_CREATED
                if created
                else status.HTTP_200_OK
            ),
        )

class PositionListView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    queryset = Position.objects.all().order_by("id")
    serializer_class = PositionSerializer


class OCMemberListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = OCMember.objects.all()
    serializer_class = OCMemberSerializer


class OCMemberDeleteView(generics.DestroyAPIView):
    permission_classes = [IsAuthenticated]
    queryset = OCMember.objects.all()
    serializer_class = OCMemberSerializer

class GraphicsTaskListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    queryset = GraphicsTask.objects.all().order_by("-created_at")
    serializer_class = GraphicsTaskSerializer

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

class GraphicsSubmissionListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = GraphicsSubmissionSerializer

    def get_queryset(self):
        task_id = self.request.query_params.get("task")

        queryset = GraphicsSubmission.objects.all().order_by("-uploaded_at")

        if task_id:
            queryset = queryset.filter(task_id=task_id)

        return queryset

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)