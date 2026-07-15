from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q

from candidates.models import Candidate
from interviews.models import Interview

@api_view(["GET"])
def dashboard(request):

    now = timezone.localtime()

    today = now.date()
    current_time = now.time()

    upcoming = Interview.objects.filter(
        status="Scheduled"
    ).filter(
        Q(interview_date__gt=today) |
        Q(
            interview_date=today,
            interview_time__gte=current_time
        )
    ).order_by(
        "interview_date",
        "interview_time"
    )
    
    data={
        "total_candidates":Candidate.objects.count(),
        "total_interviews":Interview.objects.count(),
        
        "completed_interviews":Interview.objects.filter(
            status="Completed"
        ).count(),
        
        "cancelled_interviews":Interview.objects.filter(
            status="Cancelled"
        ).count(),
        
        "upcoming_interviews":upcoming.count(),
        
        "upcoming_interview_list":[
            {
                "id":Interview.id,
                
                "candidate":Interview.candidate.name,
                
                "interviewer":Interview.interviewer,
                
                "date":Interview.interview_date,
                
                "time":Interview.interview_time,
                
                "status":Interview.status,
                
            }
            for Interview in upcoming[:5]
        ]
    }
    
    return Response(data)
