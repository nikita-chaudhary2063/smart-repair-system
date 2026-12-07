from rest_framework import serializers
from .models import RepairRequest


class RepairRequestSerializer(serializers.ModelSerializer):

    username = serializers.ReadOnlyField(source="user.username")
    technician_name = serializers.ReadOnlyField(
        source="technician.username"
    )

    class Meta:
        model = RepairRequest

        fields = [
            "id",
            "user",
            "username",
            "technician",
            "technician_name",
            "title",
            "description",
            "category",
            "status",
            "ai_analysis",
            "troubleshooting_steps",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "user",
            "technician",
            "status",
            "ai_analysis",
            "troubleshooting_steps",
            "created_at",
            "updated_at",
        ]