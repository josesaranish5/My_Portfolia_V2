from django.contrib import admin
from .models import (
    Profile, About, Education, SkillCategory, Skill,
    Achievement, Certification, Project, Service, Experience,
    ContactInformation, ContactMessage, HireInquiry, SocialLink, WebsiteSettings,
    EmailServerConfig
)

# Customize Admin Site Branding
admin.site.site_header = "Jose Portfolio CMS Administration"
admin.site.site_title = "Jose Portfolio Admin Portal"
admin.site.index_title = "Portfolio Content Management System"


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'title', 'availability_status', 'is_available', 'updated_at')
    search_fields = ('full_name', 'title', 'availability_status', 'introduction')
    list_filter = ('is_available',)
    fieldsets = (
        ('Basic Information', {
            'fields': ('full_name', 'title', 'titles_list', 'introduction', 'hero_description'),
            'description': 'Main profile identity and hero header text.'
        }),
        ('Availability & Status', {
            'fields': ('availability_status', 'is_available'),
            'description': 'Current work availability indicator.'
        }),
        ('Media & Download Files', {
            'fields': ('profile_image', 'profile_image_url', 'resume_file', 'resume_download_url'),
            'description': 'Profile photo and downloadable PDF resume.'
        }),
        ('Call-to-Action & Tech Stack Tags', {
            'fields': ('primary_cta_text', 'secondary_cta_text', 'stack_tags'),
            'description': 'Button labels and hero pill tags.'
        }),
    )


@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ('about_title', 'graduate_status', 'college', 'cgpa', 'period', 'updated_at')
    search_fields = ('about_title', 'college', 'department', 'graduate_status')
    fieldsets = (
        ('Headings & Narrative', {
            'fields': ('about_title', 'about_description_p1', 'about_description_p2'),
            'description': 'About section headline and paragraphs.'
        }),
        ('Academic Details', {
            'fields': ('graduate_status', 'department', 'college', 'period', 'cgpa'),
            'description': 'Degree, college name, study period, and CGPA score.'
        }),
        ('Stats Cards (JSON)', {
            'fields': ('stats',),
            'description': 'Highlight metrics e.g. CGPA, hackathons, completed projects.'
        }),
    )


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('institution_name', 'degree', 'department', 'period', 'grade', 'display_order', 'is_active')
    list_filter = ('is_active', 'education_type')
    search_fields = ('institution_name', 'degree', 'department', 'grade')
    list_editable = ('display_order', 'is_active')
    fieldsets = (
        ('Institution & Degree', {
            'fields': ('institution_name', 'education_type', 'degree', 'department')
        }),
        ('Timeline & Academic Score', {
            'fields': ('period', 'start_year', 'end_year', 'grade', 'percentage')
        }),
        ('Details & Display', {
            'fields': ('description', 'icon', 'display_order', 'is_active')
        }),
    )


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = ('name', 'level', 'icon', 'short_description', 'display_order', 'is_active')


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ('title', 'icon_name', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')
    search_fields = ('title', 'description')
    list_filter = ('is_active',)
    inlines = [SkillInline]


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'level', 'icon', 'display_order', 'is_active')
    list_filter = ('category', 'is_active')
    search_fields = ('name', 'category__title', 'short_description')
    list_editable = ('level', 'display_order', 'is_active')


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'subtitle', 'project', 'achievement_level', 'display_order', 'is_featured', 'is_active')
    list_filter = ('is_featured', 'is_active', 'achievement_level')
    search_fields = ('number', 'title', 'subtitle', 'project', 'desc')
    list_editable = ('display_order', 'is_featured', 'is_active')
    fieldsets = (
        ('Achievement Overview', {
            'fields': ('number', 'title', 'subtitle', 'project', 'achievement_level', 'icon_name')
        }),
        ('Description & Tags', {
            'fields': ('desc', 'tags', 'certificate_image', 'external_url')
        }),
        ('Display & Visibility', {
            'fields': ('display_order', 'is_featured', 'is_active')
        }),
    )


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'provider', 'issue_date', 'credential_id', 'display_order', 'is_active')
    list_filter = ('provider', 'is_active')
    search_fields = ('title', 'provider', 'credential_id', 'desc')
    list_editable = ('display_order', 'is_active')
    fieldsets = (
        ('Certificate Details', {
            'fields': ('title', 'provider', 'provider_color', 'issue_date', 'credential_id')
        }),
        ('Description & Skills', {
            'fields': ('desc', 'skills', 'certificate_url', 'certificate_file')
        }),
        ('Display & Visibility', {
            'fields': ('display_order', 'is_active')
        }),
    )


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'subtitle', 'category', 'project_date', 'display_order', 'is_featured', 'is_active')
    list_filter = ('category', 'is_featured', 'is_active')
    search_fields = ('title', 'subtitle', 'desc', 'frontend_tech', 'backend_tech', 'database_tech')
    list_editable = ('display_order', 'is_featured', 'is_active')
    fieldsets = (
        ('Project Overview', {
            'fields': ('title', 'subtitle', 'category', 'desc', 'image', 'gradient_color', 'project_date')
        }),
        ('Tags & Key Features', {
            'fields': ('tags', 'features')
        }),
        ('Architecture & Key Learnings', {
            'fields': ('details_architecture', 'details_learnings')
        }),
        ('Tech Stack & Live Links', {
            'fields': ('frontend_tech', 'backend_tech', 'database_tech', 'other_tech', 'github_link', 'live_link')
        }),
        ('Visibility & Order', {
            'fields': ('display_order', 'is_featured', 'is_active')
        }),
    )


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('name', 'icon', 'display_order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('name', 'description')
    list_editable = ('display_order', 'is_active')


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('job_title', 'company_name', 'employment_type', 'start_date', 'end_date', 'currently_working', 'display_order', 'is_active')
    list_filter = ('employment_type', 'currently_working', 'is_active')
    search_fields = ('job_title', 'company_name', 'location', 'description')
    list_editable = ('display_order', 'is_active')
    fieldsets = (
        ('Role & Company', {
            'fields': ('job_title', 'company_name', 'company_url', 'employment_type', 'location')
        }),
        ('Duration & Working Status', {
            'fields': ('start_date', 'end_date', 'currently_working')
        }),
        ('Details & Tech Stack', {
            'fields': ('description', 'responsibilities', 'technologies')
        }),
        ('Display & Visibility', {
            'fields': ('display_order', 'is_active')
        }),
    )


@admin.register(ContactInformation)
class ContactInformationAdmin(admin.ModelAdmin):
    list_display = ('email', 'phone', 'whatsapp', 'location', 'contact_availability', 'updated_at')
    search_fields = ('email', 'phone', 'whatsapp', 'location', 'linkedin', 'github')
    fieldsets = (
        ('Communication Channels', {
            'fields': ('email', 'phone', 'whatsapp', 'location')
        }),
        ('Social & Professional Profiles', {
            'fields': ('linkedin', 'github', 'other_social_links')
        }),
        ('Availability & Description', {
            'fields': ('contact_availability', 'availability_subtext', 'short_contact_description')
        }),
    )


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'contact_type', 'phone', 'whatsapp', 'email', 'subject', 'status', 'is_read', 'created_at')
    list_filter = ('status', 'is_read', 'contact_type', 'created_at')
    search_fields = ('full_name', 'email', 'phone', 'whatsapp', 'subject', 'message', 'admin_notes')
    list_editable = ('status', 'is_read')
    readonly_fields = ('created_at',)
    date_hierarchy = 'created_at'
    fieldsets = (
        ('Sender & Contact Information', {
            'fields': ('full_name', 'contact_type', 'phone', 'whatsapp', 'email')
        }),
        ('Message Content', {
            'fields': ('subject', 'message')
        }),
        ('Status & Management Notes', {
            'fields': ('status', 'is_read', 'admin_notes', 'created_at')
        }),
    )


