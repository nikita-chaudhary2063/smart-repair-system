from rest_framework import serializers

from .models import RepairRequest, RepairFeedback


class RepairRequestSerializer(serializers.ModelSerializer):

    username = serializers.ReadOnlyField(source="user.username")

    technician_name = serializers.ReadOnlyField(
        source="technician.username"
    )

    feedback = serializers.SerializerMethodField()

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
            "feedback",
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

    def get_feedback(self, obj):
        if hasattr(obj, "feedback"):
            return RepairFeedbackSerializer(obj.feedback).data

        return None


class RepairFeedbackSerializer(serializers.ModelSerializer):

    username = serializers.ReadOnlyField(source="user.username")

    technician_name = serializers.ReadOnlyField(
        source="technician.username"
    )

    class Meta:
        model = RepairFeedback

        fields = [
            "id",
            "repair",
            "user",
            "username",
            "technician",
            "technician_name",
            "rating",
            "comment",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "user",
            "technician",
            "created_at",
        ]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )

        return value