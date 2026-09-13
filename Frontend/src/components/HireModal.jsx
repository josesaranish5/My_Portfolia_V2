import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineCheckCircle, HiPaperAirplane } from 'react-icons/hi';
import confetti from 'canvas-confetti';
import { submitHireInquiry } from '../services/api';

export default function HireModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    jobTitle: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.company.trim()) errs.company = 'Company Name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone No is required';
    if (!formData.email.trim()) errs.email = 'Mail Id is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email required';
    if (!formData.jobTitle.trim()) errs.jobTitle = 'Job Title is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const triggerConfetti = () => {
    const end = Date.now() + 2500;
    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#443199', '#792CA2', '#C13383', '#E05454'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#443199', '#792CA2', '#C13383', '#E05454'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await submitHireInquiry(formData);
      if (res.success) {
        setIsSubmitting(false);
        setIsSuccess(true);
        triggerConfetti();
        setFormData({ name: '', company: '', phone: '', email: '', jobTitle: '' });
      } else {
        setIsSubmitting(false);
        setSubmitError(res.message || 'Failed to send Hire Me inquiry. Please try again.');
      }
    } catch (err) {
      console.error('API Error:', err);
      setIsSubmitting(false);
      setSubmitError(err.message || 'Unable to connect to backend server. Please ensure the Django backend is running.');
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setSubmitError('');
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        />

        {/* Modal Container */}
        <motion.div
          className="relative w-full max-w-lg bg-[#121222]/95 border border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl z-10 glass-card max-h-[90vh] overflow-y-auto"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Top accent glow line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-primary rounded-t-[2.5rem]" />

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/5 text-text-secondary hover:text-white hover:bg-white/10 transition-all cursor-pointer focus:outline-none"
            aria-label="Close popup"
          >
            <HiX className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <motion.div
              className="flex flex-col items-center justify-center text-center py-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center text-green-400 mb-5 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                <HiOutlineCheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2">Inquiry Submitted! 🎉</h3>
              <p className="text-text-secondary text-sm max-w-xs mb-6 leading-relaxed">
                Thank you for reaching out! Jose Saranish will review your message and connect with you shortly.
              </p>
              <button
                onClick={handleClose}
                className="px-8 py-3 rounded-xl bg-gradient-primary text-white font-semibold text-sm hover:opacity-95 transition-all shadow-[0_4px_15px_rgba(121,44,162,0.4)] cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          ) : (
            <div>
              <div className="mb-6 text-left">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 inline-block mb-2">
                  💼 Let's Collaborate
                </span>
                <h3 className="text-2xl font-extrabold text-white">Hire Me</h3>
                <p className="text-text-secondary text-xs mt-1">
                  Fill in your details below to discuss opportunities or projects.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
                    ⚠ {submitError}
                  </div>
                )}
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                    Name <span className="text-highlight">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-xl glass-input text-sm text-white border ${
                      errors.name ? 'border-red-400/80 focus:border-red-400' : 'border-white/10 focus:border-accent'
                    } focus:outline-none transition-all duration-200`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1 font-medium">⚠ {errors.name}</p>}
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                    Company Name <span className="text-highlight">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                    className={`w-full px-4 py-3 rounded-xl glass-input text-sm text-white border ${
                      errors.company ? 'border-red-400/80 focus:border-red-400' : 'border-white/10 focus:border-accent'
                    } focus:outline-none transition-all duration-200`}
                  />
                  {errors.company && <p className="text-red-400 text-xs mt-1 font-medium">⚠ {errors.company}</p>}
                </div>

                {/* Grid for Phone & Mail */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone No */}
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                      Phone No <span className="text-highlight">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 rounded-xl glass-input text-sm text-white border ${
                        errors.phone ? 'border-red-400/80 focus:border-red-400' : 'border-white/10 focus:border-accent'
                      } focus:outline-none transition-all duration-200`}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1 font-medium">⚠ {errors.phone}</p>}
                  </div>

                  {/* Mail Id */}
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                      Mail Id <span className="text-highlight">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-3 rounded-xl glass-input text-sm text-white border ${
                        errors.email ? 'border-red-400/80 focus:border-red-400' : 'border-white/10 focus:border-accent'
                      } focus:outline-none transition-all duration-200`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-medium">⚠ {errors.email}</p>}
                  </div>
                </div>

                {/* Job Title */}
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                    Job Title <span className="text-highlight">*</span>
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    placeholder="e.g. Full Stack Engineer / Technical Lead"
                    className={`w-full px-4 py-3 rounded-xl glass-input text-sm text-white border ${
                      errors.jobTitle ? 'border-red-400/80 focus:border-red-400' : 'border-white/10 focus:border-accent'
                    } focus:outline-none transition-all duration-200`}
                  />
                  {errors.jobTitle && <p className="text-red-400 text-xs mt-1 font-medium">⚠ {errors.jobTitle}</p>}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl text-white font-bold text-sm bg-gradient-primary disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group shadow-[0_4px_20px_rgba(121,44,162,0.4)]"
                    whileHover={{ scale: 1.01, boxShadow: '0 8px 25px rgba(193,51,131,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <HiPaperAirplane className="w-4 h-4 rotate-45 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
