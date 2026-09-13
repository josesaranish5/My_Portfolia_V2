from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    # Public views
    ProfileView, AboutView, EducationListView, SkillCategoryListView,
    AchievementListView, CertificationListView, ProjectListView, ServiceListView,
    ExperienceListView, ContactInformationView, SocialLinkListView, WebsiteSettingsView,
    ContactSubmitView, HireSubmitView, EmailServerHealthView,

    # Admin viewsets
    AdminProfileViewSet, AdminAboutViewSet, AdminEducationViewSet,
    AdminSkillCategoryViewSet, AdminSkillViewSet, AdminAchievementViewSet,
    AdminCertificationViewSet, AdminProjectViewSet, AdminServiceViewSet,
    AdminExperienceViewSet, AdminContactInfoViewSet, AdminContactMessageViewSet,
    AdminHireInquiryViewSet, AdminSocialLinkViewSet, AdminWebsiteSettingsViewSet
)

router = DefaultRouter()
router.register(r'admin/profile', AdminProfileViewSet, basename='admin-profile')
router.register(r'admin/about', AdminAboutViewSet, basename='admin-about')
router.register(r'admin/education', AdminEducationViewSet, basename='admin-education')
router.register(r'admin/skill-categories', AdminSkillCategoryViewSet, basename='admin-skill-categories')
router.register(r'admin/skills', AdminSkillViewSet, basename='admin-skills')
router.register(r'admin/achievements', AdminAchievementViewSet, basename='admin-achievements')
router.register(r'admin/certifications', AdminCertificationViewSet, basename='admin-certifications')
router.register(r'admin/projects', AdminProjectViewSet, basename='admin-projects')
router.register(r'admin/services', AdminServiceViewSet, basename='admin-services')
router.register(r'admin/experience', AdminExperienceViewSet, basename='admin-experience')
router.register(r'admin/contact-info', AdminContactInfoViewSet, basename='admin-contact-info')
router.register(r'admin/messages', AdminContactMessageViewSet, basename='admin-messages')
router.register(r'admin/hire-inquiries', AdminHireInquiryViewSet, basename='admin-hire-inquiries')
router.register(r'admin/social-links', AdminSocialLinkViewSet, basename='admin-social-links')
router.register(r'admin/settings', AdminWebsiteSettingsViewSet, basename='admin-settings')

urlpatterns = [
    # Public API Endpoints
    path('profile/', ProfileView.as_view(), name='profile'),
    path('about/', AboutView.as_view(), name='about'),
    path('education/', EducationListView.as_view(), name='education-list'),
    path('skills/', SkillCategoryListView.as_view(), name='skills-list'),
    path('achievements/', AchievementListView.as_view(), name='achievements-list'),
    path('certifications/', CertificationListView.as_view(), name='certifications-list'),
    path('projects/', ProjectListView.as_view(), name='projects-list'),
    path('services/', ServiceListView.as_view(), name='services-list'),
    path('experience/', ExperienceListView.as_view(), name='experience-list'),
    path('contact-info/', ContactInformationView.as_view(), name='contact-info'),
    path('social-links/', SocialLinkListView.as_view(), name='social-links-list'),
    path('settings/', WebsiteSettingsView.as_view(), name='settings'),

    # Public Form Submissions
    path('contact/', ContactSubmitView.as_view(), name='contact-submit'),
    path('contact', ContactSubmitView.as_view(), name='contact-submit-no-slash'),
    path('hire/', HireSubmitView.as_view(), name='hire-submit'),
    path('hire', HireSubmitView.as_view(), name='hire-submit-no-slash'),

    # Email Server Health
    path('health/', EmailServerHealthView.as_view(), name='email-server-health'),
    path('health', EmailServerHealthView.as_view(), name='email-server-health-no-slash'),

    # Admin CRUD Endpoints
    path('', include(router.urls)),
]
