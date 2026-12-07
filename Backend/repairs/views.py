from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Avg, Count
from .models import RepairRequest, RepairFeedback
from .serializers import (
    RepairRequestSerializer,
    RepairFeedbackSerializer
)
from django.contrib.auth import get_user_model
from django.db.models import Avg

class RepairRequestListCreateView(generics.ListCreateAPIView):

    serializer_class = RepairRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role == "ADMIN" or user.is_superuser:
            return RepairRequest.objects.all()

        return RepairRequest.objects.filter(user=user)

    def perform_create(self, serializer):
        user = self.request.user

        if user.role != "USER":
            raise PermissionDenied(
                "Only normal users can submit repair requests."
            )

        serializer.save(user=user)


class TechnicianAvailableRepairListView(generics.ListAPIView):

    serializer_class = RepairRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role != "TECHNICIAN":
            raise PermissionDenied(
                "Only technicians can view available repair requests."
            )

        return RepairRequest.objects.filter(
            status="PENDING",
            technician__isnull=True
        ).order_by("-created_at")


class AcceptRepairRequestView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        user = request.user

        if user.role != "TECHNICIAN":
            raise PermissionDenied(
                "Only technicians can accept repair requests."
            )

        updated = RepairRequest.objects.filter(
            pk=pk,
            status="PENDING",
            technician__isnull=True
        ).update(
            technician=user,
            status="ASSIGNED"
        )

        if updated == 0:
            return Response(
                {
                    "detail": (
                        "This repair request is unavailable "
                        "or already assigned."
                    )
                },
                status=status.HTTP_409_CONFLICT
            )

        repair = RepairRequest.objects.get(pk=pk)

        return Response(
            {
                "message": "Repair request accepted successfully!",
                "repair": RepairRequestSerializer(repair).data
            },
            status=status.HTTP_200_OK
        )


class TechnicianAssignedRepairListView(generics.ListAPIView):

    serializer_class = RepairRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role != "TECHNICIAN":
            raise PermissionDenied(
                "Only technicians can view assigned repairs."
            )

        return RepairRequest.objects.filter(
            technician=user
        ).order_by("-created_at")


class TechnicianUpdateRepairStatusView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        user = request.user

        if user.role != "TECHNICIAN":
            raise PermissionDenied(
                "Only technicians can update repair status."
            )

        try:
            repair = RepairRequest.objects.get(
                pk=pk,
                technician=user
            )
        except RepairRequest.DoesNotExist:
            return Response(
                {"detail": "Repair request not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get("status")

        allowed_transitions = {
            "ASSIGNED": "IN_PROGRESS",
            "IN_PROGRESS": "COMPLETED"
        }

        expected_status = allowed_transitions.get(repair.status)

        if new_status != expected_status:
            return Response(
                {
                    "detail": (
                        f"Invalid status update. "
                        f"Current status is {repair.status}."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        repair.status = new_status
        repair.save()

        return Response(
            {
                "message": "Repair status updated successfully!",
                "repair": RepairRequestSerializer(repair).data
            },
            status=status.HTTP_200_OK
        )


class RepairFeedbackCreateView(generics.CreateAPIView):

    serializer_class = RepairFeedbackSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user
        repair_id = self.request.data.get("repair")

        if user.role != "USER":
            raise PermissionDenied(
                "Only customers can submit feedback."
            )

        try:
            repair = RepairRequest.objects.get(
                pk=repair_id,
                user=user
            )
        except RepairRequest.DoesNotExist:
            raise PermissionDenied(
                "Repair request not found."
            )

        if repair.status != "COMPLETED":
            raise PermissionDenied(
                "Feedback can only be submitted after repair completion."
            )

        if not repair.technician:
            raise PermissionDenied(
                "No technician is assigned to this repair."
            )

        if hasattr(repair, "feedback"):
            raise PermissionDenied(
                "Feedback has already been submitted for this repair."
            )

        serializer.save(
            user=user,
            repair=repair,
            technician=repair.technician
        )
class AdminFeedbackListView(generics.ListAPIView):

    serializer_class = RepairFeedbackSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role != "ADMIN" and not user.is_superuser:
            raise PermissionDenied(
                "Only administrators can view customer feedback."
            )

        return RepairFeedback.objects.select_related(
            "user",
            "technician",
            "repair"
        ).order_by("-created_at")
class TechnicianPerformanceView(generics.ListAPIView):

    permission_classes = [IsAuthenticated]

    def list(self, request, *args, **kwargs):

        user = request.user

        if user.role != "ADMIN" and not user.is_superuser:
            raise PermissionDenied(
                "Only administrators can view technician performance."
            )

        performance = RepairFeedback.objects.values(
            "technician_id",
            "technician__username"
        ).annotate(
            average_rating=Avg("rating"),
            total_feedback=Count("id")
        ).order_by("-average_rating")

        return Response(performance)
class AdminDashboardStatsView(generics.GenericAPIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        if user.role != "ADMIN" and not user.is_superuser:
            raise PermissionDenied(
                "Only administrators can view dashboard statistics."
            )

        User = get_user_model()

        total_users = User.objects.count()

        total_technicians = User.objects.filter(
            role="TECHNICIAN"
        ).count()

        total_repairs = RepairRequest.objects.count()

        pending_repairs = RepairRequest.objects.filter(
            status="PENDING"
        ).count()

        completed_repairs = RepairRequest.objects.filter(
            status="COMPLETED"
        ).count()

        average_rating = RepairFeedback.objects.aggregate(
            average=Avg("rating")
        )["average"] or 0

        return Response({
            "total_users": total_users,
            "total_technicians": total_technicians,
            "total_repairs": total_repairs,
            "pending_repairs": pending_repairs,
            "completed_repairs": completed_repairs,
            "average_rating": round(average_rating, 1),
        })