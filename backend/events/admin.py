from django.contrib import admin

from .models import Event, Registration


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'date', 'location', 'created_at')
    search_fields = ('title', 'description', 'location')
    list_filter = ('date', 'location')


@admin.register(Registration)
class RegistrationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'event', 'registered_at')
    search_fields = ('user__username', 'user__email', 'event__title')
    list_select_related = ('user', 'event')
