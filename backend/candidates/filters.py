import django_filters
from .models import Candidate

class CandidateFilter(django_filters.FilterSet):
    experience_gt =django_filters.NumberFilter(
        field_name="experience",
        lookup_expr="gt"
    )
    
    skill =django_filters.CharFilter(
        method="filter_skill"
    )
    
    class Meta:
        model=Candidate
        fields=[]
        
    def filter_skill(self,queryset,name,value):
        return queryset.filter(
            skills__contains=[value.strip().lower()]
        )    