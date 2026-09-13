import smtplib
import ssl
import socket
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import formataddr
from datetime import datetime
import pytz
import logging

logger = logging.getLogger(__name__)


class IPv4SMTP(smtplib.SMTP):
    """SMTP subclass that forces IPv4 connections to prevent network unreachable errors on cloud hosts like Render."""
    def _get_socket(self, host, port, timeout):
        addr_info = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)
        last_err = None
        for res in addr_info:
            af, socktype, proto, canonname, sa = res
            try:
                raw_sock = socket.socket(af, socktype, proto)
                raw_sock.settimeout(timeout)
                raw_sock.connect(sa)
                return raw_sock
            except Exception as e:
                last_err = e
        if last_err:
            raise last_err
        raise socket.error(f"Could not connect via IPv4 to {host}:{port}")


class IPv4SMTP_SSL(smtplib.SMTP_SSL):
    """SMTP_SSL subclass that forces IPv4 connections to prevent network unreachable errors on cloud hosts like Render."""
    def _get_socket(self, host, port, timeout):
        addr_info = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)
        last_err = None
        for res in addr_info:
            af, socktype, proto, canonname, sa = res
            try:
                raw_sock = socket.socket(af, socktype, proto)
                raw_sock.settimeout(timeout)
                raw_sock.connect(sa)
                return self.context.wrap_socket(raw_sock, server_hostname=self._host)
            except Exception as e:
                last_err = e
        if last_err:
            raise last_err
        raise socket.error(f"Could not connect via IPv4 SSL to {host}:{port}")


def get_formatted_timestamp():
    """Returns the current timestamp formatted in Asia/Kolkata timezone."""
    kolkata_tz = pytz.timezone('Asia/Kolkata')
    now = datetime.now(kolkata_tz)
    return now.strftime('%A, %B %d, %Y, %I:%M:%S %p %Z')


def send_via_resend_api(api_key, sender_email, sender_name, receiver_email, subject, html_content, plain_text, reply_to=None):
    """Sends email via Resend REST API over standard HTTPS port 443 (100% Render compatible)."""
    import json
    import urllib.request
    
    url = "https://api.resend.com/emails"
    headers = {
        "Authorization": f"Bearer {api_key.strip()}",
        "Content-Type": "application/json",
        "User-Agent": "Django-Portfolio/1.0"
    }
    # Resend default free onboarding sender
    from_address = f"{sender_name} <onboarding@resend.dev>" if ("@" not in sender_email or "gmail.com" in sender_email.lower()) else f"{sender_name} <{sender_email}>"
    payload = {
        "from": from_address,
        "to": [receiver_email.strip()],
        "subject": subject,
        "html": html_content,
        "text": plain_text
    }
    if reply_to and '@' in reply_to:
        payload["reply_to"] = reply_to.strip()

    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            return True, None
    except urllib.error.HTTPError as e:
        err_body = e.read().decode('utf-8') if e.fp else str(e)
        logger.error(f"Resend API Error ({e.code}): {err_body}")
        return False, f"Resend API Error ({e.code}): {err_body}"


def send_via_brevo_api(api_key, sender_email, sender_name, receiver_email, subject, html_content, plain_text, reply_to=None):
    """Sends email via Brevo/Sendinblue REST API over standard HTTPS port 443 (100% Render compatible)."""
    import json
    import urllib.request

    url = "https://api.brevo.com/v3/smtp/email"
    headers = {
        "api-key": api_key.strip(),
        "Content-Type": "application/json",
        "User-Agent": "Django-Portfolio/1.0"
    }
    payload = {
        "sender": {"name": sender_name, "email": sender_email.strip()},
        "to": [{"email": receiver_email.strip()}],
        "subject": subject,
        "htmlContent": html_content,
        "textContent": plain_text
    }
    if reply_to and '@' in reply_to:
        payload["replyTo"] = {"email": reply_to.strip()}

    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            return True, None
    except urllib.error.HTTPError as e:
        err_body = e.read().decode('utf-8') if e.fp else str(e)
        logger.error(f"Brevo API Error ({e.code}): {err_body}")
        return False, f"Brevo API Error ({e.code}): {err_body}"


