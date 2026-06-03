'use client';

import { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitMessage('Thank you for reaching out! We will get back to you soon.');
    setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);

    setTimeout(() => setSubmitMessage(''), 5000);
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      content: '+1 (555) 123-4567',
      subtext: 'Mon-Sun: 9 AM - 9 PM',
    },
    {
      icon: '📧',
      title: 'Email',
      content: 'hello@avernidos.com',
      subtext: 'We reply within 24 hours',
    },
    {
      icon: '📍',
      title: 'Address',
      content: '123 Healthcare Street',
      subtext: 'Medical District, City 12345',
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-emerald-700">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 md:mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center group border border-green-100"
            >
              <div className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
              <p className="text-lg font-semibold text-green-600 mb-1">{info.content}</p>
              <p className="text-gray-600 text-sm">{info.subtext}</p>
            </div>
          ))}
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-green-100">
          <div className="grid md:grid-cols-2">
            {/* Left Side - Info */}
            <div className="hidden md:flex flex-col justify-center p-8 lg:p-12 bg-emerald-700 text-white">
              <h3 className="text-3xl font-bold mb-6">Quick Response</h3>
              <p className="text-green-100 mb-8 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours with personalized assistance for your healthcare needs.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="font-semibold">Expert Consultation</p>
                    <p className="text-green-100 text-sm">Our pharmacists will help with your queries</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="font-semibold">24/7 Availability</p>
                    <p className="text-green-100 text-sm">Reach out anytime, we&apos;re here to help</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="font-semibold">Confidential</p>
                    <p className="text-green-100 text-sm">Your information is completely secure</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-6 md:p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all resize-none"
                    placeholder="Tell us more..."
                  />
                </div>

                {submitMessage && (
                  <div className="p-4 bg-green-50 border border-green-300 rounded-lg">
                    <p className="text-green-700 font-semibold">{submitMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-700 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
