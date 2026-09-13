import os
import django
import json

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.test import Client

client = Client()

print("="*60)
print("RUNNING DJANGO REST API ENDPOINT TESTS")
print("="*60)

# 1. Test Public Endpoints
public_endpoints = [
    '/api/profile/',
    '/api/about/',
    '/api/education/',
    '/api/skills/',
    '/api/achievements/',
    '/api/certifications/',
    '/api/projects/',
    '/api/services/',
    '/api/contact-info/',
    '/api/social-links/',
    '/api/settings/',
]

for endpoint in public_endpoints:
    res = client.get(endpoint)
    assert res.status_code == 200, f"Failed GET {endpoint} - Status {res.status_code}"
    data = res.json()
    print(f"[PASS] GET {endpoint} -> Status 200 (Returned {len(data) if isinstance(data, list) else len(data.keys())} items/keys)")

# 2. Test Contact submission
contact_payload = {
    "name": "Test User",
    "contactType": "Phone",
    "phone": "+91 9999999999",
    "subject": "Collaboration Inquiry",
    "message": "Hello Jose, I would like to discuss a project with you."
}
res = client.post('/api/contact/', data=json.dumps(contact_payload), content_type='application/json')
assert res.status_code == 201, f"Failed POST /api/contact/ - Status {res.status_code}: {res.content}"
print("[PASS] POST /api/contact/ -> Status 201 (Message successfully saved to SQLite)")

# 3. Test Hire inquiry submission
hire_payload = {
    "name": "Acme Corp Recruiter",
    "company": "Acme Innovations",
    "phone": "+91 8888888888",
    "email": "recruiter@acme.com",
    "jobTitle": "Lead Full Stack Developer"
}
res = client.post('/api/hire/', data=json.dumps(hire_payload), content_type='application/json')
assert res.status_code == 201, f"Failed POST /api/hire/ - Status {res.status_code}: {res.content}"
print("[PASS] POST /api/hire/ -> Status 201 (Hire inquiry successfully saved to SQLite)")

# 4. Test Authentication
# 4a. Invalid login
invalid_res = client.post('/api/auth/login/', data=json.dumps({"username": "Jose", "password": "WrongPassword"}), content_type='application/json')
assert invalid_res.status_code == 400, f"Expected 400 for wrong credentials, got {invalid_res.status_code}"
print("[PASS] POST /api/auth/login/ (Wrong password rejected) -> Status 400")

# 4b. Valid login
valid_res = client.post('/api/auth/login/', data=json.dumps({"username": "Jose", "password": "Jose@2025"}), content_type='application/json')
assert valid_res.status_code == 200, f"Expected 200 for valid credentials, got {valid_res.status_code}: {valid_res.content}"
login_data = valid_res.json()
token = login_data.get('token')
assert token is not None, "Token missing in login response"
print(f"[PASS] POST /api/auth/login/ (Jose / Jose@2025 authenticated) -> Status 200 (Token: {token[:8]}...)")

# 5. Test Admin Protected Routes
# 5a. Unauthenticated access to admin messages (using fresh client without session)
unauth_client = Client()
unauth_res = unauth_client.get('/api/admin/messages/')
assert unauth_res.status_code in [401, 403], f"Expected 401/403 for unauthenticated access, got {unauth_res.status_code}"
print("[PASS] GET /api/admin/messages/ (Unauthenticated request blocked) -> Status 401/403")

# 5b. Authenticated access using Token
auth_client = Client()
auth_res = auth_client.get('/api/admin/messages/', HTTP_AUTHORIZATION=f'Token {token}')
assert auth_res.status_code == 200, f"Expected 200 for authenticated admin, got {auth_res.status_code}"
print(f"[PASS] GET /api/admin/messages/ (Authenticated Admin with Token) -> Status 200 (Found {len(auth_res.json())} messages)")

# 6. Test Email API Server Health & Singleton Enforcement
health_res = client.get('/api/health/')
assert health_res.status_code == 200, f"Expected 200 for health check, got {health_res.status_code}"
print(f"[PASS] GET /api/health/ -> Status 200: {health_res.json()}")

from portfolio.models import EmailServerConfig
from portfolio.admin import EmailServerConfigAdmin
from django.contrib.admin.sites import AdminSite
from django.core.exceptions import ValidationError

admin_site_obj = EmailServerConfigAdmin(EmailServerConfig, AdminSite())
assert admin_site_obj.has_add_permission(None) is False, "has_add_permission should be False when record exists"
print("[PASS] Django Admin has_add_permission is False when 1 Email API Server record exists")

try:
    c_extra = EmailServerConfig(smtp_host="mail.example.com")
    c_extra.clean()
    raise AssertionError("Should not allow creating a second EmailServerConfig record")
except ValidationError:
    print("[PASS] Model validation successfully blocked creation of a second Email API Server record")

print("="*60)
print("ALL BACKEND ENDPOINTS, AUTH & EMAIL API SERVER TESTS PASSED 100%!")
print("="*60)
