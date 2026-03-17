from django.urls import path
from .views import CancelRegistrationView, EventRegistrationsView, RegisterEventView, MyRegistrationsView

urlpatterns = [

    path('register/', RegisterEventView.as_view()),
    path('my-events/', MyRegistrationsView.as_view()),
    path('cancel/<int:pk>/', CancelRegistrationView.as_view()),
    path('event/<int:event_id>/', EventRegistrationsView.as_view()),
]