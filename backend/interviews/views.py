from rest_framework.decorators import action
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework import status
from django_filters.rest_framework import DjangoFilterBackend

from .models import Interview,InterviewAuditLog, NotificationLog
from .serializers import( InterviewSerializer,InterviewStatusSerializer,InterviewAuditLogSerializer, NotificationLogSerializer)
from .tasks import send_interview_notification

class InterviewViewSet(viewsets.ModelViewSet):
    
    queryset=Interview.objects.all()
    serializer_class=InterviewSerializer
    
    filter_backends =[DjangoFilterBackend]
    filterset_fields=["status"]
    
    def perform_create(self,serializer):
        interview =serializer.save()
        
        send_interview_notification.delay(interview.id)
    
    @action(detail=True, methods=["patch"], url_path="status")
    def update_status(self, request, pk=None):
        interview = self.get_object()

        serializer = InterviewStatusSerializer(
        interview,
        data=request.data,
        partial=True
    )

        serializer.is_valid(raise_exception=True)

        old_status = interview.status

        serializer.save()

        if old_status != interview.status:
            InterviewAuditLog.objects.create(
            interview=interview,
            old_status=old_status,
            new_status=interview.status
        )

        return Response(
        InterviewSerializer(interview).data,
        status=status.HTTP_200_OK
    )

    @action(detail=True,methods=["get"],url_path="audit")
    def audit_logs(self,request,pk=None):
        Interview=self.get_object()
        
        logs=Interview.audit_logs.all().order_by("-changed_at")
        
        serializer=InterviewAuditLogSerializer(logs,many=True)
        
        return Response(serializer.data)
    

class NotificationLogViewSet(viewsets.ModelViewSet):
    queryset=(
        NotificationLog.objects
        .select_related("interview__candidate")
        .order_by("-sent_at")
    )    
    
    serializer_class=NotificationLogSerializer