def send_email_via_config(subject, plain_text, html_content, reply_to=None):
    """
    Sends an email using the single EmailServerConfig record in the database.
    Supports Standard SMTP as well as Resend / Brevo HTTPS APIs (Port 443).
    Returns (success: bool, error_message: str or None).
    """
    from .models import EmailServerConfig

    config = EmailServerConfig.objects.first()
    if not config:
        err = "No Email API Server configuration found in database."
        logger.warning(err)
        return False, err

    if not config.is_active:
        err = "Email API Server is currently marked inactive in settings."
        logger.info(err)
        return False, err

    provider = (config.provider or 'SMTP').strip()
    api_key = (config.api_key or '').strip()
    receiver_email = config.receiver_email.strip()
    sender_name = (config.sender_display_name or 'Jose Saranish Portfolio').strip()
    smtp_user = config.smtp_user.strip()

    # 1. Resend API (HTTPS Port 443)
    if provider == 'Resend' or api_key.startswith('re_'):
        if not api_key:
            return False, "Resend API Key is required when Resend provider is selected."
        success, err = send_via_resend_api(api_key, smtp_user, sender_name, receiver_email, subject, html_content, plain_text, reply_to=reply_to)
        if success:
            logger.info(f"Email '{subject}' successfully sent via Resend HTTPS API to {receiver_email}")
            return True, None
        return False, err

    # 2. Brevo API (HTTPS Port 443)
    if provider == 'Brevo' or api_key.startswith('xkeysib-'):
        if not api_key:
            return False, "Brevo API Key is required when Brevo provider is selected."
        success, err = send_via_brevo_api(api_key, smtp_user, sender_name, receiver_email, subject, html_content, plain_text, reply_to=reply_to)
        if success:
            logger.info(f"Email '{subject}' successfully sent via Brevo HTTPS API to {receiver_email}")
            return True, None
        return False, err

    # 3. Standard SMTP with IPv4 and Dual-Port Fallback
    smtp_host = config.smtp_host.strip()
    smtp_port = config.smtp_port
    smtp_pass = config.smtp_password.replace(" ", "").strip()
    use_ssl = config.use_ssl
    use_tls = config.use_tls
    timeout = min(config.timeout or 6, 8)

    msg = MIMEMultipart('alternative')
    msg['Subject'] = subject
    msg['From'] = formataddr((sender_name, smtp_user))
    msg['To'] = receiver_email
    if reply_to and '@' in reply_to:
        msg['Reply-To'] = reply_to.strip()
    else:
        msg['Reply-To'] = smtp_user

    part_text = MIMEText(plain_text, 'plain', 'utf-8')
    part_html = MIMEText(html_content, 'html', 'utf-8')
    msg.attach(part_text)
    msg.attach(part_html)

    def send_via_ssl(port):
        context = ssl.create_default_context()
        with IPv4SMTP_SSL(smtp_host, port, context=context, timeout=timeout) as server:
            if smtp_user and smtp_pass:
                server.login(smtp_user, smtp_pass)
            server.sendmail(smtp_user, [receiver_email], msg.as_string())

    def send_via_tls(port):
        context = ssl.create_default_context()
        with IPv4SMTP(smtp_host, port, timeout=timeout) as server:
            server.ehlo()
            server.starttls(context=context)
            server.ehlo()
            if smtp_user and smtp_pass:
                server.login(smtp_user, smtp_pass)
            server.sendmail(smtp_user, [receiver_email], msg.as_string())

    # Build prioritized connection attempts (Primary first, then fallback)
    if use_tls or smtp_port == 587:
        attempts = [('587 (STARTTLS)', lambda: send_via_tls(587)), ('465 (SSL)', lambda: send_via_ssl(465))]
    else:
        attempts = [('465 (SSL)', lambda: send_via_ssl(465)), ('587 (STARTTLS)', lambda: send_via_tls(587))]

    errors = []
    for mode, method in attempts:
        try:
            method()
            logger.info(f"Email '{subject}' successfully dispatched to {receiver_email} via {mode}")
            return True, None
        except smtplib.SMTPAuthenticationError as e:
            err_msg = f"SMTP Authentication Error: {e}"
            logger.error(err_msg)
            return False, err_msg
        except Exception as e:
            errors.append(f"{mode}: {e}")
            logger.warning(f"SMTP attempt via {mode} failed: {e}")

    final_err = "; ".join(errors)
    logger.error(f"All SMTP dispatch attempts failed: {final_err}")
    return False, final_err


