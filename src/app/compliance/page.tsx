'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Compliance() {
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
        content.querySelectorAll('.compliance-section'),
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

  const complianceAreas = [
    {
      title: "HIPAA Compliance",
      icon: "🛡️",
      description: "Full compliance with Health Insurance Portability and Accountability Act",
      features: [
        "Business Associate Agreements (BAAs) with all clients",
        "Administrative, physical, and technical safeguards",
        "Regular risk assessments and vulnerability scanning",
        "Employee HIPAA training and certification programs",
        "Breach notification procedures within 60 days",
        "Minimum necessary information use standards"
      ]
    },
    {
      title: "HITECH Act Compliance",
      icon: "💻",
      description: "Health Information Technology for Economic and Clinical Health Act standards",
      features: [
        "Meaningful use criteria implementation",
        "Electronic health record (EHR) integration standards",
        "Audit trail and logging capabilities",
        "Encryption standards for PHI transmission",
        "Business associate compliance monitoring",
        "Enhanced enforcement and penalty provisions"
      ]
    },
    {
      title: "PCI DSS Compliance",
      icon: "💳",
      description: "Payment Card Industry Data Security Standards for payment processing",
      features: [
        "Secure payment processing infrastructure",
        "Tokenization of payment card data",
        "Regular penetration testing and vulnerability assessments",
        "Secure network architecture and firewalls",
        "Restricted access to cardholder data",
        "Secure coding practices for payment applications"
      ]
    },
    {
      title: "SOC 2 Type II Certified",
      icon: "🏅",
      description: "Service Organization Control 2 Type II certification for security and availability",
      features: [
        "Annual independent SOC 2 audits",
        "Security, availability, and processing integrity controls",
        "Confidentiality and privacy safeguards",
        "Continuous monitoring and improvement",
        "Detailed audit reports available to clients",
        "Third-party validation of security controls"
      ]
    }
  ];

  const certifications = [
    {
      name: "HIPAA Compliant",
      description: "Fully compliant with all HIPAA privacy and security rules",
      status: "Active",
      expiry: "2025-12-31"
    },
    {
      name: "SOC 2 Type II",
      description: "Service Organization Control 2 Type II certified",
      status: "Active",
      expiry: "2025-06-30"
    },
    {
      name: "ISO 27001",
      description: "Information Security Management System certified",
      status: "Active",
      expiry: "2025-09-30"
    },
    {
      name: "PCI DSS Level 1",
      description: "Payment Card Industry Data Security Standard Level 1",
      status: "Active",
      expiry: "2025-03-31"
    }
  ];

  const securityMeasures = [
    {
      category: "Technical Safeguards",
      items: [
        "256-bit AES encryption for data at rest",
        "TLS 1.3 encryption for data in transit",
        "Multi-factor authentication (MFA) required",
        "Regular security patches and updates",
        "Intrusion detection and prevention systems",
        "Secure API endpoints with OAuth 2.0"
      ]
    },
    {
      category: "Physical Safeguards",
      items: [
        "24/7 monitored data center facilities",
        "Biometric access controls",
        "Environmental controls and fire suppression",
        "Redundant power and cooling systems",
        "Secure document disposal procedures",
        "Visitor management and escort policies"
      ]
    },
    {
      category: "Administrative Safeguards",
      items: [
        "Annual security awareness training",
        "Role-based access control (RBAC)",
        "Regular security policy reviews",
        "Incident response procedures",
        "Business continuity and disaster recovery plans",
        "Vendor risk management programs"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-full mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-emerald-300">Fully Compliant & Certified</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Compliance & Security
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Industry-leading compliance standards and security measures to protect your patients' 
            protected health information (PHI) and ensure regulatory adherence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105">
              <span className="relative z-10">Request Compliance Docs</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </Link>
            <Link href="/privacy" className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-emerald-500 text-emerald-400 font-semibold rounded-xl hover:bg-emerald-500 hover:text-white transition-all duration-300 hover:scale-105">
              <span className="relative z-10">Privacy Policy</span>
              <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Compliance Areas */}
      <section ref={contentRef} className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">Compliance Framework</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive compliance program covering all major healthcare regulations and standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {complianceAreas.map((area, index) => (
              <div key={index} className="compliance-section glass rounded-2xl p-8 card-hover">
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">{area.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{area.title}</h3>
                    <p className="text-gray-400">{area.description}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {area.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-center text-white">Active Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="glass rounded-xl p-6 text-center card-hover">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{cert.name}</h4>
                  <p className="text-gray-400 text-sm mb-3">{cert.description}</p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-sm font-medium">{cert.status}</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-2">Valid until {cert.expiry}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Security Measures */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-center text-white">Security Measures</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {securityMeasures.map((category, index) => (
                <div key={index} className="glass rounded-2xl p-8">
                  <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    {category.category}
                  </h4>
                  <ul className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Audit Reports */}
      <section className="py-20 px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="glass rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Audit Reports & Documentation</h3>
            <p className="text-gray-300 mb-6">
              Access our compliance documentation, audit reports, and security assessments. 
              Available to current clients and qualified prospects.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <button className="group relative inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105">
                <span className="relative z-10">Request SOC 2 Report</span>
                <svg className="w-4 h-4 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
              <button className="group relative inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-emerald-500 text-emerald-400 font-semibold rounded-lg hover:bg-emerald-500 hover:text-white transition-all duration-300 hover:scale-105">
                <span className="relative z-10">BAA Template</span>
                <svg className="w-4 h-4 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
