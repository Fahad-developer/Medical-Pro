'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import LoadingSpinner from '../components/LoadingSpinner';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    practice: '',
    specialty: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Form animation
    const form = formRef.current;
    if (form) {
      gsap.fromTo(
        form.querySelectorAll('.form-element'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: form,
            start: "top 80%",
          },
        }
      );
    }

    // Info cards animation
    const info = infoRef.current;
    if (info) {
      gsap.fromTo(
        info.querySelectorAll('.info-card'),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: info,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setSubmitMessage('Thank you for your inquiry! We will contact you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      practice: '',
      specialty: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      title: "Phone",
      content: "+1 (555) 123-4567",
      icon: "📞",
      description: "Mon-Fri 9AM-6PM EST"
    },
    {
      title: "Email",
      content: "info@medibillpro.com",
      icon: "✉️",
      description: "24/7 Support"
    },
    {
      title: "Office",
      content: "123 Healthcare Ave, Suite 100",
      icon: "📍",
      description: "New York, NY 10001"
    },
    {
      title: "Emergency",
      content: "+1 (555) 911-HELP",
      icon: "🚨",
      description: "Critical Issues Only"
    }
  ];

  const faqs = [
    {
      question: "How quickly can you start processing our claims?",
      answer: "We can typically begin processing claims within 48-72 hours after contract signing and initial setup."
    },
    {
      question: "What specialties do you support?",
      answer: "We support all medical specialties including cardiology, oncology, orthopedics, mental health, and more."
    },
    {
      question: "Do you offer training for our staff?",
      answer: "Yes, we provide comprehensive training for your staff on our systems and best practices."
    },
    {
      question: "How do you ensure data security?",
      answer: "We use HIPAA-compliant systems with end-to-end encryption and regular security audits."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="heading-responsive font-bold mb-6">
            <span className="gradient-text">Get in Touch</span>
            <br />
            Let's Transform Your Practice
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Ready to streamline your medical billing and boost your revenue?
            Our team of experts is here to help you achieve your financial goals.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div ref={formRef} className="glass p-8 rounded-xl">
              <h2 className="text-3xl font-bold mb-6">
                <span className="gradient-text">Send Us a Message</span>
              </h2>

              {submitMessage && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400">
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-element">
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Dr. John Smith"
                    />
                  </div>
                  <div className="form-element">
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@practice.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-element">
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="form-element">
                    <label className="block text-sm font-medium mb-2">Practice Name *</label>
                    <input
                      type="text"
                      name="practice"
                      value={formData.practice}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Smith Medical Center"
                    />
                  </div>
                </div>

                <div className="form-element">
                  <label className="block text-sm font-medium mb-2">Medical Specialty</label>
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select Specialty</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="oncology">Oncology</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="mental-health">Mental Health</option>
                    <option value="dermatology">Dermatology</option>
                    <option value="family-medicine">Family Medicine</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-element">
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tell us about your practice and how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full text-lg py-4 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div ref={infoRef} className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  <span className="gradient-text">Contact Information</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="info-card glass p-6 rounded-xl card-hover">
                      <div className="flex items-center mb-3">
                        <span className="text-2xl mr-3">{info.icon}</span>
                        <h3 className="font-semibold">{info.title}</h3>
                      </div>
                      <p className="text-primary font-medium mb-1">{info.content}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">Our Location</h3>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Office location"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Frequently Asked Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Got questions? We've got answers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="glass p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
