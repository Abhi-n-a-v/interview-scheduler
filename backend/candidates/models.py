from django.db import models
from django.contrib.postgres.fields import ArrayField

class Candidate(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField(unique=True)
    phone_number=models.CharField(max_length=15,null=True,blank=True)
    experience=models.PositiveIntegerField()
    skills=ArrayField(
        models.CharField(max_length=50),
        default=list,
        blank=True
    )
    
    def __str__(self):
        return self.name

# Create your models here.
