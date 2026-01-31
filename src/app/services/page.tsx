'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import './services.css';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero animation
    const tl = gsap.timeline();
    tl.fromTo(
      '.services-hero-content > *',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
    );

    // Services cards animation
    const services = servicesRef.current;
    if (services) {
      gsap.fromTo(
        services.querySelectorAll('.service-detail-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: services,
            start: "top 80%",
          },
        }
      );
    }

    // Process steps animation
    const process_section = processRef.current;
    if (process_section) {
      gsap.fromTo(
        process_section.querySelectorAll('.process-step'),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: process_section,
            start: "top 75%",
          },
        }
      );
    }

    // Pricing cards animation
    const pricing = pricingRef.current;
    if (pricing) {
      gsap.fromTo(
        pricing.querySelectorAll('.pricing-card-enhanced'),
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: pricing,
            start: "top 75%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const services = [
    {
      title: "Medical Coding & Auditing",
      description: "Expert medical coding services with certified professionals ensuring maximum reimbursement and compliance for your practice.",
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconBg: "from-blue-500 to-cyan-500",
      features: [
        "CPT, ICD-10, and HCPCS coding",
        "Coding audits and compliance reviews",
        "Denial management and appeals",
        "Documentation improvement"
      ],
      price: "Starting at $499/mo",
      popular: false
    },
    {
      title: "RCM Management",
      description: "End-to-end revenue cycle management from patient registration to final payment collection.",
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      gradient: "from-purple-500/20 to-pink-500/20",
      iconBg: "from-purple-500 to-pink-500",
      features: [
        "Patient registration and verification",
        "Charge capture and entry",
        "Claims submission and tracking",
        "Payment posting and reconciliation"
      ],
      price: "Starting at $899/mo",
      popular: true
    },
    {
      title: "Specialty Billing",
      description: "Specialized billing solutions tailored to your medical specialty with industry-specific expertise.",
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      gradient: "from-emerald-500/20 to-teal-500/20",
      iconBg: "from-emerald-500 to-teal-500",
      features: [
        "Cardiology & Oncology experts",
        "Orthopedic surgery billing",
        "Mental health billing",
        "Dermatology services"
      ],
      price: "Starting at $699/mo",
      popular: false
    },
    {
      title: "Analytics & Consulting",
      description: "Advanced analytics and consulting services to optimize your practice's financial performance.",
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      gradient: "from-orange-500/20 to-red-500/20",
      iconBg: "from-orange-500 to-red-500",
      features: [
        "Revenue cycle analysis",
        "KPI dashboards and reporting",
        "Process optimization",
        "Staff training and education"
      ],
      price: "Starting at $1,299/mo",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Hero Section */}
      <section ref={heroRef} className="services-hero">
        <div className="services-hero-content">
          <div className="services-badge">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Premium Billing Services
          </div>
          <h1 className="services-title-large">
            Elevate Your Practice<br />
            <span className="text-gradient">With Intelligent Solutions</span>
          </h1>
          <p className="services-description-large">
            Comprehensive medical billing services managed by industry leaders.
            We combine AI technology with human expertise to maximize your revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4 shadow-lg shadow-blue-500/20">
              Get Started Now
            </Link>
            <button className="btn btn-secondary text-lg px-8 py-4 backdrop-blur-sm">
              View Case Studies
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="services-grid-section bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Service Packages</h2>
            <p className="text-xl text-muted-foreground">Tailored solutions for every stage of your growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className={`service-detail-card group relative ${service.popular ? 'ring-2 ring-primary/50 shadow-2xl shadow-primary/10' : ''}`}>
                {service.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-bold rounded-b-lg uppercase tracking-wider shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className={`card-icon-wrapper bg-gradient-to-br ${service.gradient} group-hover:scale-110 transition-all duration-500`}>
                  <div className={`w-full h-full rounded-xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-500`}>
                    <div className="transform scale-75">
                      {service.icon}
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all duration-500">
                    {service.title}
                  </h3>
                  {service.popular && (
                    <div className="flex-shrink-0 ml-2">
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-400 mb-5 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-xs text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${service.iconBg} flex items-center justify-center mr-2.5 flex-shrink-0 shadow-md`}>
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-gray-700/50 group-hover:border-gray-600/50 transition-colors duration-300">
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">Starting from</span>
                    <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                      {service.price}
                    </span>
                  </div>
                  <Link
                    href="/contact"
                    className="group/btn relative overflow-hidden px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 text-sm"
                  >
                    <span className="relative z-10 flex items-center">
                      Get Started
                      <svg className="w-3.5 h-3.5 ml-1.5 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={processRef} className="process-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Streamlined integration in 4 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[40px] left-0 w-full h-[2px] bg-slate-800 z-0"></div>

            {[
              { num: "01", title: "Consultation", desc: "We analyze your current billing health" },
              { num: "02", title: "Strategy", desc: "Develop a custom improvement plan" },
              { num: "03", title: "Integration", desc: "Seamless setup with your EMR/EHR" },
              { num: "04", title: "Optimization", desc: "Continuous monitoring & revenue growth" }
            ].map((step, idx) => (
              <div key={idx} className="process-step">
                <div className="step-number-wrapper bg-slate-900 border-slate-700 relative z-10">
                  <span className="step-number">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} id="pricing" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">Select the plan that fits your practice scale</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Starter */}
            <div className="pricing-card-enhanced">
              <h3 className="text-xl font-bold text-muted-foreground mb-2">Starter</h3>
              <div className="price-tag">
                $299 <span className="price-period">/mo</span>
              </div>
              <p className="text-sm text-gray-400 mb-8">For small practices just getting started.</p>
              <div className="space-y-4 mb-8 flex-grow">
                {['Up to 500 claims', 'Basic Reporting', 'Email Support', 'Patient Billing'].map(item => (
                  <div key={item} className="feature-list-check">
                    <span className="check-icon">✓</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-secondary w-full text-center">Get Started</Link>
            </div>

            {/* Professional (Featured) */}
            <div className="pricing-card-enhanced featured">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <h3 className="text-xl font-bold text-primary mb-2">Professional</h3>
              <div className="price-tag">
                $699 <span className="price-period">/mo</span>
              </div>
              <p className="text-sm text-gray-400 mb-8">For growing clinics needing detailed insights.</p>
              <div className="space-y-4 mb-8 flex-grow">
                {['Up to 2,000 claims', 'Advanced Analytics', 'Priority Support', 'Denial Management', 'Dedicated Manager'].map(item => (
                  <div key={item} className="feature-list-check">
                    <span className="check-icon">✓</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-primary w-full text-center shadow-lg shadow-blue-600/20">Start Free Trial</Link>
            </div>

            {/* Enterprise */}
            <div className="pricing-card-enhanced">
              <h3 className="text-xl font-bold text-muted-foreground mb-2">Enterprise</h3>
              <div className="price-tag">
                Custom
              </div>
              <p className="text-sm text-gray-400 mb-8">For hospitals & large networks.</p>
              <div className="space-y-4 mb-8 flex-grow">
                {['Unlimited claims', 'Custom Integrations', '24/7 Phone Support', 'On-site Training', 'White-label Options'].map(item => (
                  <div key={item} className="feature-list-check">
                    <span className="check-icon">✓</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-secondary w-full text-center">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="page-cta">
            <div className="page-cta-pattern"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Optimize Your Revenue?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join hundreds of providers who trust MediBill Pro for their billing needs.
              </p>
              <Link href="/contact" className="btn bg-white text-primary hover:bg-gray-100 border-none px-10 py-4 text-lg shadow-xl">
                Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
