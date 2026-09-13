from rest_framework import viewsets, status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.decorators import action

from .models import (
    Profile, About, Education, SkillCategory, Skill,
    Achievement, Certification, Project, Service, Experience,
    ContactInformation, ContactMessage, HireInquiry, SocialLink, WebsiteSettings,
    EmailServerConfig
)
from .serializers import (
    ProfileSerializer, AboutSerializer, EducationSerializer,
    SkillCategorySerializer, SkillSerializer, AchievementSerializer,
    CertificationSerializer, ProjectSerializer, ServiceSerializer,
    ExperienceSerializer, ContactInformationSerializer, ContactMessageSerializer,
    HireInquirySerializer, SocialLinkSerializer, WebsiteSettingsSerializer
)
from .email_service import send_contact_email, send_hire_email

# ==========================================
# PUBLIC READ-ONLY VIEWS
# ==========================================

class ProfileView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profile = Profile.objects.first()
        if not profile:
            profile = Profile.objects.create()
        return Response(ProfileSerializer(profile, context={'request': request}).data)


class AboutView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        about = About.objects.first()
        if not about:
            about = About.objects.create()
        return Response(AboutSerializer(about, context={'request': request}).data)


class EducationListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = EducationSerializer

    def get_queryset(self):
        return Education.objects.filter(is_active=True).order_by('display_order', 'id')


class SkillCategoryListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = SkillCategorySerializer

    def get_queryset(self):
        return SkillCategory.objects.filter(is_active=True).order_by('display_order', 'id')


class AchievementListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = AchievementSerializer

    def get_queryset(self):
        return Achievement.objects.filter(is_active=True).order_by('display_order', 'id')


class CertificationListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = CertificationSerializer

    def get_queryset(self):
        return Certification.objects.filter(is_active=True).order_by('display_order', 'id')


class ProjectListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProjectSerializer

    def get_queryset(self):
        return Project.objects.filter(is_active=True).order_by('display_order', 'id')


class ServiceListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ServiceSerializer

    def get_queryset(self):
        return Service.objects.filter(is_active=True).order_by('display_order', 'id')


class ExperienceListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ExperienceSerializer

    def get_queryset(self):
        return Experience.objects.filter(is_active=True).order_by('display_order', 'id')


class ContactInformationView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        contact_info = ContactInformation.objects.first()
        if not contact_info:
            contact_info = ContactInformation.objects.create()
        return Response(ContactInformationSerializer(contact_info, context={'request': request}).data)


class SocialLinkListView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = SocialLinkSerializer

    def get_queryset(self):
        return SocialLink.objects.filter(is_active=True).order_by('display_order', 'id')


class WebsiteSettingsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        settings = WebsiteSettings.objects.first()
        if not settings:
            settings = WebsiteSettings.objects.create()
        return Response(WebsiteSettingsSerializer(settings, context={'request': request}).data)


# ==========================================
# PUBLIC SUBMISSION & EMAIL API VIEWS
# ==========================================

class EmailServerHealthView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        config = EmailServerConfig.objects.first()
        return Response({
            'status': 'OK',
            'message': 'Django Email API Server is operational',
            'smtp_host': config.smtp_host if config else 'Not Configured',
            'smtp_port': config.smtp_port if config else None,
            'smtp_user': config.smtp_user if config else 'Not Configured',
            'receiver': config.receiver_email if config else 'Not Configured',
            'is_active': config.is_active if config else False,
        })


