/**
 * API Service Layer for connecting React Frontend to Django REST Framework Backend
 * Includes resilient error handling and automatic fallbacks to ensure zero UI interruption.
 */

const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
export const API_BASE_URL = RAW_API_URL.replace(/\/$/, '');

/**
 * Helper to resolve media URLs (e.g. /media/uploads/... to http://127.0.0.1:8000/media/uploads/...)
 */
export function resolveMediaUrl(path, fallback = '') {
  if (!path) return fallback;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:') || path.startsWith('data:')) {
    return path;
  }
  if (path.startsWith('/media/')) {
    return `${API_BASE_URL}${path}`;
  }
  return path;
}

/**
 * Fetch Profile and Hero Section Data
 */
export async function fetchProfile() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/profile/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[API Fallback] Profile data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch About Section Data
 */
export async function fetchAbout() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/about/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[API Fallback] About data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Education Timeline Data
 */
export async function fetchEducation() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/education/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Education data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Skills Grouped by Categories
 */
export async function fetchSkills() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/skills/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Skills data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Achievements Data
 */
export async function fetchAchievements() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/achievements/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Achievements data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Certifications Data
 */
export async function fetchCertifications() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/certifications/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Certifications data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Projects Data
 */
export async function fetchProjects() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/projects/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Projects data unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Contact Info
 */
export async function fetchContactInfo() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/contact-info/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[API Fallback] Contact info unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Social Links
 */
export async function fetchSocialLinks() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/social-links/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('[API Fallback] Social links unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Fetch Website Settings
 */
export async function fetchWebsiteSettings() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/settings/`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[API Fallback] Settings unavailable from Django, using local defaults:', err.message);
    return null;
  }
}

/**
 * Submit Contact Form Message
 */
export async function submitContactMessage(formData) {
  const response = await fetch(`${API_BASE_URL}/api/contact/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to submit contact message');
  }
  return data;
}

/**
 * Submit Hire Me Inquiry
 */
export async function submitHireInquiry(formData) {
  const response = await fetch(`${API_BASE_URL}/api/hire/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to submit hire inquiry');
  }
  return data;
}
