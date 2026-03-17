from rest_framework.routers import DefaultRouter
from .views import EventViewSet,CreateCommentView,EventCommentsView
from django.urls import path
router = DefaultRouter()
router.register(r'events', EventViewSet, basename='events')

urlpatterns = router.urls

urlpatterns += [
    path('comment/', CreateCommentView.as_view()),
    path('comments/<int:event_id>/', EventCommentsView.as_view()),
]