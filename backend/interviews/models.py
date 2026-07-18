from django.db import models
from candidates.models import Candidate

class Interview(models.Model):

    STATUS_CHOICES = [
        ("Scheduled", "Scheduled"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    ]

    candidate = models.ForeignKey(
        Candidate,
        on_delete=models.CASCADE,
        related_name="interviews"
    )

    interviewer = models.CharField(max_length=100)

    interview_date = models.DateField()

    interview_time = models.TimeField()
    
    
    
    interview_duration=models.PositiveBigIntegerField(
        help_text="Duration in minutes"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Scheduled"
    )

    notes = models.TextField(blank=True)
    
    

    def __str__(self):
        return f"{self.candidate.name} - {self.interview_date}"

class InterviewAuditLog(models.Model):
    interview=models.ForeignKey(
        Interview,
        on_delete=models.CASCADE,
        related_name="audit_logs"
    )    
    
    old_status=models.CharField(max_length=20)
    
    new_status=models.CharField(max_length=20)
    
    changed_at=models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return(
            f"{self.interview.id}: "
            f"{self.old_status} → {self.new_status} "
        )
        

class NotificationLog(models.Model):
    STATUS_CHOICES =[
        ("SUCCESS","success"),
        ("FAILED","failed"),
    ]        
    
    interview =models.ForeignKey(
        Interview,
        on_delete=models.CASCADE,
        related_name="notifications",
        
    )
    
    candidate_email =models.EmailField()
    
    message=models.TextField()
    
    status=models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        
    )
    
    sent_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.candidate_email}-{self.status}"
    