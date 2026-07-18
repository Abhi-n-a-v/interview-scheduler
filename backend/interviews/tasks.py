import time
import logging

from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail
from .models import Interview,NotificationLog

logger=logging.getLogger(__name__)

@shared_task
def send_interview_notification(interview_id):
    try:
        interview=Interview.objects.select_related("candidate").get(
            id=interview_id
        )
        
        subject="Interview Scheduled"
        formatted_date=interview.interview_date.strftime("%d %B %Y")
        formatted_time=interview.interview_time.strftime("%I:%M %p")
        message =f"""
    Hello {interview.candidate.name},
    your interview has been scheduled successfully.
    
    Interview Details
    ----------------
    Date:{formatted_date}
    
    Time:{formatted_time}
    
    Interviewer:{interview.interviewer}
    
    Duration:{interview.interview_duration}Minutes
    
    Please be available 10 minutes before your scheduled interview.
    
    Best wishes!
    
    Interview Scheduler Team
    
    """
    
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[interview.candidate.email],
            fail_silently=False,
        )    
        
        NotificationLog.objects.create(
            interview=interview,
            candidate_email=interview.candidate.email,
            message=f"Interview email sent to {interview.candidate.email}",
            status="SUCCESS",
        )
        
    except Exception as e:
        logger.exception("Notification Failed")
        
        NotificationLog.objects.create(
            interview_id=interview_id,
            candidate_email="Unknown",
            message=str(e),
            status="FAILED",
        )    
