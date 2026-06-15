from rest_framework import serializers

from .models import Event, Registration


class EventSerializer(serializers.ModelSerializer):
    registrations_count = serializers.SerializerMethodField()
    is_registered = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = (
            'id',
            'title',
            'description',
            'date',
            'location',
            'created_at',
            'registrations_count',
            'is_registered',
        )

    def get_is_registered(self, obj):
        request = self.context.get('request')
        if not request or not request.user.is_authenticated:
            return False
        return obj.registrations.filter(user=request.user).exists()

    def get_registrations_count(self, obj):
        return getattr(obj, 'registrations_count', obj.registrations.count())


class RegistrationSerializer(serializers.ModelSerializer):
    event = EventSerializer(read_only=True)

    class Meta:
        model = Registration
        fields = ('id', 'event', 'registered_at')


class RegistrationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Registration
        fields = ('id', 'user', 'event', 'registered_at')
        read_only_fields = ('id', 'user', 'event', 'registered_at')
