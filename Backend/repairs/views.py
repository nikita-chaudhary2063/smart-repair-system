from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from .models import RepairRequest
from .serializers import RepairRequestSerializer


class RepairRequestListCreateView(generics.ListCreateAPIView):

    serializer_class = RepairRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Admin can view all repair requests
        if user.role == "ADMIN" or user.is_superuser:
            return RepairRequest.objects.all()

        # Normal users can view only their own requests
        return RepairRequest.objects.filter(user=user)

    def perform_create(self, serializer):

        user = self.request.user

        # Only normal users can submit repair requests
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