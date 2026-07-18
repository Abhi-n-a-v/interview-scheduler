from rest_framework.routers import DefaultRouter
from .views import InterviewViewSet, NotificationLogViewSet

router = DefaultRouter()
router.register("interviews",InterviewViewSet)
router.register(
    "notifications",
    NotificationLogViewSet,
    basename="notifications",
)

urlpatterns =router.urls