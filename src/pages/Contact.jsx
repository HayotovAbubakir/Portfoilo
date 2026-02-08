import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send as SendIcon } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

/**
 * Contact Page - Contact form and social links
 * Form validation and contact information
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle form input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      toast.error('Please enter your email');
      return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    if (!formData.message.trim()) {
      toast.error('Please enter your message');
      return false;
    }
    if (formData.message.trim().length < 10) {
      toast.error('Message must be at least 10 characters long');
      return false;
    }
    return true;
  };

  /**
   * Handle form submission
   * Note: This sends email via formspree.io free service
   * Alternative: Implement with Firebase or backend API
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Use Formspree if configured via environment variable, otherwise fallback to mailto
      const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
      if (formspreeId && formspreeId !== 'YOUR_FORM_ID') {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

        if (response.ok) {
          toast.success("Message sent successfully! I'll get back to you soon.");
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          toast.error('Failed to send via Formspree. Using email fallback.');
          // fallback to mailto below
          const mailto = `mailto:hayotovabubakir@gmail.com?subject=${encodeURIComponent(
            formData.subject || 'Contact from portfolio'
          )}&body=${encodeURIComponent(`Name: ${formData.name}\n\n${formData.message}`)}`;
          window.location.href = mailto;
        }
      } else {
        // No Formspree configured - fallback to opening user's email client
        const mailto = `mailto:hayotovabubakir@gmail.com?subject=${encodeURIComponent(
          formData.subject || 'Contact from portfolio'
        )}&body=${encodeURIComponent(`Name: ${formData.name}\n\n${formData.message}`)}`;
        window.location.href = mailto;
        toast.success('Opening your email client.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      toast.error('Failed to send message via network. Please email directly.');
      console.error('Form submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hayotovabubakir@gmail.com',
      href: 'mailto:hayotovabubakir@gmail.com',
      color: 'from-red-400 to-red-600',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+998 (91) 748-1820',
      href: 'tel:+998917481820',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: SendIcon,
      label: 'Telegram',
      value: '@abucha_o8',
      href: 'https://t.me/abucha_o8',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Abubakir Hayotov',
      href: 'https://www.linkedin.com/in/abubakir-hayotov-858a84366/',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'HayotovAbubakir',
      href: 'https://github.com/HayotovAbubakir',
      color: 'from-gray-600 to-gray-800',
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <Toaster position="top-center" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 animate-fade-in text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you. 
            Feel free to reach out through any of these channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 animate-slide-in">
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : '_self'}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="block group"
                  >
                    <div className={`bg-gradient-to-br ${info.color} p-1 rounded-lg`}>
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 group-hover:shadow-lg transition-all">
                        <div className="flex items-center gap-4">
                          <div
                            className={`bg-gradient-to-br ${info.color} p-3 rounded-lg flex-shrink-0`}
                          >
                            <Icon className="text-white" size={24} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                              {info.label}
                            </p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-sky-500 transition-colors">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Quick Response Time */}
            <div className="mt-8 bg-sky-50 dark:bg-sky-900/30 border border-sky-200 dark:border-sky-700 rounded-lg p-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-bold text-sky-600 dark:text-sky-400">
                  ⏱️ Response Time:
                </span>{' '}
                I typically respond within 24-48 hours.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 animate-fade-in">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-900 dark:text-white mb-2"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                    required
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900 dark:text-white mb-2"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                    required
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-gray-900 dark:text-white mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry, collaboration, etc."
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-900 dark:text-white mb-2"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, ideas, or just say hello!"
                    rows="6"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-3 bg-sky-500 text-white rounded-lg font-semibold hover:bg-sky-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
                >
                  <SendIcon size={20} />
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              {/* Form Note */}
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-6 text-center">
                Note: To use the contact form, you need to set up a Formspree endpoint.
                Alternatively, you can email me directly or use any of the contact methods above.
              </p>
            </div>
          </div>
        </div>

        {/* Alternative Contact Section */}
        <div className="mt-20 bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg p-12 text-center text-white animate-slide-in">
          <h2 className="text-3xl font-bold mb-4">Prefer Direct Contact?</h2>
          <p className="text-lg text-sky-100 mb-8 max-w-2xl mx-auto">
            You can always reach me directly via email or social media. 
            I'm always happy to have a conversation!
          </p>
          <a
            href="mailto:hayotovabubakir@gmail.com"
            className="inline-block px-8 py-3 bg-white text-sky-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Send Me An Email
          </a>
        </div>
      </div>
    </main>
  );
};

export default Contact;
