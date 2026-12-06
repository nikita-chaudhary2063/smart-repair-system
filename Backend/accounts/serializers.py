from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import TechnicianProfile

User = get_user_model()


# ---------------- REGISTRATION ----------------

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "password",
            "confirm_password"
        ]

    def validate_email(self, value):
        value = value.lower().strip()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def validate(self, attrs):

        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({
                "confirm_password": "Passwords do not match."
            })

        return attrs

    def create(self, validated_data):

        validated_data.pop("confirm_password")

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            role=User.Role.USER
        )

        return user


# ---------------- LOGIN ----------------

class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):

        user = authenticate(
            request=self.context.get("request"),
            username=attrs["username"],
            password=attrs["password"]
        )

        if user is None:
            raise serializers.ValidationError(
                "Invalid username or password."
            )

        if not user.is_active:
            raise serializers.ValidationError(
                "This account has been deactivated."
            )

        attrs["user"] = user

        return attrs


# ---------------- USER PROFILE ----------------

class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role"
        ]

        read_only_fields = ["id", "role"]

    def validate_email(self, value):

        value = value.lower().strip()

        if User.objects.filter(email__iexact=value).exclude(
            id=self.instance.id
        ).exists():

            raise serializers.ValidationError(
                "This email is already being used."
            )

        return value


# ---------------- CHANGE PASSWORD ----------------

class ChangePasswordSerializer(serializers.Serializer):

    old_password = serializers.CharField(write_only=True)

    new_password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    confirm_new_password = serializers.CharField(write_only=True)

    def validate(self, attrs):

        user = self.context["request"].user

        if not user.check_password(attrs["old_password"]):
            raise serializers.ValidationError({
                "old_password": "Your current password is incorrect."
            })

        if attrs["new_password"] != attrs["confirm_new_password"]:
            raise serializers.ValidationError({
                "confirm_new_password": "New passwords do not match."
            })

        if attrs["old_password"] == attrs["new_password"]:
            raise serializers.ValidationError({
                "new_password": "New password must be different from the current password."
            })

        return attrs


# ---------------- FORGOT PASSWORD ----------------

class ForgotPasswordSerializer(serializers.Serializer):

    email = serializers.EmailField()


# ---------------- RESET PASSWORD ----------------

class ResetPasswordSerializer(serializers.Serializer):

    uid = serializers.CharField()
    token = serializers.CharField()

    new_password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    confirm_new_password = serializers.CharField(write_only=True)

    def validate(self, attrs):

        from django.utils.http import urlsafe_base64_decode
        from django.contrib.auth.tokens import default_token_generator

        try:

            user_id = urlsafe_base64_decode(
                attrs["uid"]
            ).decode()

            user = User.objects.get(pk=user_id)

        except (ValueError, TypeError, User.DoesNotExist):

            raise serializers.ValidationError(
                "Invalid password reset link."
            )

        if not default_token_generator.check_token(
            user, attrs["token"]
        ):

            raise serializers.ValidationError(
                "Invalid or expired password reset link."
            )

        if attrs["new_password"] != attrs["confirm_new_password"]:

            raise serializers.ValidationError({
                "confirm_new_password": "Passwords do not match."
            })

        attrs["user"] = user

        return attrs


# ---------------- ADMIN USER MANAGEMENT ----------------

class AdminUserManagementSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'is_active',
            'date_joined'
        ]

        read_only_fields = [
            'id',
            'username',
            'date_joined'
        ]


# ---------------- TECHNICIAN PROFILE ----------------

class TechnicianProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = TechnicianProfile

        fields = [
            'id',
            'phone',
            'address',
            'bio',
            'experience_years',
            'skills',
            'is_available',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]
class AdminTechnicianProfileSerializer(serializers.ModelSerializer):

    user_id = serializers.IntegerField(read_only=True)
    username = serializers.CharField(source="user.username", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = TechnicianProfile
        fields = [
            "id",
            "user_id",
            "username",
            "email",
            "phone",
            "address",
            "bio",
            "experience_years",
            "skills",
            "is_available",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "user_id",
            "username",
            "email",
            "created_at",
            "updated_at",
        ]
