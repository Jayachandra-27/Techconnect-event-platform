from rest_framework import serializers
from .models import Event,Comment

class EventSerializer(serializers.ModelSerializer):

    organizer_name = serializers.ReadOnlyField(source='organizer.username')

    class Meta:
        model = Event
        fields = "__all__"
        read_only_fields = ['organizer']

class CommentSerializer(serializers.ModelSerializer):

    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Comment
        fields = "__all__"
        read_only_fields = ['user']