from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import viewsets
from .models import Candidate
from .serializers import CandidateSerializer
from django_filters.rest_framework import DjangoFilterBackend
from django.db import connection

from .filters import CandidateFilter


class CandidateViewSet(viewsets.ModelViewSet):
    queryset= Candidate.objects.all()
    serializer_class=CandidateSerializer
    filter_backends=[DjangoFilterBackend]
    filterset_class=CandidateFilter
    
    @action(detail=False,methods=["get"])
    
    def skills(self,request):
        with connection.cursor() as cursor:
            
            cursor.execute("""
                    SELECT DISTINCT unnest(skills)
                    FROM  candidates_candidate
                    ORDER BY unnest(skills); 
            """)
            
            skills=[row[0] for row in cursor.fetchall()]
            
        return Response(skills)

# Create your views here.
