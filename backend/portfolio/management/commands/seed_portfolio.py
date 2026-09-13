from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from portfolio.models import (
    Profile, About, Education, SkillCategory, Skill,
    Achievement, Certification, Project, Service, Experience,
    ContactInformation, SocialLink, WebsiteSettings
)

class Command(BaseCommand):
    help = "Seed initial database content and admin user for Jose Portfolio CMS"

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE("[*] Starting Portfolio Database Seeding..."))

        # 1. Create / Update Superuser (Jose / Jose@2025)
        admin_user, created = User.objects.get_or_create(
            username="Jose",
            defaults={
                "email": "josesaranish@gmail.com",
                "first_name": "Jose",
                "last_name": "Saranish D",
                "is_staff": True,
                "is_superuser": True,
            }
        )
        admin_user.set_password("Jose@2025")
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.save()
        if created:
            self.stdout.write(self.style.SUCCESS("[OK] Admin superuser 'Jose' created successfully."))
        else:
            self.stdout.write(self.style.SUCCESS("[OK] Admin superuser 'Jose' password and permissions updated."))

        # 2. Seed Profile / Hero
        profile, _ = Profile.objects.get_or_create(
            id=1,
            defaults={
                "full_name": "Jose Saranish D",
                "title": "Full Stack Developer",
                "titles_list": ["Full Stack Developer", "IT Graduate", "Problem Solver"],
                "introduction": "Hello, I'm Jose Saranish D",
                "hero_description": "Passionate Full Stack Developer with experience in web development, team leadership, and building impactful software solutions. Smart India Hackathon Finalist and Team Leader.",
                "availability_status": "Available for opportunities",
                "is_available": True,
                "profile_image_url": "/profile.png",
                "resume_download_url": "/resume.pdf",
                "primary_cta_text": "📄 Download Resume",
                "secondary_cta_text": "Contact Me →",
                "stack_tags": ["React", "Node.js", "MongoDB", "Python", "Java", "PHP Yii 2"],
            }
        )
        self.stdout.write(self.style.SUCCESS("[OK] Profile & Hero seeded."))

        # 3. Seed About
        about, _ = About.objects.get_or_create(
            id=1,
            defaults={
                "about_title": "Engineering solutions, leading with purpose.",
                "about_description_p1": "I am Jose Saranish D, a passionate Information Technology graduate from Kings Engineering College, Chennai. I enjoy solving real-world problems through technology and developing scalable web applications.",
                "about_description_p2": "My journey includes leading teams, participating in national-level hackathons, and building healthcare-focused software solutions. I continuously learn new technologies and strive to deliver impactful digital experiences.",
                "cgpa": "7.9",
                "graduate_status": "B.Tech Graduate",
                "department": "Information Technology",
                "college": "Kings Engineering College, Chennai",
                "period": "2021 – 2025",
                "stats": [
                    { "icon": "HiAcademicCap", "title": "B.Tech Graduate", "desc": "Information Technology, Kings Engineering College", "stat": 7, "suffix": ".9 CGPA" },
                    { "icon": "FaTrophy", "title": "SIH Finalist", "desc": "Smart India Hackathon 2023, National Level", "stat": 0, "suffix": "" },
                    { "icon": "HiUserGroup", "title": "Team Leader", "desc": "Led 6-member dev & hackathon teams", "stat": 6, "suffix": "+" },
                    { "icon": "HiCode", "title": "Full Stack Dev", "desc": "MERN Stack, Python, Java, PHP Yii 2", "stat": 2, "suffix": " Projects" },
                ]
            }
        )
        self.stdout.write(self.style.SUCCESS("[OK] About Me section seeded."))

        # 4. Seed Education
        Education.objects.all().delete()
        educations = [
            {
                "institution_name": "Kings Engineering College, Chennai",
                "education_type": "College",
                "degree": "B.Tech Information Technology",
                "department": "Information Technology",
                "period": "2021 – 2025",
                "start_year": "2021",
                "end_year": "2025",
                "grade": "CGPA: 7.9",
                "percentage": "",
                "description": "Graduated with 7.9 CGPA in B.Tech Information Technology with leadership roles in hackathons and college technical initiatives.",
                "icon": "🎓",
                "display_order": 1,
                "is_active": True,
            },
            {
                "institution_name": "EKA Ratchagar Sabai Higher Secondary School",
                "education_type": "School",
                "degree": "Higher Secondary Certificate (HSC)",
                "department": "Computer Science & Mathematics",
                "period": "Completed 2021",
                "start_year": "2019",
                "end_year": "2021",
                "grade": "Percentage: 82.25%",
                "percentage": "82.25%",
                "description": "Completed Higher Secondary Certificate with strong academic foundation in Mathematics and Computer Science.",
                "icon": "🏫",
                "display_order": 2,
                "is_active": True,
            }
        ]
        for edu in educations:
            Education.objects.create(**edu)
        self.stdout.write(self.style.SUCCESS("[OK] Education records seeded."))

        # 5. Seed Skill Categories and Skills
        SkillCategory.objects.all().delete()
        skills_data = [
            {
                "category": "Frontend Development",
                "icon_name": "HiOutlineCode",
                "description": "Designing elegant, responsive, user-centric interfaces. Proficient in modern CSS layout methods, single-page application architectures, and robust DOM integrations.",
                "order": 1,
                "skills": [
                    { "name": "HTML5 / Semantic markup", "level": 90, "order": 1 },
                    { "name": "CSS3 / Tailwind CSS v4", "level": 85, "order": 2 },
                    { "name": "JavaScript (ES6+)", "level": 85, "order": 3 },
                    { "name": "Angular Framework", "level": 75, "order": 4 },
                ]
            },
            {
                "category": "Backend Development",
                "icon_name": "HiOutlineServer",
                "description": "Architecting scalable server-side systems, designing RESTful APIs, and implementing business logic in object-oriented and functional scripting environments.",
                "order": 2,
                "skills": [
                    { "name": "Node.js Runtime", "level": 80, "order": 1 },
                    { "name": "Express.js Framework", "level": 78, "order": 2 },
                    { "name": "PHP / Yii 2 Framework", "level": 75, "order": 3 },
                    { "name": "Python Programming", "level": 75, "order": 4 },
                    { "name": "Java Platform", "level": 70, "order": 5 },
                    { "name": "Django & Django REST Framework", "level": 85, "order": 6 },
                ]
            },
            {
                "category": "Database Management",
                "icon_name": "HiOutlineDatabase",
                "description": "Formulating efficient data schemas, executing relational joins, configuring indices, and managing document-oriented databases.",
                "order": 3,
                "skills": [
                    { "name": "MongoDB (NoSQL)", "level": 80, "order": 1 },
                    { "name": "MySQL (Relational)", "level": 82, "order": 2 },
                    { "name": "SQLite Database", "level": 85, "order": 3 },
                ]
            },
            {
                "category": "Tools & Platforms",
                "icon_name": "HiOutlineTerminal",
                "description": "Streamlining development operations with version control pipelines, configuring workspace integrations, and engineering custom reports.",
                "order": 4,
                "skills": [
                    { "name": "Git & GitHub Workflow", "level": 88, "order": 1 },
                    { "name": "VS Code & CLI Tools", "level": 90, "order": 2 },
                    { "name": "Power BI Analytics", "level": 75, "order": 3 },
                ]
            }
        ]

        for cat_info in skills_data:
            category = SkillCategory.objects.create(
                title=cat_info["category"],
                icon_name=cat_info["icon_name"],
                description=cat_info["description"],
                display_order=cat_info["order"],
                is_active=True
            )
            for skill_item in cat_info["skills"]:
                Skill.objects.create(
                    category=category,
                    name=skill_item["name"],
                    level=skill_item["level"],
                    display_order=skill_item["order"],
                    is_active=True
                )
        self.stdout.write(self.style.SUCCESS("[OK] Skill categories and skills seeded."))

        # 6. Seed Achievements
        Achievement.objects.all().delete()
        achievements_data = [
            {
                "number": "01",
                "title": "Smart India Hackathon 2023",
                "subtitle": "Finalist & Team Leader",
                "project": "Threat Zone of an Explosion in Oil & Gas Handling Industries",
                "desc": "Led a multidisciplinary engineering team to build an interactive blast-zone tool calculating hazard thresholds for gas release and explosion impacts at a national level.",
                "tags": ["National Level", "Team Lead", "Problem Solving"],
                "achievement_level": "National Level",
                "icon_name": "FaTrophy",
                "display_order": 1,
                "is_featured": True,
                "is_active": True
            },
            {
                "number": "02",
                "title": "SIH IDE Bootcamp",
                "subtitle": "Team of Best Performance",
                "project": "Awarded by Ministry of Education",
                "desc": "Recognized for outstanding excellence in product ideation, pitch delivery, and business model innovation during the Smart India Hackathon intensive bootcamp.",
                "tags": ["Ministry of Education", "Ideation", "Best Team"],
                "achievement_level": "National Level",
                "icon_name": "HiSparkles",
                "display_order": 2,
                "is_featured": True,
                "is_active": True
            },
            {
                "number": "03",
                "title": "Leadership & Delivery",
                "subtitle": "Team Management",
                "project": "Agile & Collaborative Outcomes",
                "desc": "Orchestrated project timelines, delegated functional tasks, and drove collaborative outcomes for multiple successful engineering and web development initiatives.",
                "tags": ["Agile", "Team Delegation", "Milestone-Driven"],
                "achievement_level": "Team Leadership",
                "icon_name": "HiShieldCheck",
                "display_order": 3,
                "is_featured": True,
                "is_active": True
            }
        ]
        for ach in achievements_data:
            Achievement.objects.create(**ach)
        self.stdout.write(self.style.SUCCESS("[OK] Achievements seeded."))

        # 7. Seed Certifications
        Certification.objects.all().delete()
        certifications_data = [
            {
                "title": "MySQL Bootcamp",
                "provider": "Udemy",
                "provider_color": "text-[#A435F0]",
                "desc": "Comprehensive study of relational databases — complex JOINs, stored procedures, indexing strategies, and query optimization patterns.",
                "skills": ["SQL", "Indexing", "Stored Procs", "Query Tuning"],
                "display_order": 1,
                "is_active": True
            },
            {
                "title": "Project Management",
                "provider": "Great Learning",
                "provider_color": "text-[#47A248]",
                "desc": "Acquired core project planning fundamentals — scope definition, team communication protocols, sprint cycles, and resource allocation.",
                "skills": ["Agile", "Sprint Planning", "Resource Mgmt", "Communication"],
                "display_order": 2,
                "is_active": True
            },
            {
                "title": "Web Design Course",
                "provider": "Udemy",
                "provider_color": "text-[#A435F0]",
                "desc": "Mastered modern responsive UI/UX — CSS grids, typography systems, color theory, and wireframing methodologies for digital interfaces.",
                "skills": ["UI/UX", "CSS Grids", "Typography", "Wireframing"],
                "display_order": 3,
                "is_active": True
            }
        ]
        for cert in certifications_data:
            Certification.objects.create(**cert)
        self.stdout.write(self.style.SUCCESS("[OK] Certifications seeded."))

        # 8. Seed Projects
        Project.objects.all().delete()
        projects_data = [
            {
                "title": "Expense Tracker",
                "subtitle": "Personal Finance & Analytics Platform",
                "desc": "A comprehensive full-stack personal finance and expense management platform with real-time analytics, budgeting systems, unified ledgers, and automated recurring transaction tracking.",
                "tags": ["Django REST", "React.js", "Chart.js", "Python", "TailwindCSS", "PostgreSQL"],
                "features": [
                    "Financial Dashboard: Real-time income vs. expense analytics, dual account tracking (Wallet vs Bank), spending trend charts & health score metrics.",
                    "Income & Expense Management: Full CRUD tracking with categorization, payment method assignment & running account balance calculations.",
                    "Unified Transaction Ledger: Single searchable transaction history including income, expenses, and inter-account transfers (/convert/).",
                    "Budgeting System: Monthly budget setup per category with visual spending limits & progress indicators.",
                    "Smart Recurring Transactions: Automated generation of due items with smart confirmation/skip UI workflow.",
                    "Reports & Auth: Analytical export capabilities (JSON/CSV backup & restore) & session-based Django REST authentication (/api/v2/auth/)."
                ],
                "details_architecture": "Financial Dashboard: Real-time income vs. expense analytics. Dual account tracking (Wallet vs Bank balances). Daily spending trend charts, category breakdown pie/bar charts, and financial health score metrics.\n\nIncome & Expense Management: Full CRUD tracking for income and expense transactions. Categorization, payment method assignment, and running account balance calculations.\n\nUnified Transaction Ledger: Single searchable transaction history including income, expenses, and inter-account transfers/conversions (/convert/).\n\nBudgeting System: Monthly budget setup per category with visual spending limits and progress indicators.",
                "details_learnings": "Smart Recurring Transactions: Automated generation of due recurring income and expense items. Smart confirmation/skip UI workflow for pending items.\n\nReports & Data Management: Analytical export capabilities (JSON / CSV backup and restore options).\n\nAuthentication & Profile Management: Session-based Django REST authentication (/api/v2/auth/login/, /api/v2/auth/logout/) with profile settings.",
                "live_link": "https://expense-tracker-new-12rs.onrender.com/",
                "github_link": "https://expense-tracker-new-12rs.onrender.com/",
                "gradient_color": "from-accent/25 via-primary/15 to-highlight/10",
                "category": "Full Stack Platform",
                "display_order": 1,
                "is_featured": True,
                "is_active": True
            },
            {
                "title": "Health Bridge",
                "subtitle": "Healthcare Web Application",
                "desc": "A comprehensive healthcare coordination platform connecting patients, hospitals, and blood donors across Tamil Nadu. Built to streamline critical medical requests and real-time donor availability.",
                "tags": ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
                "features": [
                    "Hospital facility & services directory",
                    "Real-time blood donation request board",
                    "SMS/email alert system for matched donors"
                ],
                "details_architecture": "MERN stack model (MongoDB, Express, Node.js) representing a stateless API layout, serving fully responsive native HTML/CSS/JS frontend views.",
                "details_learnings": "Formulated custom index-based location-query parameters to filter and return the nearest blood donors based on request postal codes. Solved synchronization issues on the donor dashboard.",
                "live_link": "#",
                "github_link": "#",
                "gradient_color": "from-primary/20 via-secondary/10 to-accent/5",
                "category": "Healthcare Application",
                "display_order": 2,
                "is_featured": True,
                "is_active": True
            },
            {
                "title": "Threat Zone Calculator",
                "subtitle": "Explosion Risk Analyst (SIH 2023)",
                "desc": "Real-time hazard dispersion calculation system built for oil and gas handling facilities. Simulates gas releases and defines safe exclusion boundaries under meteorological conditions.",
                "tags": ["Python", "React.js", "Flask", "Power BI", "GIS Maps"],
                "features": [
                    "Blast threshold & dispersion modeling",
                    "Risk contour overlays on active maps",
                    "Integrated safety reports & alerts"
                ],
                "details_architecture": "Python Flask micro-service executing chemical expansion and dispersion scripts, integrated with a React.js client interface mapping zones on Leaflet GIS maps.",
                "details_learnings": "Translated heavy mathematical blast equations (overpressure threshold models) into micro-second Python routines. Handled real-time visual rendering of threat envelopes over maps.",
                "live_link": "#",
                "github_link": "#",
                "gradient_color": "from-secondary/20 via-accent/10 to-highlight/5",
                "category": "Simulation & Risk Analysis",
                "display_order": 3,
                "is_featured": True,
                "is_active": True
            }
        ]
        for proj in projects_data:
            Project.objects.create(**proj)
        self.stdout.write(self.style.SUCCESS("[OK] Projects seeded."))

        # 9. Seed Services
        Service.objects.all().delete()
        services_data = [
            { "name": "Full Stack Development", "description": "End-to-end web architecture from responsive client interfaces to high-performance server APIs and data models.", "icon": "HiOutlineCode", "display_order": 1 },
            { "name": "Web Application Development", "description": "Building modern, scalable single-page and progressive web applications with dynamic state management.", "icon": "HiOutlineGlobeAlt", "display_order": 2 },
            { "name": "Backend Development", "description": "Robust server-side engineering, database modeling, schema design, and microservices.", "icon": "HiOutlineServer", "display_order": 3 },
            { "name": "REST API Development", "description": "Designing clean, secure, and well-documented RESTful and JSON APIs using Django REST Framework.", "icon": "HiOutlineTerminal", "display_order": 4 },
            { "name": "Database Development", "description": "Schema optimization, indexing, query tuning, and database modeling for SQLite, MySQL, and MongoDB.", "icon": "HiOutlineDatabase", "display_order": 5 }
        ]
        for s in services_data:
            Service.objects.create(**s, is_active=True)
        self.stdout.write(self.style.SUCCESS("[OK] Services seeded."))

        # 10. Seed Contact Information
        ContactInformation.objects.all().delete()
        ContactInformation.objects.create(
            phone="+91 8438800150",
            whatsapp="+91 8438800150",
            email="josesaranish@gmail.com",
            linkedin="jose-saranish-b-8490a238",
            github="https://github.com",
            location="Chennai, Tamil Nadu, India",
            contact_availability="Currently available",
            availability_subtext="Open to full-time, internship & freelance roles",
            short_contact_description="Whether you have a project, an opportunity, or just want to say hello — my inbox is always open."
        )
        self.stdout.write(self.style.SUCCESS("[OK] Contact information seeded."))

        # 11. Seed Social Links
        SocialLink.objects.all().delete()
        socials = [
            { "platform": "LinkedIn", "url": "https://linkedin.com/in/jose-saranish-b-8490a238", "icon_name": "FaLinkedin", "color_class": "hover:text-[#0A66C2]", "display_order": 1 },
            { "platform": "GitHub", "url": "https://github.com", "icon_name": "FaGithub", "color_class": "hover:text-white", "display_order": 2 },
            { "platform": "Email", "url": "mailto:josesaranish@gmail.com", "icon_name": "HiMail", "color_class": "hover:text-accent", "display_order": 3 },
            { "platform": "WhatsApp", "url": "https://wa.me/918438800150", "icon_name": "FaWhatsapp", "color_class": "hover:text-[#25D366]", "display_order": 4 },
        ]
        for s in socials:
            SocialLink.objects.create(**s, is_active=True)
        self.stdout.write(self.style.SUCCESS("[OK] Social links seeded."))

        # 12. Seed Website Settings
        WebsiteSettings.objects.all().delete()
        WebsiteSettings.objects.create(
            website_title="Jose Saranish D | Full Stack Developer Portfolio",
            meta_description="Portfolio of Jose Saranish D - Full Stack Developer. Passionate about creating scalable, user-friendly web applications.",
            keywords="Jose Saranish, Full Stack Developer, React, Django, Python, Web Development, Portfolio",
            copyright_text="Jose Saranish. All Rights Reserved.",
            availability_text="Available for opportunities",
            footer_text="Building Digital Experiences Through Code. Passionate about creating scalable, user-friendly web applications.",
            craft_location="Crafted with love in Chennai, India"
        )
        self.stdout.write(self.style.SUCCESS("[OK] Website settings seeded."))

        self.stdout.write(self.style.SUCCESS("[OK] Database seeding completed successfully!"))
