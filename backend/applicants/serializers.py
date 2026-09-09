from rest_framework import serializers
from .models import Applicant, Position, PositionPreference
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"

    def validate(self, attrs):
        attrs["username"] = attrs.get("email")
        return super().validate(attrs)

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