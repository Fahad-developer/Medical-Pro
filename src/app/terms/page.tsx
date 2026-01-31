'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Terms() {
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
        content.querySelectorAll('.terms-section'),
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
      title: "Acceptance of Terms",
      content: [
        "By accessing and using MediBill Pro services, you accept and agree to be bound by these terms",
        "These terms constitute a legally binding agreement between you and MediBill Pro",
        "If you do not agree to these terms, you may not use our services",
        "We reserve the right to modify these terms at any time",
        "Continued use of services constitutes acceptance of any modifications"
      ]
    },
    {
      title: "Service Description",
      content: [
        "MediBill Pro provides medical billing and revenue cycle management services",
        "Services include medical coding, claims processing, payment posting, and analytics",
        "We act as a business associate under HIPAA regulations",
        "Services are provided on a subscription basis with various pricing tiers",
        "We strive for 99.8% accuracy in claim processing"
      ]
    },
    {
      title: "Client Responsibilities",
      content: [
        "Provide accurate and complete patient and billing information",
        "Maintain proper documentation for all services rendered",
        "Notify us promptly of any changes to practice information",
        "Cooperate with our team during the claims process",
        "Maintain active professional licenses and certifications",
        "Pay service fees in accordance with your chosen plan"
      ]
    },
    {
      title: "Payment Terms",
      content: [
        "Monthly subscription fees are billed in advance",
        "Setup fees may apply for new implementations",
        "Payment is due within 30 days of invoice date",
        "Late payments may incur interest charges",
        "Services may be suspended for non-payment",
        "Refunds are handled on a case-by-case basis"
      ]
    },
    {
      title: "Data Security and HIPAA Compliance",
      content: [
        "We maintain HIPAA-compliant security measures",
        "All data is encrypted in transit and at rest",
        "Regular security audits and vulnerability assessments",
        "Business associate agreements with all vendors",
        "Employee training on privacy and security protocols",
        "Immediate breach notification as required by law"
      ]
    },
    {
      title: "Service Level Agreement",
      content: [
        "99.5% uptime guarantee for our online platform",
        "24-48 hour claim submission turnaround",
        "Email support response within 24 business hours",
        "Phone support during business hours (9 AM - 6 PM EST)",
        "Monthly performance reports and analytics",
        "Dedicated account manager for Professional and Enterprise plans"
      ]
    },
    {
      title: "Limitation of Liability",
      content: [
        "Our liability is limited to the fees paid for services",
        "We are not liable for lost revenues or indirect damages",
        "Maximum liability does not exceed one month of service fees",
        "We are not responsible for client data backup failures",
        "Force majeure events excuse performance delays",
        "Client assumes responsibility for data accuracy"
      ]
    },
    {
      title: "Termination",
      content: [
        "Either party may terminate with 30 days written notice",
        "Immediate termination for material breaches",
        "Final payment due upon termination",
        "Data export provided within 15 days of termination",
        "We retain data for required legal periods",
        "Outstanding fees must be paid before data export"
      ]
    },
    {
      title: "Intellectual Property",
      content: [
        "MediBill Pro retains all rights to our software and systems",
        "Client retains ownership of their practice data",
        "Limited license to use our platform for service duration",
        "No reverse engineering or decompilation of our systems",
        "Confidential information must be protected",
        "Trademarks and service marks are our property"
      ]
    },
    {
      title: "Dispute Resolution",
      content: [
        "Good faith negotiation for dispute resolution first",
        "Mediation required before legal action",
        "Jurisdiction limited to New York courts",
        "Attorney's fees awarded to prevailing party",
        "Class action waivers included in service agreement",
        "Arbitration available for certain disputes"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-purple-300">Last Updated: November 2024</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Terms of Service
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Clear terms for our professional relationship. Understand your rights and responsibilities 
            when using MediBill Pro's medical billing services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
              <span className="relative z-10">Legal Questions</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </Link>
            <Link href="/privacy" className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-purple-500 text-purple-400 font-semibold rounded-xl hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105">
              <span className="relative z-10">Privacy Policy</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section ref={contentRef} className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="glass rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Service Agreement</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              These Terms of Service ("Terms") govern your use of MediBill Pro's medical billing 
              and revenue cycle management services. By accessing or using our services, you agree 
              to be bound by these Terms and our Privacy Policy.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Please read these Terms carefully before using our services. If you do not agree to 
              these Terms, you may not access or use our services.
            </p>
          </div>

          {sections.map((section, index) => (
            <div key={index} className="terms-section glass rounded-2xl p-8 mb-6 card-hover">
              <h3 className="text-xl font-bold mb-4 text-white flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-300 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Information */}
          <div className="glass rounded-2xl p-8 mt-8">
            <h3 className="text-2xl font-bold mb-4 text-white">Legal Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-purple-400 mb-2">Legal Department</h4>
                <p className="text-gray-300">legal@medibillpro.com</p>
                <p className="text-gray-300">123 Healthcare Ave, Suite 100</p>
                <p className="text-gray-300">New York, NY 10001</p>
              </div>
              <div>
                <h4 className="font-semibold text-purple-400 mb-2">Business Hours</h4>
                <p className="text-gray-300">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                <p className="text-gray-300">Emergency: 24/7 Support Available</p>
                <p className="text-gray-300">Phone: 1-800-MEDIBILL (1-800-633-4245)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agreement Section */}
      <section className="py-20 px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="glass rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">By Using Our Services</h3>
            <p className="text-gray-300 mb-6">
              You acknowledge that you have read, understood, and agree to be bound by these Terms of Service 
              and our Privacy Policy. You also represent that you have the authority to enter into this agreement 
              on behalf of your healthcare practice.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full backdrop-blur-sm">
              <svg className="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-purple-300 font-medium">Effective Date: November 1, 2024</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
