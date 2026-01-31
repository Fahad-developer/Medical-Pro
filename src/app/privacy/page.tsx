'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Privacy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Content sections animation
    const content = contentRef.current;
    if (content) {
      gsap.fromTo(
        content.querySelectorAll('.privacy-section'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: content,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const sections = [
    {
      title: "Information We Collect",
      content: [
        "Personal identification information (Name, email address, phone number)",
        "Practice information (Practice name, specialty, number of providers)",
        "Billing and claims data (Patient demographics, CPT/ICD codes, claim information)",
        "Technical data (IP address, browser type, device information)",
        "Communication data (Email correspondence, support tickets, phone calls)"
      ]
    },
    {
      title: "How We Use Your Information",
      content: [
        "To provide medical billing services and process claims",
        "To communicate with you about your account and services",
        "To improve our services and develop new features",
        "To ensure compliance with healthcare regulations",
        "To provide technical support and customer service",
        "To send important updates and regulatory notifications"
      ]
    },
    {
      title: "Data Security and Protection",
      content: [
        "256-bit SSL encryption for all data transmissions",
        "HIPAA-compliant data storage and processing",
        "Regular security audits and vulnerability assessments",
        "Employee training on data privacy and security",
        "Business associate agreements with all third-party vendors",
        "Incident response procedures for data breaches"
      ]
    },
    {
      title: "Sharing Your Information",
      content: [
        "We never sell your personal information to third parties",
        "Information is only shared with necessary parties for claim processing",
        "We may share aggregated, anonymized data for analytics",
        "Legal disclosure when required by law or court order",
        "Business associates who sign HIPAA agreements",
        "Payment processors for billing services"
      ]
    },
    {
      title: "Your Rights and Choices",
      content: [
        "Access to your personal data upon request",
        "Correction of inaccurate information",
        "Deletion of data when no longer needed for services",
        "Opt-out of marketing communications",
        "Data portability requests",
        "Restriction of processing under certain circumstances"
      ]
    },
    {
      title: "Cookies and Tracking",
      content: [
        "Essential cookies for website functionality",
        "Analytics cookies to improve user experience",
        "Session cookies for secure authentication",
        "No third-party advertising cookies",
        "Cookie consent management",
        "Ability to control cookie preferences"
      ]
    },
    {
      title: "Data Retention",
      content: [
        "Patient data retained for required legal periods (typically 7 years)",
        "Business records retained according to regulatory requirements",
        "Automatic deletion of data when retention period expires",
        "Secure data destruction procedures",
        "Audit logs for data access and modifications",
        "Compliance with state and federal retention requirements"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-blue-300">Last Updated: November 2024</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Privacy Policy
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your privacy is our priority. Learn how we collect, use, and protect your information 
            in compliance with HIPAA and healthcare privacy regulations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
              <span className="relative z-10">Contact Privacy Team</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </Link>
            <Link href="/compliance" className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-purple-500 text-purple-400 font-semibold rounded-xl hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105">
              <span className="relative z-10">HIPAA Compliance</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section ref={contentRef} className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Our Commitment to Privacy</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              At MediBill Pro, we are committed to protecting the privacy and security of your information. 
              As a healthcare technology company, we understand the importance of maintaining strict confidentiality 
              and complying with all applicable privacy laws, including HIPAA, HITECH, and state-specific regulations.
            </p>
            <p className="text-gray-300 leading-relaxed">
              This privacy policy explains how we collect, use, disclose, and safeguard your information when you 
              use our medical billing services. By using our services, you agree to the collection and use of 
              information in accordance with this policy.
            </p>
          </div>

          {sections.map((section, index) => (
            <div key={index} className="privacy-section glass rounded-2xl p-8 mb-6 card-hover">
              <h3 className="text-xl font-bold mb-4 text-white flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Information */}
          <div className="glass rounded-2xl p-8 mt-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Questions About Your Privacy?</h3>
            <p className="text-gray-300 mb-6">
              If you have any questions about this privacy policy or how we handle your information, 
              please contact our privacy team.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="text-left">
                <h4 className="font-semibold text-blue-400 mb-2">Email</h4>
                <p className="text-gray-300">privacy@medibillpro.com</p>
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-blue-400 mb-2">Phone</h4>
                <p className="text-gray-300">1-800-PRIVACY (1-800-774-8279)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Updates */}
      <section className="py-20 px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Policy Updates</h3>
            <p className="text-gray-300 mb-6">
              We may update this privacy policy from time to time. We will notify you of any changes 
              by posting the new policy on this page and updating the "Last Updated" date.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full backdrop-blur-sm">
              <svg className="w-5 h-5 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-blue-300 font-medium">Effective Date: November 1, 2024</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
