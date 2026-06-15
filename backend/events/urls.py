from django.urls import path

from .views import EventDetailView, EventListView, EventRegistrationView, MyRegistrationsView

urlpatterns = [
    path('events', EventListView.as_view(), name='events-list'),
    path('events/<int:pk>', EventDetailView.as_view(), name='events-detail'),
    path('events/<int:pk>/register', EventRegistrationView.as_view(), name='events-register'),
    path('my-registrations', MyRegistrationsView.as_view(), name='my-registrations'),
]
