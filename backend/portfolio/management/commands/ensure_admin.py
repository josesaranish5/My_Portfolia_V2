import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model


class Command(BaseCommand):
    help = "Automatically creates or updates an admin superuser from environment variables on free hosts like Render"

    def handle(self, *args, **options):
        User = get_user_model()
        username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'Jose').strip()
        email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'josesaranish@gmail.com').strip()
        password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'Jose@2025').strip()

        if not username or not password:
            self.stdout.write(self.style.WARNING("Skipping superuser creation: DJANGO_SUPERUSER_USERNAME or DJANGO_SUPERUSER_PASSWORD is not set."))
            return

        user, created = User.objects.get_or_create(username=username, defaults={'email': email})
        user.email = email
        user.set_password(password)
        user.is_superuser = True
        user.is_staff = True
        user.is_active = True
        user.save()

        if created:
            self.stdout.write(self.style.SUCCESS(f"[OK] Superuser '{username}' created successfully."))
        else:
            self.stdout.write(self.style.SUCCESS(f"[OK] Superuser '{username}' password and permissions updated successfully."))
