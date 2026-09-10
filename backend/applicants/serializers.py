from rest_framework import serializers
from .models import Applicant, Position, PositionPreference, OCMember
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

class PositionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Position
        fields = ["id", "name"]


class OCMemberSerializer(serializers.ModelSerializer):
    applicant_name = serializers.CharField(
        source="applicant.name",
        read_only=True,
    )

    applicant_email = serializers.EmailField(
        source="applicant.email",
        read_only=True,
    )

    position_name = serializers.CharField(
        source="position.name",
        read_only=True,
    )

    class Meta:
        model = OCMember
        fields = [
            "id",
            "applicant",
            "applicant_name",
            "applicant_email",
            "position",
            "position_name",
        ]