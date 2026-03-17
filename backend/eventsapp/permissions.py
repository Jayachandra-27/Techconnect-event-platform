from rest_framework.permissions import BasePermission

class IsOrganizer(BasePermission):

    def has_permission(self, request, view):

        if request.user.is_authenticated and request.user.role == "organiser":
            return True

        return False