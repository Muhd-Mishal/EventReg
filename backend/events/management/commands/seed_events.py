from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from events.models import Event


class Command(BaseCommand):
    help = 'Seed sample events for local development.'

    def handle(self, *args, **options):
        now = timezone.now()
        sample_events = [
            {
                'title': 'React Summit Workshop',
                'description': 'A full-day workshop covering component architecture, routing, state patterns, and practical frontend performance techniques.',
                'date': now + timedelta(days=7),
                'location': 'Bengaluru Tech Park',
            },
            {
                'title': 'Django API Bootcamp',
                'description': 'Hands-on API design with Django REST Framework, JWT authentication, validation, permissions, and test strategy.',
                'date': now + timedelta(days=12),
                'location': 'Mumbai Innovation Hub',
            },
            {
                'title': 'Startup Networking Night',
                'description': 'Meet founders, product builders, and investors for curated networking sessions and short product demos.',
                'date': now + timedelta(days=18),
                'location': 'Kochi Waterfront Center',
            },
            {
                'title': 'AI Product Meetup',
                'description': 'A practical meetup on shipping AI features with strong UX, safe defaults, and measurable business value.',
                'date': now + timedelta(days=25),
                'location': 'Chennai Design Labs',
            },
            {
                'title': 'Cloud DevOps Conference',
                'description': 'Talks and demos around CI/CD, containers, observability, infrastructure automation, and resilient systems.',
                'date': now + timedelta(days=35),
                'location': 'Hyderabad Convention Hall',
            },
            {
                'title': 'Women in Tech Leadership Forum',
                'description': 'Panels and mentoring circles focused on leadership growth, sponsorship, and confidence in engineering teams.',
                'date': now + timedelta(days=42),
                'location': 'Delhi Collaboration Center',
            },
            {
                'title': 'Design Systems Jam',
                'description': 'A collaborative event on scalable components, accessibility, UI consistency, and team-wide adoption of design systems.',
                'date': now + timedelta(days=50),
                'location': 'Pune Creative Campus',
            },
        ]

        created_count = 0
        for item in sample_events:
            _, created = Event.objects.get_or_create(
                title=item['title'],
                defaults=item,
            )
            if created:
                created_count += 1

        self.stdout.write(self.style.SUCCESS(f'Seeded {created_count} new events.'))
