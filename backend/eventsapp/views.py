from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django.utils import timezone

from .models import Event,Comment
from .serializers import EventSerializer, CommentSerializer
from .permissions import IsOrganizer
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

class EventViewSet(viewsets.ModelViewSet):

    queryset = Event.objects.all().order_by('-event_date')
    serializer_class = EventSerializer

    def get_permissions(self):

        if self.action in ['create','update','partial_update','destroy']:
            return [IsOrganizer()]

        return [AllowAny()]
    def perform_create(self, serializer):
        serializer.save(organizer=self.request.user)

    def get_queryset(self):

        queryset = Event.objects.all()

        search = self.request.query_params.get('search')
        technology = self.request.query_params.get('technology')

        if search:
            queryset = queryset.filter(title__icontains=search)

        if technology:
            queryset = queryset.filter(technology__icontains=technology)

        return queryset
    
    @action(detail=False, methods=['get'])
    def upcoming(self, request):

        events = Event.objects.filter(event_date__gte=timezone.now())

        serializer = self.get_serializer(events, many=True)

        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def past(self, request):

        events = Event.objects.filter(event_date__lt=timezone.now())

        serializer = self.get_serializer(events, many=True)

        return Response(serializer.data)

class CreateCommentView(generics.CreateAPIView):

    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class EventCommentsView(generics.ListAPIView):

    serializer_class = CommentSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        event_id = self.kwargs['event_id']
        return Comment.objects.filter(event_id=event_id).order_by('-created_at')