class ContactSubmitView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        data = request.data.copy()
        # Handle field name mappings from React frontend if needed
        name = (data.get('name') or data.get('full_name') or '').strip()
        if name:
            data['full_name'] = name

        # Extract phone / whatsapp / email based on contactType or direct fields
        contact_type = data.get('contactType') or data.get('contact_type') or 'Phone'
        data['contact_type'] = contact_type

        # Validation
        if not name:
            return Response({'success': False, 'message': 'Full Name is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        phone = (data.get('phone') or '').strip()
        whatsapp = (data.get('whatsapp') or '').strip()
        email = (data.get('email') or '').strip()
        subject = (data.get('subject') or '').strip()
        message_text = (data.get('message') or '').strip()

        if contact_type == 'Phone' and not phone:
            return Response({'success': False, 'message': 'Phone No is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if contact_type == 'WhatsApp' and not whatsapp:
            return Response({'success': False, 'message': 'WhatsApp No is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if contact_type == 'GMail' and (not email or '@' not in email):
            return Response({'success': False, 'message': 'A valid Email Address is required.'}, status=status.HTTP_400_BAD_REQUEST)

        if not subject:
            return Response({'success': False, 'message': 'Subject is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not message_text or len(message_text) < 10:
            return Response({'success': False, 'message': 'Message must be at least 10 characters long.'}, status=status.HTTP_400_BAD_REQUEST)

        serializer = ContactMessageSerializer(data=data)
        if serializer.is_valid():
            message = serializer.save()

            # Determine submitted contact detail
            if contact_type == 'Phone':
                contact_detail = phone
            elif contact_type == 'WhatsApp':
                contact_detail = whatsapp
            else:
                contact_detail = email

            # Send Email via Django Email API Server
            email_sent, email_err = send_contact_email(
                name=message.full_name,
                contact_type=message.contact_type,
                detail=contact_detail,
                email=message.email,
                subject=message.subject,
                message=message.message
            )

            return Response({
                'success': True,
                'message': 'Thank you! Your message has been sent successfully.',
                'email_dispatched': email_sent,
                'data': ContactMessageSerializer(message).data
            }, status=status.HTTP_201_CREATED)

        return Response({
            'success': False,
            'message': 'Validation error. Please check your form input.',
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)


class HireSubmitView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        data = request.data.copy()
        job_title = (data.get('jobTitle') or data.get('job_title') or '').strip()
        if job_title:
            data['job_title'] = job_title

        name = (data.get('name') or '').strip()
        company = (data.get('company') or '').strip()
        phone = (data.get('phone') or '').strip()
        email = (data.get('email') or '').strip()

        if not name:
            return Response({'success': False, 'message': 'Name is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not company:
            return Response({'success': False, 'message': 'Company Name is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not phone:
            return Response({'success': False, 'message': 'Phone No is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not email or '@' not in email:
            return Response({'success': False, 'message': 'A valid Mail Id is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not job_title:
            return Response({'success': False, 'message': 'Job Title is required.'}, status=status.HTTP_400_BAD_REQUEST)

        serializer = HireInquirySerializer(data=data)
        if serializer.is_valid():
            inquiry = serializer.save()

            # Send Email via Django Email API Server
            email_sent, email_err = send_hire_email(
                name=inquiry.name,
                company=inquiry.company,
                phone=inquiry.phone,
                email=inquiry.email,
                job_title=inquiry.job_title
            )

            return Response({
                'success': True,
                'message': 'Thank you for your inquiry! Your request has been sent to Jose Saranish.',
                'email_dispatched': email_sent,
                'data': HireInquirySerializer(inquiry).data
            }, status=status.HTTP_201_CREATED)

        return Response({
            'success': False,
            'message': 'Validation error. Please check your form input.',
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)


# ==========================================
# ADMIN CRUD VIEWSETS (Protected)
# ==========================================

class AdminProfileViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer


class AdminAboutViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = About.objects.all()
    serializer_class = AboutSerializer


class AdminEducationViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Education.objects.all().order_by('display_order', 'id')
    serializer_class = EducationSerializer


class AdminSkillCategoryViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = SkillCategory.objects.all().order_by('display_order', 'id')
    serializer_class = SkillCategorySerializer


class AdminSkillViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Skill.objects.all().order_by('category', 'display_order', 'id')
    serializer_class = SkillSerializer


class AdminAchievementViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Achievement.objects.all().order_by('display_order', 'id')
    serializer_class = AchievementSerializer


class AdminCertificationViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Certification.objects.all().order_by('display_order', 'id')
    serializer_class = CertificationSerializer


class AdminProjectViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Project.objects.all().order_by('display_order', 'id')
    serializer_class = ProjectSerializer


class AdminServiceViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Service.objects.all().order_by('display_order', 'id')
    serializer_class = ServiceSerializer


class AdminExperienceViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = Experience.objects.all().order_by('display_order', 'id')
    serializer_class = ExperienceSerializer


class AdminContactInfoViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = ContactInformation.objects.all()
    serializer_class = ContactInformationSerializer


class AdminContactMessageViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        message = self.get_object()
        message.is_read = True
        message.save()
        return Response({'status': 'message marked as read'})


class AdminHireInquiryViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = HireInquiry.objects.all().order_by('-created_at')
    serializer_class = HireInquirySerializer

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        inquiry = self.get_object()
        inquiry.is_read = True
        inquiry.save()
        return Response({'status': 'inquiry marked as read'})


class AdminSocialLinkViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = SocialLink.objects.all().order_by('display_order', 'id')
    serializer_class = SocialLinkSerializer


class AdminWebsiteSettingsViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminUser]
    queryset = WebsiteSettings.objects.all()
    serializer_class = WebsiteSettingsSerializer
