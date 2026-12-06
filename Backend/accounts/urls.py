from django.urls import path

from .views import (
    RegisterView,
    LoginView,
    LogoutView,
    ProfileView,
    ChangePasswordView,
    ForgotPasswordView,
    ResetPasswordView,
    AdminTestView,
    TechnicianTestView,
    AdminUserListView,
    AdminUserDetailView,
    TechnicianProfileCreateView,
    TechnicianProfileView,
    AdminTechnicianListView,
    AdminTechnicianDetailView
)


urlpatterns = [

    # -------- AUTHENTICATION --------

    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),


    # -------- USER PROFILE --------

    path("profile/", ProfileView.as_view(), name="profile"),


    # -------- PASSWORD MANAGEMENT --------

    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="change-password"
    ),

    path(
        "forgot-password/",
        ForgotPasswordView.as_view(),
        name="forgot-password"
    ),

    path(
        "reset-password/<str:uid>/<str:token>/",
        ResetPasswordView.as_view(),
        name="reset-password"
    ),


    # -------- RBAC TESTING --------

    path("admin-test/", AdminTestView.as_view(), name="admin-test"),

    path(
        "technician-test/",
        TechnicianTestView.as_view(),
        name="technician-test"
    ),


    # -------- ADMIN USER MANAGEMENT --------

    path(
        "admin/users/",
        AdminUserListView.as_view(),
        name="admin-user-list"
    ),

    path(
        "admin/users/<int:pk>/",
        AdminUserDetailView.as_view(),
        name="admin-user-detail"
    ),


    # -------- TECHNICIAN PROFILE MANAGEMENT --------

    path(
        "technician/profile/create/",
        TechnicianProfileCreateView.as_view(),
        name="technician-profile-create"
    ),

    path(
        "technician/profile/",
        TechnicianProfileView.as_view(),
        name="technician-profile"
    ),


    # -------- ADMIN TECHNICIAN MANAGEMENT --------

    path(
        "admin/technicians/",
        AdminTechnicianListView.as_view(),
        name="admin-technician-list"
    ),

    path(
        "admin/technicians/<int:pk>/",
        AdminTechnicianDetailView.as_view(),
        name="admin-technician-detail"
    ),

]