@admin.register(HireInquiry)
class HireInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'job_title', 'phone', 'email', 'status', 'is_read', 'created_at')
    list_filter = ('status', 'is_read', 'created_at')
    search_fields = ('name', 'company', 'job_title', 'email', 'phone', 'admin_notes')
    list_editable = ('status', 'is_read')
    readonly_fields = ('created_at',)
    date_hierarchy = 'created_at'
    fieldsets = (
        ('Client / Recruiter Details', {
            'fields': ('name', 'company', 'job_title', 'phone', 'email')
        }),
        ('Status & Management Notes', {
            'fields': ('status', 'is_read', 'admin_notes', 'created_at')
        }),
    )


@admin.register(SocialLink)
class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ('platform', 'url', 'icon_name', 'color_class', 'display_order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('platform', 'url', 'icon_name')
    list_editable = ('display_order', 'is_active')


@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('website_title', 'availability_text', 'copyright_text', 'updated_at')
    search_fields = ('website_title', 'meta_description', 'keywords')
    fieldsets = (
        ('SEO & Metadata', {
            'fields': ('website_title', 'meta_description', 'keywords')
        }),
        ('Brand Copy & Text', {
            'fields': ('copyright_text', 'availability_text', 'footer_text', 'craft_location')
        }),
        ('Assets & Files', {
            'fields': ('profile_image', 'resume_file')
        }),
    )


# -------------------------------------------------------------
# Email API Server (Single-Row Configuration Managed via Admin)
# -------------------------------------------------------------
@admin.register(EmailServerConfig)
class EmailServerConfigAdmin(admin.ModelAdmin):
    list_display = (
        'provider', 'smtp_host', 'smtp_port', 'use_ssl', 'use_tls',
        'smtp_user', 'receiver_email', 'is_active', 'updated_at'
    )
    list_filter = ('provider', 'is_active')
    fieldsets = (
        ('Sending Protocol & Provider Selection', {
            'fields': ('provider', 'api_key', 'is_active'),
            'description': 'Choose Standard SMTP, or Resend / Brevo API over HTTPS (Port 443) which works seamlessly on free cloud hosts like Render.'
        }),
        ('SMTP Server Settings (For Standard SMTP)', {
            'fields': ('smtp_host', 'smtp_port', 'use_ssl', 'use_tls', 'timeout'),
            'description': 'Configure SMTP host, port, and SSL/STARTTLS encryption protocols.'
        }),
        ('Authentication & Identity', {
            'fields': ('smtp_user', 'smtp_password', 'sender_display_name'),
            'description': 'Configure login credentials/app password and outgoing sender display name.'
        }),
        ('Destination Settings', {
            'fields': ('receiver_email',),
            'description': 'The destination inbox where contact form submissions and hire inquiries will be received.'
        }),
    )

    def has_add_permission(self, request):
        # Strictly allow only ONE row - hide 'Add' option if a record already exists
        return not EmailServerConfig.objects.exists()
