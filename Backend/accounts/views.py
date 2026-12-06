from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.exceptions import ValidationError

from rest_framework.authtoken.models import Token

from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.shortcuts import get_object_or_404
from django.db import models

from .models import TechnicianProfile

from .permissions import IsAdmin, IsTechnician

from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    ProfileSerializer,
    ChangePasswordSerializer,
    ForgotPasswordSerializer,
    ResetPasswordSerializer,
    AdminUserManagementSerializer,
    TechnicianProfileSerializer,
    AdminTechnicianProfileSerializer
)

User = get_user_model()


# =====================================================
# REGISTRATION
# =====================================================

class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        return Response({
            "message": "Registration successful.",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "role": user.role
            }
        }, status=status.HTTP_201_CREATED)


# =====================================================
# LOGIN
# =====================================================

class LoginView(generics.GenericAPIView):

    serializer_class = LoginSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        serializer = self.get_serializer(
            data=request.data,
            context={"request": request}
        )

        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Login successful.",
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "role": user.role
            }
        }, status=status.HTTP_200_OK)


# =====================================================
# LOGOUT
# =====================================================

class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        request.auth.delete()

        return Response({
            "message": "Logout successful."
        }, status=status.HTTP_200_OK)


# =====================================================
# USER PROFILE
# =====================================================

class ProfileView(generics.RetrieveUpdateAPIView):

    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):

        return self.request.user


# =====================================================
# CHANGE PASSWORD
# =====================================================

class ChangePasswordView(generics.GenericAPIView):

    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(
            data=request.data,
            context={"request": request}
        )

        serializer.is_valid(raise_exception=True)

        user = request.user

        user.set_password(
            serializer.validated_data["new_password"]
        )

        user.save()

        Token.objects.filter(user=user).delete()

        return Response({
            "message": "Password changed successfully. Please log in again."
        }, status=status.HTTP_200_OK)


# =====================================================
# FORGOT PASSWORD
# =====================================================

class ForgotPasswordView(generics.GenericAPIView):

    serializer_class = ForgotPasswordSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        serializer = self.get_serializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]

        users = User.objects.filter(
            email__iexact=email,
            is_active=True
        )

        for user in users:

            uid = urlsafe_base64_encode(
                force_bytes(user.pk)
            )

            token = default_token_generator.make_token(user)

            reset_url = (
                f"http://127.0.0.1:8000/api/accounts/"
                f"reset-password/{uid}/{token}/"
            )

            send_mail(
                subject="SMART Repair - Password Reset",
                message=(
                    f"Hello {user.username},\n\n"
                    f"You requested a password reset.\n\n"
                    f"Use the following link to reset your password:\n"
                    f"{reset_url}\n\n"
                    f"If you did not request this, ignore this email."
                ),
                from_email=None,
                recipient_list=[user.email],
                fail_silently=False
            )

        return Response({
            "message": (
                "If an account exists with this email, "
                "a password reset link has been sent."
            )
        }, status=status.HTTP_200_OK)


# =====================================================
# RESET PASSWORD
# =====================================================

class ResetPasswordView(generics.GenericAPIView):

    serializer_class = ResetPasswordSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request, uid, token):

        serializer = self.get_serializer(
            data={
                **request.data,
                "uid": uid,
                "token": token
            }
        )

        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        user.set_password(
            serializer.validated_data["new_password"]
        )

        user.save()

        Token.objects.filter(user=user).delete()

        return Response({
            "message": "Password reset successful. Please log in again."
        }, status=status.HTTP_200_OK)


# =====================================================
# ADMIN DASHBOARD TEST
# =====================================================

class AdminTestView(APIView):

    permission_classes = [IsAdmin]

    def get(self, request):

        return Response({
            "message": "Welcome to the Admin Dashboard."
        })


# =====================================================
# TECHNICIAN DASHBOARD TEST
# =====================================================

class TechnicianTestView(APIView):

    permission_classes = [IsTechnician]

    def get(self, request):

        return Response({
            "message": "Welcome to the Technician Dashboard."
        })


# =====================================================
# ADMIN: VIEW ALL USERS
# =====================================================

class AdminUserListView(generics.ListAPIView):

    serializer_class = AdminUserManagementSerializer
    permission_classes = [IsAdmin]

    def get_queryset(self):

        return User.objects.all().order_by("id")


# =====================================================
# ADMIN: VIEW AND UPDATE INDIVIDUAL USERS
# =====================================================

class AdminUserDetailView(generics.RetrieveUpdateAPIView):

    serializer_class = AdminUserManagementSerializer
    permission_classes = [IsAdmin]

    def get_queryset(self):

        return User.objects.all()

    def perform_update(self, serializer):

        user = self.get_object()

        changes = serializer.validated_data

        new_role = changes.get("role", user.role)

        new_active_status = changes.get(
            "is_active",
            user.is_active
        )

        # Prevent administrators from changing their own access

        if user == self.request.user:

            if (
                new_role != user.role
                or new_active_status != user.is_active
            ):

                raise ValidationError(
                    "You cannot change your own administrator role "
                    "or account status."
                )

        # Protect the last active administrator

        currently_admin = (
            user.role == "ADMIN"
            or user.is_superuser
        )

        will_remain_admin = (
            new_role == "ADMIN"
            or user.is_superuser
        )

        if currently_admin and user.is_active:

            if not will_remain_admin or not new_active_status:

                active_admins = User.objects.filter(
                    is_active=True
                ).filter(
                    models.Q(role="ADMIN")
                    | models.Q(is_superuser=True)
                ).count()

                if active_admins <= 1:

                    raise ValidationError(
                        "The last active administrator cannot "
                        "be demoted or deactivated."
                    )

        serializer.save()


# =====================================================
# TECHNICIAN: CREATE PROFILE
# =====================================================

class TechnicianProfileCreateView(generics.CreateAPIView):

    serializer_class = TechnicianProfileSerializer
    permission_classes = [IsTechnician]

    def perform_create(self, serializer):

        if TechnicianProfile.objects.filter(
            user=self.request.user
        ).exists():

            raise ValidationError(
                "You already have a technician profile."
            )

        serializer.save(user=self.request.user)


# =====================================================
# TECHNICIAN: VIEW AND UPDATE OWN PROFILE
# =====================================================

class TechnicianProfileView(generics.RetrieveUpdateAPIView):

    serializer_class = TechnicianProfileSerializer
    permission_classes = [IsTechnician]

    def get_object(self):

        return get_object_or_404(
            TechnicianProfile,
            user=self.request.user
        )


# =====================================================
# ADMIN: VIEW ALL TECHNICIAN PROFILES
# =====================================================

class AdminTechnicianListView(generics.ListAPIView):

    serializer_class = AdminTechnicianProfileSerializer
    permission_classes = [IsAdmin]

    queryset = TechnicianProfile.objects.select_related(
        "user"
    ).all().order_by("id")


# =====================================================
# ADMIN: VIEW AND UPDATE INDIVIDUAL TECHNICIAN
# =====================================================

class AdminTechnicianDetailView(generics.RetrieveUpdateAPIView):

    serializer_class = AdminTechnicianProfileSerializer
    permission_classes = [IsAdmin]

    queryset = TechnicianProfile.objects.select_related(
        "user"
    ).all()