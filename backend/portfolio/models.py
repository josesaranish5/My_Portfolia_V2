from django.db import models

class Profile(models.Model):
    full_name = models.CharField(max_length=150, default="Jose Saranish D")
    title = models.CharField(max_length=150, default="Full Stack Developer")
    titles_list = models.JSONField(default=list, blank=True, help_text="List of rotating hero titles e.g. ['Full Stack Developer', 'IT Graduate', 'Problem Solver']")
    introduction = models.TextField(default="Hello, I'm Jose Saranish D, a passionate Full Stack Developer.")
    hero_description = models.TextField(
        default="Passionate Full Stack Developer with experience in web development, team leadership, and building impactful software solutions. Smart India Hackathon Finalist and Team Leader."
    )
    availability_status = models.CharField(max_length=100, default="Available for opportunities")
    is_available = models.BooleanField(default=True)
    profile_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    profile_image_url = models.CharField(max_length=500, blank=True, default="/profile.png")
    resume_file = models.FileField(upload_to='resume/', blank=True, null=True)
    resume_download_url = models.CharField(max_length=500, blank=True, default="/resume.pdf")
    primary_cta_text = models.CharField(max_length=100, default="📄 Download Resume")
    secondary_cta_text = models.CharField(max_length=100, default="Contact Me →")
    stack_tags = models.JSONField(default=list, blank=True, help_text="List of stack items e.g. ['React', 'Node.js', 'MongoDB', 'Python', 'Java', 'PHP Yii 2']")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profile & Hero"
        verbose_name_plural = "Profile & Hero"

    def __str__(self):
        return f"{self.full_name} - {self.title}"


class About(models.Model):
    about_title = models.CharField(max_length=200, default="Engineering solutions, leading with purpose.")
    about_description_p1 = models.TextField(
        default="I am Jose Saranish D, a passionate Information Technology graduate from Kings Engineering College, Chennai. I enjoy solving real-world problems through technology and developing scalable web applications."
    )
    about_description_p2 = models.TextField(
        default="My journey includes leading teams, participating in national-level hackathons, and building healthcare-focused software solutions. I continuously learn new technologies and strive to deliver impactful digital experiences."
    )
    cgpa = models.CharField(max_length=20, default="7.9")
    graduate_status = models.CharField(max_length=100, default="B.Tech Graduate")
    department = models.CharField(max_length=150, default="Information Technology")
    college = models.CharField(max_length=200, default="Kings Engineering College, Chennai")
    period = models.CharField(max_length=50, default="2021 – 2025")
    stats = models.JSONField(
        default=list,
        blank=True,
        help_text="List of stat objects: [{icon: 'HiAcademicCap', title: 'B.Tech Graduate', desc: '...', stat: 7, suffix: '.9 CGPA'}]"
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "About Me"
        verbose_name_plural = "About Me"

    def __str__(self):
        return self.about_title


class Education(models.Model):
    institution_name = models.CharField(max_length=255)
    education_type = models.CharField(max_length=100, blank=True, default="College")
    degree = models.CharField(max_length=200)
    department = models.CharField(max_length=150, blank=True)
    period = models.CharField(max_length=100, default="2021 – 2025")
    start_year = models.CharField(max_length=10, blank=True)
    end_year = models.CharField(max_length=10, blank=True)
    grade = models.CharField(max_length=50, default="CGPA: 7.9")
    percentage = models.CharField(max_length=20, blank=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, default="🎓", help_text="Emoji or icon identifier")
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Education"
        verbose_name_plural = "Education Records"

    def __str__(self):
        return f"{self.institution_name} ({self.degree})"


class SkillCategory(models.Model):
    title = models.CharField(max_length=100, unique=True)
    icon_name = models.CharField(max_length=50, default="HiOutlineCode")
    description = models.TextField(blank=True)
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Skill Category"
        verbose_name_plural = "Skill Categories"

    def __str__(self):
        return self.title


class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, related_name='skills', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    level = models.IntegerField(default=80, help_text="Skill percentage between 0 and 100")
    icon = models.CharField(max_length=50, blank=True)
    short_description = models.TextField(blank=True)
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Skill"
        verbose_name_plural = "Skills"

    def __str__(self):
        return f"{self.name} ({self.level}%) - {self.category.title}"


class Achievement(models.Model):
    number = models.CharField(max_length=10, default="01")
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200)
    project = models.CharField(max_length=255)
    desc = models.TextField()
    tags = models.JSONField(default=list, blank=True)
    achievement_level = models.CharField(max_length=100, default="National Level", blank=True)
    icon_name = models.CharField(max_length=50, default="FaTrophy")
    certificate_image = models.ImageField(upload_to='achievements/', blank=True, null=True)
    external_url = models.CharField(max_length=500, blank=True)
    display_order = models.IntegerField(default=0)
    is_featured = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Achievement"
        verbose_name_plural = "Achievements"

    def __str__(self):
        return f"{self.number} - {self.title}"


