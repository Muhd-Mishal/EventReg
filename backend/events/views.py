from django.db.models import Count, Q
from rest_framework import generics, permissions, status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from .models import Event, Registration
from .serializers import EventSerializer, RegistrationSerializer


class EventListView(generics.ListAPIView):
    serializer_class = EventSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        search = self.request.query_params.get('search', '').strip()
        queryset = Event.objects.annotate(registrations_count=Count('registrations'))
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(description__icontains=search)
                | Q(location__icontains=search)
            )
        return queryset


class EventDetailView(generics.RetrieveAPIView):
    serializer_class = EventSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Event.objects.annotate(registrations_count=Count('registrations'))


class EventRegistrationView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        event = generics.get_object_or_404(Event, pk=kwargs['pk'])
        registration, created = Registration.objects.get_or_create(
            user=request.user,
            event=event,
        )

        if not created:
            raise ValidationError({'detail': 'You have already registered for this event.'})

        return Response(
            {
                'message': 'Event registration successful.',
                'registration': RegistrationSerializer(registration, context={'request': request}).data,
            },
            status=status.HTTP_201_CREATED,
        )


class MyRegistrationsView(generics.ListAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Registration.objects.filter(user=self.request.user).select_related('event')
