
from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/",include("candidates.urls")),
    path("api/",include("interviews.urls")),
    path("api/dashboard/",include("dashboard.urls")),
]