class Certification(models.Model):
    title = models.CharField(max_length=200)
    provider = models.CharField(max_length=100)
    provider_color = models.CharField(max_length=50, default="text-[#A435F0]")
    desc = models.TextField()
    skills = models.JSONField(default=list, blank=True)
    issue_date = models.DateField(blank=True, null=True)
    credential_id = models.CharField(max_length=100, blank=True)
    certificate_url = models.CharField(max_length=500, blank=True, default="#")
    certificate_file = models.FileField(upload_to='certificates/', blank=True, null=True)
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Certification"
        verbose_name_plural = "Certifications"

    def __str__(self):
        return f"{self.title} ({self.provider})"


class Project(models.Model):
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200)
    desc = models.TextField()
    category = models.CharField(max_length=100, default="Web Application", blank=True)
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    features = models.JSONField(default=list, blank=True)
    tags = models.JSONField(default=list, blank=True)
    details_architecture = models.TextField(blank=True, help_text="System Architecture and key design details")
    details_learnings = models.TextField(blank=True, help_text="Learnings, workflows, auth and challenges")
    frontend_tech = models.CharField(max_length=255, blank=True)
    backend_tech = models.CharField(max_length=255, blank=True)
    database_tech = models.CharField(max_length=255, blank=True)
    other_tech = models.CharField(max_length=255, blank=True)
    github_link = models.CharField(max_length=500, blank=True, default="#")
    live_link = models.CharField(max_length=500, blank=True, default="#")
    gradient_color = models.CharField(max_length=100, default="from-accent/25 via-primary/15 to-highlight/10")
    project_date = models.CharField(max_length=50, blank=True)
    display_order = models.IntegerField(default=0)
    is_featured = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Project"
        verbose_name_plural = "Projects"

    def __str__(self):
        return f"{self.title} - {self.subtitle}"


class Service(models.Model):
    name = models.CharField(max_length=150)
    description = models.TextField()
    icon = models.CharField(max_length=50, default="HiOutlineCode")
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Service"
        verbose_name_plural = "Services"

    def __str__(self):
        return self.name


class Experience(models.Model):
    company_name = models.CharField(max_length=200)
    job_title = models.CharField(max_length=150)
    employment_type = models.CharField(max_length=100, default="Full-time")
    location = models.CharField(max_length=150, blank=True)
    start_date = models.CharField(max_length=50, blank=True)
    end_date = models.CharField(max_length=50, blank=True)
    currently_working = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    responsibilities = models.TextField(blank=True)
    technologies = models.JSONField(default=list, blank=True)
    company_url = models.CharField(max_length=500, blank=True)
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Experience"
        verbose_name_plural = "Experience"

    def __str__(self):
        return f"{self.job_title} at {self.company_name}"


class ContactInformation(models.Model):
    phone = models.CharField(max_length=50, default="+91 8438800150")
    whatsapp = models.CharField(max_length=50, default="+91 8438800150")
    email = models.EmailField(default="josesaranish@gmail.com")
    linkedin = models.CharField(max_length=200, default="jose-saranish-b-8490a238")
    github = models.CharField(max_length=200, default="https://github.com")
    location = models.CharField(max_length=150, default="Chennai, Tamil Nadu, India")
    contact_availability = models.CharField(max_length=100, default="Currently available")
    availability_subtext = models.CharField(max_length=200, default="Open to full-time, internship & freelance roles")
    short_contact_description = models.TextField(
        default="Whether you have a project, an opportunity, or just want to say hello — my inbox is always open."
    )
    other_social_links = models.JSONField(default=dict, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Contact Information"
        verbose_name_plural = "Contact Information"

    def __str__(self):
        return f"Contact Info ({self.email})"


class ContactMessage(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('in_progress', 'In Progress'),
        ('replied', 'Replied'),
        ('closed', 'Closed'),
    ]

    full_name = models.CharField(max_length=150)
    contact_type = models.CharField(max_length=50, default="Phone")
    phone = models.CharField(max_length=50, blank=True)
    whatsapp = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    subject = models.CharField(max_length=255)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    admin_notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self):
        return f"{self.full_name} - {self.subject} ({self.created_at.strftime('%Y-%m-%d %H:%M')})"


class HireInquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('in_progress', 'In Progress'),
        ('contacted', 'Contacted'),
        ('closed', 'Closed'),
    ]

    name = models.CharField(max_length=150)
    company = models.CharField(max_length=200)
    phone = models.CharField(max_length=50)
    email = models.EmailField()
    job_title = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    admin_notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Hire Inquiry"
        verbose_name_plural = "Hire Inquiries"

    def __str__(self):
        return f"{self.name} from {self.company} ({self.job_title})"


class SocialLink(models.Model):
    platform = models.CharField(max_length=100)
    url = models.CharField(max_length=500)
    icon_name = models.CharField(max_length=50, default="FaLinkedin")
    color_class = models.CharField(max_length=100, blank=True, default="hover:text-accent")
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = "Social Link"
        verbose_name_plural = "Social Links"

    def __str__(self):
        return f"{self.platform} - {self.url}"


class WebsiteSettings(models.Model):
    website_title = models.CharField(max_length=200, default="Jose Saranish D | Full Stack Developer Portfolio")
    meta_description = models.TextField(default="Portfolio of Jose Saranish D - Full Stack Developer.")
    keywords = models.CharField(max_length=500, default="Jose Saranish, Full Stack Developer, React, Django, Python")
    copyright_text = models.CharField(max_length=200, default="Jose Saranish. All Rights Reserved.")
    availability_text = models.CharField(max_length=200, default="Available for opportunities")
    footer_text = models.CharField(max_length=255, default="Building Digital Experiences Through Code. Passionate about creating scalable, user-friendly web applications.")
    craft_location = models.CharField(max_length=200, default="Crafted with love in Chennai, India")
    resume_file = models.FileField(upload_to='resume/', blank=True, null=True)
    profile_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Website Settings"
        verbose_name_plural = "Website Settings"

    def __str__(self):
        return self.website_title


class EmailServerConfig(models.Model):
    PROVIDER_CHOICES = [
        ('SMTP', 'Standard SMTP (Gmail / Custom Mail Server)'),
        ('Resend', 'Resend API (HTTPS - 100% Free Render Compatible)'),
        ('Brevo', 'Brevo / Sendinblue API (HTTPS - 100% Free Render Compatible)'),
    ]

    provider = models.CharField(
        max_length=50,
        choices=PROVIDER_CHOICES,
        default='SMTP',
        help_text="Choose sending protocol: SMTP for local/VPS or Resend/Brevo API over HTTPS (port 443) which works seamlessly on free cloud hosts like Render"
    )
    api_key = models.CharField(
        max_length=255,
        blank=True,
        default="",
        help_text="API Key when using Resend (e.g. re_...) or Brevo (e.g. xkeysib-...). Leave blank for standard SMTP."
    )
    smtp_host = models.CharField(
        max_length=255,
        default="smtp.gmail.com",
        help_text="SMTP Server Host (e.g. smtp.gmail.com, smtp.mailgun.org, smtp.sendgrid.net)"
    )
    smtp_port = models.IntegerField(
        default=465,
        help_text="SMTP Port (465 for SSL/TLS, 587 for STARTTLS, 25 for plain)"
    )
    use_ssl = models.BooleanField(
        default=True,
        help_text="Use SSL encryption (Recommended for port 465)"
    )
    use_tls = models.BooleanField(
        default=False,
        help_text="Use STARTTLS encryption (Recommended for port 587)"
    )
    smtp_user = models.CharField(
        max_length=255,
        default="josesaranish5@gmail.com",
        help_text="Sender / SMTP Username (e.g. your Gmail or email address)"
    )
    smtp_password = models.CharField(
        max_length=255,
        default="agqp ykbo ykcm txco",
        help_text="SMTP App Password or Authentication Token"
    )
    receiver_email = models.EmailField(
        default="josesaranish@gmail.com",
        help_text="Destination email where contact form submissions and hire inquiries will be received"
    )
    sender_display_name = models.CharField(
        max_length=150,
        default="Jose Saranish Portfolio",
        help_text="Display name for outgoing emails in the 'From' field"
    )
    timeout = models.IntegerField(
        default=15,
        help_text="Connection timeout in seconds (default: 15)"
    )
    is_active = models.BooleanField(
        default=True,
        help_text="Enable or disable email dispatch via this server"
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Email API Server"
        verbose_name_plural = "Email API Server"

    def clean(self):
        from django.core.exceptions import ValidationError
        if not self.pk and EmailServerConfig.objects.exists():
            raise ValidationError("Only one Email API Server configuration row is allowed. Please edit the existing record.")

    def save(self, *args, **kwargs):
        self.clean()
        if not self.pk and EmailServerConfig.objects.exists():
            self.pk = EmailServerConfig.objects.first().pk
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Email API Server ({self.smtp_host}:{self.smtp_port} - {self.smtp_user})"
