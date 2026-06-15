from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from users.models import User


class AuthenticationTests(APITestCase):
    def test_user_can_register(self):
        response = self.client.post(
            reverse('register'),
            {
                'name': 'Test User',
                'username': 'testuser',
                'email': 'test@example.com',
                'password': 'testpass123',
            },
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username='testuser').exists())

    def test_user_can_login(self):
        User.objects.create_user(
            name='Test User',
            username='testuser',
            email='test@example.com',
            password='testpass123',
        )

        response = self.client.post(
            reverse('login'),
            {
                'username': 'testuser',
                'password': 'testpass123',
            },
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertEqual(response.data['user']['username'], 'testuser')
