from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Customize Django Admin Header and Title
admin.site.site_header = "Jose Portfolio CMS Administration"
admin.site.site_title = "Jose Portfolio Admin Portal"
admin.site.index_title = "Portfolio Content Management System"

urlpatterns = [
    # Django Administration Panel
    path('admin/', admin.site.urls),

    # Authentication APIs
    path('api/auth/', include('accounts.urls')),

    # Portfolio Content & Submission APIs
    path('api/', include('portfolio.urls')),
]

# Serve media files in development mode
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
