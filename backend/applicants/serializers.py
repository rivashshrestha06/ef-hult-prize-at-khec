from rest_framework import serializers

from .models import Applicant, Position, PositionPreference


class PositionPreferenceSerializer(serializers.ModelSerializer):
    position_name = serializers.CharField(
        source="position.name",
        read_only=True,
    )

    class Meta:
        model = PositionPreference
        fields = [
            "position_name",
            "preference_order",
        ]


class ApplicantSerializer(serializers.ModelSerializer):
    positions = PositionPreferenceSerializer(
        source="positionpreference_set",
        many=True,
        read_only=True,
    )

    class Meta:
        model = Applicant
        fields = "__all__"