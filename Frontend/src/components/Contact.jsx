import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPhone, HiMail, HiOutlineCheckCircle, HiArrowRight } from 'react-icons/hi';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import confetti from 'canvas-confetti';
import { fetchContactInfo, submitContactMessage } from '../services/api';

// Floating Label Input / Select / Textarea component
function FloatingField({ id, name, label, type = 'text', value, onChange, error, as: As = 'input', rows, children }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || (value !== undefined && value !== null && String(value).length > 0);
  const inputClass = `w-full px-4 pt-6 pb-2 rounded-xl glass-input text-sm peer transition-all duration-300 ${error ? 'border-red-400/60' : ''}`;

  return (
    <div className="relative">
      {As === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${inputClass} resize-none`}
          placeholder=" "
        />
      ) : As === 'select' ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${inputClass} bg-[#161628] text-white cursor-pointer`}
        >
          {children}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={inputClass}
          placeholder=" "
        />
      )}
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-semibold ${
          isActive
            ? 'top-2 text-[10px] uppercase tracking-widest text-accent'
            : 'top-4 text-sm text-text-secondary/60'
        }`}
      >
        {label}
      </label>
      {/* Focus glow line */}
      <motion.div
        className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-primary rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{ transformOrigin: 'left' }}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            className="text-red-400 text-xs font-semibold mt-1.5 flex items-center gap-1"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
          >
            <span className="text-red-400">⚠</span> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    contactType: 'Phone',
    phone: '',
    whatsapp: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    fetchContactInfo().then((data) => {
      if (data) setContactData(data);
    });
  }, []);

  const phoneVal = contactData?.phone || '+91 8438800150';
  const whatsappVal = contactData?.whatsapp || '+91 8438800150';
  const emailVal = contactData?.email || 'josesaranish@gmail.com';
  const linkedinVal = contactData?.linkedin || 'jose-saranish-b-8490a238';
  const availabilityMain = contactData?.contact_availability || 'Currently available';
  const availabilitySub = contactData?.availability_subtext || 'Open to full-time, internship & freelance roles';
  const sectionDesc = contactData?.short_contact_description || 'Whether you have a project, an opportunity, or just want to say hello — my inbox is always open.';

  const contactInfo = [
    {
      contactType: 'WhatsApp',
      icon: FaWhatsapp,
      value: whatsappVal,
      href: `https://wa.me/${whatsappVal.replace(/[^0-9]/g, '')}`,
    },
    {
      contactType: 'G Mail',
      icon: SiGmail,
      value: emailVal,
      href: `mailto:${emailVal}`,
    },
    {
      contactType: 'Phone Call',
      icon: HiPhone,
      value: phoneVal,
      href: `tel:${phoneVal.replace(/\s+/g, '')}`,
    },
    {
      contactType: 'LinkedIn',
      icon: FaLinkedin,
      value: linkedinVal,
      href: linkedinVal.startsWith('http') ? linkedinVal : `https://linkedin.com/in/${linkedinVal}`,
    },
  ];

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Full name is required';
    if (!formData.contactType.trim()) e.contactType = 'Contact type is required';

    if (formData.contactType === 'Phone') {
      if (!formData.phone.trim()) e.phone = 'Phone No is required';
    } else if (formData.contactType === 'WhatsApp') {
      if (!formData.whatsapp.trim()) e.whatsapp = 'WhatsApp No is required';
    } else if (formData.contactType === 'GMail') {
      if (!formData.email.trim()) e.email = 'Email Address is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email address';
    }

    if (!formData.subject.trim()) e.subject = 'Subject is required';
    if (!formData.message.trim()) e.message = 'Message is required';
    else if (formData.message.trim().length < 10) e.message = 'At least 10 characters';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const triggerConfetti = () => {
    const end = Date.now() + 3000;
    (function frame() {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#443199', '#792CA2', '#C13383', '#E05454'] });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#443199', '#792CA2', '#C13383', '#E05454'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const res = await submitContactMessage(formData);
      if (res.success) {
        setIsSubmitting(false);
        setIsSuccess(true);
        triggerConfetti();
        setFormData({ name: '', contactType: 'Phone', phone: '', whatsapp: '', email: '', subject: '', message: '' });
      } else {
        setIsSubmitting(false);
        setSubmitError(res.message || 'Failed to submit message. Please try again.');
      }
    } catch (err) {
      console.error('API Error:', err);
      setIsSubmitting(false);
      setSubmitError(err.message || 'Unable to connect to backend server. Please ensure Django backend is running.');
    }
  };

  return (
    <section id="contact" className="relative py-24 border-t border-white/5 bg-dark-bg/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Get in touch
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's Work Together
          </motion.h2>
          <motion.div
            className="w-24 h-[3px] bg-gradient-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.p
            className="text-text-secondary mt-5 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {sectionDesc}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left column – contact info */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {contactInfo.map((info, idx) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={idx}
                  href={info.href}
                  target={['WhatsApp', 'LinkedIn'].includes(info.contactType) ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="glass-card p-5 rounded-2xl flex items-center gap-4 group hover:border-accent/40 cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="p-3.5 bg-primary/10 border border-primary/20 text-accent rounded-xl shrink-0 group-hover:bg-gradient-primary group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_4px_15px_rgba(121,44,162,0.3)] transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] uppercase font-bold text-accent tracking-widest block mb-0.5">
                      Contact Type: <span className="text-white font-extrabold">{info.contactType}</span>
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-accent transition-colors duration-200 block truncate">
                      {info.value}
                    </span>
                  </div>
                  <HiArrowRight className="w-4 h-4 text-text-secondary/40 group-hover:text-accent group-hover:translate-x-1 transition-all duration-200 ml-auto shrink-0" />
                </motion.a>
              );
            })}

            {/* Availability indicator */}
            <motion.div
              className="glass-card p-5 rounded-2xl flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
            >
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <div>
                <p className="text-sm font-bold text-white">{availabilityMain}</p>
                <p className="text-xs text-text-secondary">{availabilitySub}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column – Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-primary" />
              <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-gradient-primary opacity-5 blur-2xl" />

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center text-center py-16"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <motion.div
                      className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center text-green-400 mb-6 shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <HiOutlineCheckCircle className="w-14 h-14" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent! 🎉</h3>
                    <p className="text-text-secondary max-w-sm mb-8">Thank you for reaching out! Jose will reply within 24 hours.</p>
                    <motion.button
                      onClick={() => setIsSuccess(false)}
                      className="px-8 py-3 rounded-2xl border border-white/10 hover:bg-gradient-primary hover:border-transparent hover:text-white font-semibold text-sm transition-all duration-300 cursor-pointer"
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 text-left"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {submitError && (
                      <motion.div
                        className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold"
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                      >
                        ⚠ {submitError}
                      </motion.div>
                    )}

                    {/* 1. Full Name */}
                    <FloatingField
                      id="name"
                      name="name"
                      label="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                    />

                    {/* Row: 2. Contact Type & Dynamic Field */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FloatingField
                        id="contactType"
                        name="contactType"
                        label="Contact Type"
                        as="select"
                        value={formData.contactType}
                        onChange={handleChange}
                        error={errors.contactType}
                      >
                        <option value="Phone" className="bg-[#161628] text-white">Phone</option>
                        <option value="WhatsApp" className="bg-[#161628] text-white">WhatsApp</option>
                        <option value="GMail" className="bg-[#161628] text-white">GMail</option>
                      </FloatingField>

                      {formData.contactType === 'Phone' && (
                        <FloatingField
                          id="phone"
                          name="phone"
                          type="tel"
                          label="Phone No"
                          value={formData.phone}
                          onChange={handleChange}
                          error={errors.phone}
                        />
                      )}

                      {formData.contactType === 'WhatsApp' && (
                        <FloatingField
                          id="whatsapp"
                          name="whatsapp"
                          type="tel"
                          label="WhatsApp No"
                          value={formData.whatsapp}
                          onChange={handleChange}
                          error={errors.whatsapp}
                        />
                      )}

                      {formData.contactType === 'GMail' && (
                        <FloatingField
                          id="email"
                          name="email"
                          type="email"
                          label="Email Address"
                          value={formData.email}
                          onChange={handleChange}
                          error={errors.email}
                        />
                      )}
                    </div>

                    {/* Subject */}
                    <FloatingField
                      id="subject"
                      name="subject"
                      label="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      error={errors.subject}
                    />

                    {/* Your Message */}
                    <FloatingField
                      id="message"
                      name="message"
                      label="Your Message"
                      as="textarea"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      error={errors.message}
                    />

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl text-white font-bold text-sm bg-gradient-primary disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer relative overflow-hidden group"
                      whileHover={{ scale: 1.01, boxShadow: '0 8px 30px rgba(193,51,131,0.4)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg,#E05454,#C13383,#792CA2,#443199)' }} />
                      <span className="relative z-10 flex items-center gap-3">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            Send Message
                            <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                          </>
                        )}
                      </span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
