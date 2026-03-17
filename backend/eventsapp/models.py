from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class Event(models.Model):

    title = models.CharField(max_length=200)
    description = models.TextField()

    technology = models.CharField(max_length=100)

    speaker = models.CharField(max_length=100)

    venue = models.CharField(max_length=200)

    event_date = models.DateTimeField()

    seats = models.IntegerField()

    image = models.ImageField(upload_to='events/', null=True, blank=True)

    organizer = models.ForeignKey(User, on_delete=models.CASCADE)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class Comment(models.Model):

    user = models.ForeignKey(User, on_delete=models.CASCADE)

    event = models.ForeignKey(Event, on_delete=models.CASCADE)

    text = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)