def send_contact_email(name, contact_type, detail, email, subject, message):
    """
    Constructs and sends an email notification for a new Contact Form submission.
    """
    from .models import EmailServerConfig
    config = EmailServerConfig.objects.first()
    smtp_user = config.smtp_user if config else 'Email Server'
    receiver_email = config.receiver_email if config else 'Portfolio Admin'

    timestamp = get_formatted_timestamp()
    email_subject = f"Portfolio Contact Form - {subject.strip()}"

    html_content = f"""
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f0f1a; border: 1px solid #2a2a40; border-radius: 16px; overflow: hidden; color: #e2e8f0;">
      <div style="background: linear-gradient(135deg, #443199, #792CA2, #C13383); padding: 24px 32px; text-align: center;">
        <h2 style="color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px;">📧 New Contact Form Submission</h2>
        <p style="color: #e0e0ff; margin: 6px 0 0 0; font-size: 13px;">Received via Jose Saranish Portfolio</p>
      </div>
      
      <div style="padding: 32px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold; width: 140px;">FULL NAME:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #ffffff; font-weight: 600;">{name.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">CONTACT TYPE:</td>
            <td style="padding: 10px 0; font-size: 14px; color: #c13383; font-weight: 700;">{contact_type}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">SUBMITTED DETAIL:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #38bdf8; font-family: monospace; font-weight: 600;">{detail}</td>
          </tr>
          {f'''<tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">VISITOR EMAIL:</td>
            <td style="padding: 10px 0; font-size: 14px; color: #e2e8f0;">{email.strip()}</td>
          </tr>''' if email else ''}
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">SUBJECT:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #ffffff; font-weight: 600;">{subject.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">SUBMITTED AT:</td>
            <td style="padding: 10px 0; font-size: 13px; color: #64748b;">{timestamp}</td>
          </tr>
        </table>

        <div style="margin-top: 24px; padding: 20px; background-color: #161628; border-left: 4px solid #792CA2; border-radius: 8px;">
          <h4 style="margin: 0 0 10px 0; color: #a855f7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message Content</h4>
          <p style="margin: 0; color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-line;">{message.strip()}</p>
        </div>
      </div>

      <div style="background-color: #0a0a14; padding: 16px 32px; border-top: 1px solid #1e1e30; text-align: center; font-size: 11px; color: #64748b;">
        Sent via Django Email API Server ({smtp_user}) to {receiver_email}
      </div>
    </div>
    """

    plain_text = f"""New Contact Form Submission

Full Name: {name.strip()}
Contact Type: {contact_type}
Submitted Detail: {detail}
{f'Visitor Email: {email.strip()}' if email else ''}
Subject: {subject.strip()}
Submitted At: {timestamp}

Message:
{message.strip()}
"""

    reply_to = email.strip() if (email and '@' in email) else None
    return send_email_via_config(email_subject, plain_text, html_content, reply_to=reply_to)


def send_hire_email(name, company, phone, email, job_title):
    """
    Constructs and sends an email notification for a new Hire Me Inquiry.
    """
    from .models import EmailServerConfig
    config = EmailServerConfig.objects.first()
    smtp_user = config.smtp_user if config else 'Email Server'
    receiver_email = config.receiver_email if config else 'Portfolio Admin'

    timestamp = get_formatted_timestamp()
    email_subject = f"Portfolio Hire Me Request - {job_title.strip()}"

    html_content = f"""
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f0f1a; border: 1px solid #2a2a40; border-radius: 16px; overflow: hidden; color: #e2e8f0;">
      <div style="background: linear-gradient(135deg, #10B981, #059669, #047857); padding: 24px 32px; text-align: center;">
        <h2 style="color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px;">💼 New Hire Me Inquiry</h2>
        <p style="color: #d1fae5; margin: 6px 0 0 0; font-size: 13px;">Received via Jose Saranish Portfolio (Hire Me Popup)</p>
      </div>
      
      <div style="padding: 32px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold; width: 140px;">CANDIDATE / NAME:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #ffffff; font-weight: 700;">{name.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">COMPANY NAME:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #34d399; font-weight: 600;">{company.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">JOB TITLE:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #f472b6; font-weight: 600;">{job_title.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">PHONE NO:</td>
            <td style="padding: 10px 0; font-size: 14px; color: #38bdf8; font-family: monospace;">{phone.strip()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">MAIL ID:</td>
            <td style="padding: 10px 0; font-size: 14px; color: #60a5fa;"><a href="mailto:{email.strip()}" style="color: #60a5fa; text-decoration: none;">{email.strip()}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #94a3b8; font-weight: bold;">SUBMITTED AT:</td>
            <td style="padding: 10px 0; font-size: 13px; color: #64748b;">{timestamp}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #0a0a14; padding: 16px 32px; border-top: 1px solid #1e1e30; text-align: center; font-size: 11px; color: #64748b;">
        Sent via Django Email API Server ({smtp_user}) to {receiver_email}
      </div>
    </div>
    """

    plain_text = f"""New Hire Me Inquiry

Name: {name.strip()}
Company Name: {company.strip()}
Job Title: {job_title.strip()}
Phone No: {phone.strip()}
Mail Id: {email.strip()}
Submitted At: {timestamp}
"""

    reply_to = email.strip() if (email and '@' in email) else None
    return send_email_via_config(email_subject, plain_text, html_content, reply_to=reply_to)


def send_contact_email_async(name, contact_type, detail, email, subject, message):
    """Dispatches contact form notification email in a background daemon thread."""
    import threading
    t = threading.Thread(
        target=send_contact_email,
        args=(name, contact_type, detail, email, subject, message),
        daemon=True
    )
    t.start()


def send_hire_email_async(name, company, phone, email, job_title):
    """Dispatches hire inquiry notification email in a background daemon thread."""
    import threading
    t = threading.Thread(
        target=send_hire_email,
        args=(name, company, phone, email, job_title),
        daemon=True
    )
    t.start()
