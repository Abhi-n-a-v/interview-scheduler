from datetime import datetime,timedelta

from rest_framework import serializers

from .models import Interview
from candidates.serializers import CandidateSerializer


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
        duration =data["Interview_duration"]
        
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