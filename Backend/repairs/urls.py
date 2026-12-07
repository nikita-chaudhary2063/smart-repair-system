from django.urls import path
from .views import (
    RepairRequestListCreateView,
    TechnicianAvailableRepairListView,
)

urlpatterns = [
    path(
        '',
        RepairRequestListCreateView.as_view(),
        name='repair-request-list-create'
    ),
    path(
        'technician/available/',
        TechnicianAvailableRepairListView.as_view(),
        name='technician-available-repairs'
    ),
]