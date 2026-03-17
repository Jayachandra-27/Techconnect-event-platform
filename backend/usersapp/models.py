from django.db import models
from django.contrib.auth.models import AbstractUser
# Create your models here.
class User(AbstractUser):
    # You can add additional fields here if needed
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('organiser', 'Organiser'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
