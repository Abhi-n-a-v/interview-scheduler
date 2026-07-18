from datetime import datetime,timedelta

from rest_framework import serializers

from .models import Interview,InterviewAuditLog, NotificationLog
from candidates.serializers import CandidateSerializer
from datetime import date

class InterviewSerializer(serializers.ModelSerializer):
    
    candidate_details=CandidateSerializer(
        source="candidate",
        read_only=True
    )
    
    class Meta:
        model=Interview
        fields="__all__"
        
    def check_overlap(self,queryset,start,end,message):
        
        for interview in queryset:
            
            existing_start=datetime.combine(
                interview.interview_date,
                interview.interview_time
            )    
            
            existing_end=existing_start + timedelta(
                minutes=interview.interview_duration
            )
            
            if start< existing_end and end > existing_start:
                raise serializers.ValidationError(message)
            
    
    def validate(self,data):
        
        current_status=self.instance.status if self.instance else "Scheduled"
        
        new_status=data.get("status",current_status)
        
        if current_status in ["Completed","Cancelled"] and new_status !=current_status:
            raise serializers.ValidationError({
                "status":f"Interview is already {current_status.lower()} and cannot be changed"
            })
        duration =data["interview_duration"]
        
        if duration < 30:
            raise serializers.ValidationError({
                "interview_duration":
                "Interview duration must be at least 30 minutes."   
            }) 
        
        if duration > 120:
            raise serializers.ValidationError({
                "interview_duration":
                "Interview duration cannot exceed 2 hours."    
            })         
            
        
        interview_date=data["interview_date"]
        interview_time=data["interview_time"] 
        
        start=datetime.combine(
            interview_date,
            interview_time
        )   
        
        end=start + timedelta(minutes=duration)
        
        interviewer=data["interviewer"]
        candidate=data["candidate"]
        
        interviewer_queryset = Interview.objects.filter(
            interviewer=interviewer,
            interview_date=interview_date
        )
        
        candidate_queryset=Interview.objects.filter(
            candidate=candidate,
            interview_date=interview_date
        )
        
        if self.instance:
            interviewer_queryset=interviewer_queryset.exclude(
                id=self.instance.id
            )
            
            candidate_queryset=candidate_queryset.exclude(
                id=self.instance.id
            )
            
        self.check_overlap(
            interviewer_queryset,
            start,
            end,
            "This interviewer already has another interview during this time"
        )
        
        self.check_overlap(
            candidate_queryset,
            start,
            end,
            "this candidate already has another interview during this time"
        )  
        
        return data  
    
    def validate_interview_date(self,value):
        if value < date.today():
            raise serializers.ValidationError(
                "Interview date cannot be in the past."
            )
        return value    
    
class InterviewStatusSerializer(serializers.ModelSerializer):
    
        class Meta:
            model=Interview
            fields=["status"]
            
        def validate_status(self,value):
            current_status = self.instance.status
            
            if current_status in["Completed","Cancelled"]:
                raise serializers.ValidationError(
                    f"Interview is already {current_status.lower()} and cannot be changed."
                )   
            
            if value not in["Completed","Cancelled"]:
                raise serializers.ValidationError(
                    "Scheduled interviews can only be marked as Completed or Cancelled"
                )
            
            return value        
        
class InterviewAuditLogSerializer(serializers.ModelSerializer):
    class Meta:
        model=InterviewAuditLog
        fields="__all__"
        
        
class NotificationLogSerializer(serializers.ModelSerializer):
    candidate_name = serializers.CharField(
        source="interview.candidate.name",
        read_only=True
    )     
    
    class Meta:
        model=NotificationLog
        fields =[
            "id",
            "candidate_name",
            "candidate_email",
            "message",
            "status",
            "sent_at",
        ]