from django.shortcuts import render
from rest_framework import generics
from .models import Registration,Event
from .serializers import RegistrationSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
# Create your views here.
class RegisterEventView(generics.CreateAPIView):

    serializer_class = RegistrationSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):

        event = serializer.validated_data['event']

        # total registrations for this event
        total_registered = Registration.objects.filter(event=event).count()

        if total_registered >= event.seats:
            raise ValidationError("Seats are full for this event.")

        serializer.save(user=self.request.user)
class MyRegistrationsView(generics.ListAPIView):

    serializer_class = RegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Registration.objects.filter(user=self.request.user)

class CancelRegistrationView(generics.DestroyAPIView):

    queryset = Registration.objects.all()
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # user can delete only their registrations
        return Registration.objects.filter(user=self.request.user)
    
class EventRegistrationsView(generics.ListAPIView):

    serializer_class = RegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        event_id = self.kwargs['event_id']

        event = Event.objects.get(id=event_id)

        # Only organizer can view
        if event.organizer != self.request.user:
            raise ValidationError("You are not allowed to view this.")

        return Registration.objects.filter(event=event)