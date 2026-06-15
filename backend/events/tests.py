from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Event, Registration


User = get_user_model()


class EventRegistrationTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='alice',
            name='Alice Example',
            email='alice@example.com',
            password='password123',
        )
        self.event = Event.objects.create(
            title='Test Event',
            description='Test Description',
            date=timezone.now(),
            location='Online',
        )
        login_response = self.client.post(
            reverse('login'),
            {'username': 'alice', 'password': 'password123'},
            format='json',
        )
        self.token = login_response.data['access']

    def test_authenticated_user_can_register_for_event(self):
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')
        response = self.client.post(reverse('events-register', kwargs={'pk': self.event.id}))

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Registration.objects.count(), 1)

    def test_duplicate_registration_is_rejected(self):
        Registration.objects.create(user=self.user, event=self.event)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')

        response = self.client.post(reverse('events-register', kwargs={'pk': self.event.id}))

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
