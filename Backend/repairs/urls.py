from django.urls import path

from .views import (
    RepairRequestListCreateView,
    TechnicianAvailableRepairListView,
    AcceptRepairRequestView,
    TechnicianAssignedRepairListView,
    TechnicianUpdateRepairStatusView,
    RepairFeedbackCreateView,
    AdminFeedbackListView,
    TechnicianPerformanceView,
    AdminDashboardStatsView,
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

    path(
        'technician/accept/<int:pk>/',
        AcceptRepairRequestView.as_view(),
        name='accept-repair-request'
    ),

    path(
        'technician/assigned/',
        TechnicianAssignedRepairListView.as_view(),
        name='technician-assigned-repairs'
    ),

    path(
        'technician/<int:pk>/status/',
        TechnicianUpdateRepairStatusView.as_view(),
        name='technician-update-repair-status'
    ),

    path(
        'feedback/',
        RepairFeedbackCreateView.as_view(),
        name='repair-feedback-create'
    ),

    path(
        'admin/feedback/',
        AdminFeedbackListView.as_view(),
        name='admin-feedback-list'
    ),

    path(
        'admin/technician-performance/',
        TechnicianPerformanceView.as_view(),
        name='technician-performance'
    ),

    path(
        'admin/dashboard-stats/',
        AdminDashboardStatsView.as_view(),
        name='admin-dashboard-stats'
    ),
]