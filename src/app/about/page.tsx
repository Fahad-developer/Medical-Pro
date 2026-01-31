'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import AnimatedCounter from '../components/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Story animation
    const story = storyRef.current;
    if (story) {
      gsap.fromTo(
        story.querySelectorAll('.story-content'),
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: story,
            start: "top 80%",
          },
        }
      );
    }

    // Team animation
    const team = teamRef.current;
    if (team) {
      gsap.fromTo(
        team.querySelectorAll('.team-member'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: team,
            start: "top 80%",
          },
        }
      );
    }

    // Values animation
    const values = valuesRef.current;
    if (values) {
      gsap.fromTo(
        values.querySelectorAll('.value-card'),
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: values,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const teamMembers = [
    {
      name: "Dr. Sarah Mitchell",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Former healthcare administrator with 15+ years of experience in medical billing and revenue cycle management.",
      expertise: ["Healthcare Strategy", "Revenue Cycle", "Team Leadership"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Technology expert specializing in AI and machine learning applications in healthcare billing systems.",
      expertise: ["AI/ML", "System Architecture", "Innovation"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Certified Professional Coder with expertise in multi-specialty billing and compliance management.",
      expertise: ["Medical Coding", "Compliance", "Process Optimization"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "James Thompson",
      role: "VP of Sales",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      bio: "Healthcare industry veteran with deep understanding of practice management and revenue optimization.",
      expertise: ["Business Development", "Client Relations", "Healthcare Tech"],
      linkedin: "#",
      twitter: "#"
    }
  ];

  const values = [
    {
      title: "Excellence",
      description: "We strive for perfection in every aspect of our service, ensuring maximum reimbursement for our clients.",
      icon: "🏆"
    },
    {
      title: "Integrity",
      description: "We operate with complete transparency and honesty, building trust through ethical business practices.",
      icon: "🤝"
    },
    {
      title: "Innovation",
      description: "We continuously evolve our technology and processes to stay ahead of industry changes and challenges.",
      icon: "💡"
    },
    {
      title: "Client Success",
      description: "Your success is our success. We're committed to helping healthcare practices thrive financially.",
      icon: "📈"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/5 to-orange-500/5 rounded-full blur-2xl"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-6 backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium text-blue-300">Trusted by 500+ Healthcare Providers</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Transforming Healthcare
                </span>
                <br />
                <span className="text-white">Billing Since 2015</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                MediBill Pro was founded with a simple mission: to help healthcare providers
                focus on patient care while we handle the complexities of medical billing and revenue cycle management.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { value: "500+", label: "Healthcare Providers", gradient: "from-blue-400 to-cyan-400" },
                  { value: "$2B+", label: "Revenue Processed", gradient: "from-purple-400 to-pink-400" },
                  { value: "99.8%", label: "Client Satisfaction", gradient: "from-emerald-400 to-teal-400" },
                  { value: "50+", label: "Team Members", gradient: "from-orange-400 to-red-400" }
                ].map((stat, index) => (
                  <div key={index} className="group">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <Link href="/contact" className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
                <span className="relative z-10">Meet Our Team</span>
                <svg className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1576091160590-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Modern medical office"
                  className="rounded-3xl shadow-2xl border border-gray-700/50"
                />
                
                {/* Enhanced floating stats cards */}
                <div className="absolute top-8 -right-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-4 shadow-xl border border-blue-500/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <div className="text-white">
                    <div className="text-2xl font-bold">8+</div>
                    <div className="text-xs opacity-90">Years Experience</div>
                  </div>
                </div>
                
                <div className="absolute bottom-8 -left-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-4 shadow-xl border border-emerald-500/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <div className="text-white">
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-xs opacity-90">Support Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section ref={storyRef} className="py-24 relative overflow-hidden">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-2xl animate-pulse animation-delay-500"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="story-content">
            {/* Enhanced Header */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full mb-8 backdrop-blur-sm">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-3 animate-pulse"></div>
                <span className="text-sm font-semibold text-purple-300">Our Journey</span>
              </div>
              
              <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Our Story
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                From a personal challenge to a revolutionary healthcare billing solution that's transforming practices nationwide
              </p>
            </div>
            
            {/* Interactive Timeline */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 opacity-30"></div>
              
              <div className="space-y-16">
                {/* 2015 - The Beginning */}
                <div className="relative flex items-center gap-8">
                  <div className="flex-1 text-right">
                    <div className="glass p-8 rounded-3xl border border-gray-700/30 hover:border-purple-500/50 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/20 group">
                      <div className="absolute top-4 right-4 w-3 h-3 bg-purple-500 rounded-full animate-pulse opacity-60"></div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-500">
                        2015: The Beginning
                      </h3>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        Dr. Sarah Mitchell, a healthcare administrator, witnessed the overwhelming burden of medical billing on providers. She envisioned a solution that would let doctors focus on patient care instead of paperwork.
                      </p>
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-purple-400 text-sm font-medium">Founded</span>
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative z-20">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl border-4 border-gray-900">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <img
                      src="https://images.unsplash.com/photo-1576091160590-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                      alt="Medical office startup"
                      className="rounded-2xl shadow-xl border border-gray-700/50 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* 2018-2020 - Growth Phase */}
                <div className="relative flex items-center gap-8">
                  <div className="flex-1">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                      alt="Growing team"
                      className="rounded-2xl shadow-xl border border-gray-700/50 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="relative z-20">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl border-4 border-gray-900">
                      <span className="text-white font-bold text-lg">2</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="glass p-8 rounded-3xl border border-gray-700/30 hover:border-blue-500/50 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/20 group">
                      <div className="absolute top-4 left-4 w-3 h-3 bg-blue-500 rounded-full animate-pulse opacity-60"></div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-500">
                        2018-2020: Rapid Growth
                      </h3>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        From a small team of 5 to 25+ billing experts. We developed proprietary AI-powered coding systems and expanded our services to multiple specialties, serving 100+ healthcare practices.
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <span className="text-blue-400 text-sm font-medium">100+ Practices</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2021-2023 - Innovation Era */}
                <div className="relative flex items-center gap-8">
                  <div className="flex-1 text-right">
                    <div className="glass p-8 rounded-3xl border border-gray-700/30 hover:border-emerald-500/50 transition-all duration-700 hover:shadow-2xl hover:shadow-emerald-500/20 group">
                      <div className="absolute top-4 right-4 w-3 h-3 bg-emerald-500 rounded-full animate-pulse opacity-60"></div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-teal-400 transition-all duration-500">
                        2021-2023: Innovation Era
                      </h3>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        Launched our flagship AI platform, achieved 99.8% claim accuracy rate, and expanded to enterprise-level solutions. Became SOC 2 Type II certified and HIPAA compliant at the highest level.
                      </p>
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-emerald-400 text-sm font-medium">AI Platform Launch</span>
                        <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative z-20">
                    <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-xl border-4 border-gray-900">
                      <span className="text-white font-bold text-lg">3</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <img
                      src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                      alt="AI technology"
                      className="rounded-2xl shadow-xl border border-gray-700/50 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* 2024-Present - Future Forward */}
                <div className="relative flex items-center gap-8">
                  <div className="flex-1">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                      alt="Future of healthcare"
                      className="rounded-2xl shadow-xl border border-gray-700/50 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="relative z-20">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-xl border-4 border-gray-900 animate-pulse">
                      <span className="text-white font-bold text-lg">4</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="glass p-8 rounded-3xl border border-gray-700/30 hover:border-orange-500/50 transition-all duration-700 hover:shadow-2xl hover:shadow-orange-500/20 group">
                      <div className="absolute top-4 left-4 w-3 h-3 bg-orange-500 rounded-full animate-pulse opacity-60"></div>
                      <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-red-400 transition-all duration-500">
                        2024-Present: Future Forward
                      </h3>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        Today, MediBill Pro serves 500+ healthcare providers nationwide, processing over $2B in revenue annually. We're pioneering the next generation of healthcare billing with predictive analytics and automated workflows.
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <span className="text-orange-400 text-sm font-medium">$2B+ Revenue Processed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Stats */}
            <div className="mt-20 text-center">
              <div className="glass rounded-3xl p-12 border border-gray-700/30">
                <h3 className="text-3xl font-bold mb-8 text-white">Today's Impact</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {[
                    { value: "500+", label: "Healthcare Providers", gradient: "from-purple-400 to-pink-400", icon: "🏥" },
                    { value: "$2B+", label: "Revenue Processed", gradient: "from-blue-400 to-cyan-400", icon: "💰" },
                    { value: "50+", label: "Team Members", gradient: "from-emerald-400 to-teal-400", icon: "👥" },
                    { value: "99.8%", label: "Accuracy Rate", gradient: "from-orange-400 to-red-400", icon: "🎯" }
                  ].map((stat, index) => (
                    <div key={index} className="group">
                      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                      <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                        <AnimatedCounter end={stat.value} />
                      </div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section ref={valuesRef} className="py-20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Our Core Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="value-card group relative">
                <div className="relative glass p-8 rounded-3xl text-center card-hover border border-gray-700/30 hover:border-primary/50 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/20 h-full overflow-hidden">
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  
                  {/* Floating particles effect */}
                  <div className="absolute inset-0">
                    <div className="absolute top-4 left-4 w-1 h-1 bg-primary/50 rounded-full animate-ping group-hover:animate-pulse"></div>
                    <div className="absolute bottom-6 right-6 w-1 h-1 bg-secondary/50 rounded-full animate-ping group-hover:animate-pulse animation-delay-200"></div>
                    <div className="absolute top-12 right-8 w-0.5 h-0.5 bg-accent/50 rounded-full animate-ping group-hover:animate-pulse animation-delay-400"></div>
                  </div>
                  
                  <div className="relative z-10">
                    {/* Enhanced animated icon */}
                    <div className="relative inline-block mb-8">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-700 scale-110 group-hover:scale-125"></div>
                      <div className="relative text-6xl mb-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 inline-block filter drop-shadow-lg">
                        {value.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all duration-500">
                      {value.title}
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-500 text-sm">
                      {value.description}
                    </p>
                  </div>
                  
                  {/* Enhanced decorative elements */}
                  <div className="absolute top-6 right-6 flex gap-1">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    <div className="w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animation-delay-200"></div>
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Meet Our Leadership Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The experts behind your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member group relative">
                <div className="relative glass p-8 rounded-3xl text-center card-hover border border-gray-700/30 hover:border-primary/50 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden">
                  {/* Background pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  
                  {/* Team member image with enhanced decorative ring */}
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"></div>
                    <div className="absolute inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-700"></div>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="relative w-32 h-32 rounded-full mx-auto object-cover border-4 border-gray-800/50 group-hover:border-primary/30 transition-all duration-700 group-hover:scale-105 shadow-2xl"
                    />
                    <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center border-3 border-gray-900 shadow-lg group-hover:scale-110 transition-transform duration-500">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {/* Floating badge */}
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center border-2 border-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-100 scale-75">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-4 text-sm group-hover:text-cyan-400 transition-colors duration-500">{member.role}</p>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-500">{member.bio}</p>
                  
                  {/* Enhanced expertise tags */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {member.expertise.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-gradient-to-r from-gray-700/30 to-gray-600/30 text-gray-300 text-xs rounded-full border border-gray-600/30 group-hover:border-primary/40 group-hover:bg-gradient-to-r group-hover:from-primary/10 group-hover:to-secondary/10 group-hover:text-white transition-all duration-500 hover:scale-105">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* Enhanced social links */}
                  <div className="flex justify-center gap-3">
                    <a href={member.linkedin} className="w-11 h-11 bg-gradient-to-r from-gray-700/30 to-gray-600/30 rounded-full flex items-center justify-center text-gray-400 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25 border border-gray-600/30">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                    </a>
                    <a href={member.twitter} className="w-11 h-11 bg-gradient-to-r from-gray-700/30 to-gray-600/30 rounded-full flex items-center justify-center text-gray-400 hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 hover:text-white transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-sky-400/25 border border-gray-600/30">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                    </a>
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-2xl animate-pulse animation-delay-500"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="relative glass rounded-3xl p-16 text-center overflow-hidden border border-gray-700/30">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-emerald-500/5">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '60px 60px'
              }}></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-8 left-8 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute top-16 right-12 w-3 h-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full animate-bounce animation-delay-300 opacity-60"></div>
            <div className="absolute bottom-12 left-16 w-2 h-2 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full animate-bounce animation-delay-700 opacity-60"></div>
            
            <div className="relative z-20">
              {/* Badge */}
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full mb-8 backdrop-blur-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                <span className="text-sm font-semibold text-blue-300">500+ Healthcare Providers Trust Us</span>
              </div>
              
              <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                  Ready to Transform Your Practice?
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Join hundreds of healthcare providers who have already revolutionized their billing processes with MediBill Pro. 
                Start your journey to better revenue cycles and focus on what matters most – your patients.
              </p>
              
              {/* Enhanced Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
                <Link href="/contact" className="group relative inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg rounded-2xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:scale-105 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="relative z-10 flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Start Your Journey
                  </span>
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </Link>
                
                <Link href="/services" className="group relative inline-flex items-center px-10 py-5 bg-transparent border-2 border-purple-500 text-purple-400 font-bold text-lg rounded-2xl hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 hover:text-white hover:border-transparent hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 hover:scale-105">
                  <span className="relative z-10 flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Explore Services
                  </span>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center group">
                  <div className="text-3xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
                    <AnimatedCounter end={500} suffix="+" />
                  </div>
                  <p className="text-gray-400 text-sm">Happy Clients</p>
                </div>
                <div className="text-center group">
                  <div className="text-3xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-500">
                    <AnimatedCounter end={99} suffix=".%" />
                  </div>
                  <p className="text-gray-400 text-sm">Success Rate</p>
                </div>
                <div className="text-center group">
                  <div className="text-3xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-500">
                    <AnimatedCounter end={24} suffix="/7" />
                  </div>
                  <p className="text-gray-400 text-sm">Support Available</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-br-3xl"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-bl-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-tr-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-tl-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
