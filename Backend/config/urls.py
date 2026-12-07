from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Authentication and user management
    path('api/accounts/', include('accounts.urls')),

    # Repair request management
    path('api/repairs/', include('repairs.urls')),
]