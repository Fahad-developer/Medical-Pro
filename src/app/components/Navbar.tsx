'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = ['home', 'services', 'about', 'testimonials', 'contact'];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'About', href: '/about' },
        { name: 'Blog', href: '/blog' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <>
            {/* Animated Background Gradient */}
            <div className="navbar-gradient-bg" />

            <nav className={`navbar-enhanced ${isScrolled ? 'scrolled' : ''}`}>
                <div className="navbar-container-enhanced">
                    {/* Logo Section with Advanced Animation */}
                    <div className="navbar-logo-wrapper">
                        <div className="logo-glow-effect" />
                        <div className="logo-particles">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="particle" style={{ animationDelay: `${i * 0.2}s` }} />
                            ))}
                        </div>
                        <Link href="#home" className="navbar-logo-enhanced">
                            <div className="logo-icon-wrapper">
                                <div className="logo-icon-bg" />
                                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                </svg>
                                <div className="logo-pulse" />
                            </div>
                            <div className="logo-text">
                                <span className="logo-text-main">MediBill</span>
                                <span className="logo-text-accent">Pro</span>
                                <div className="logo-underline" />
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation with Floating Pills */}
                    <div className="nav-items-container">
                        <div className="nav-items-background" />
                        <div className="nav-items-wrapper">
                            {navItems.map((item, index) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`nav-item-enhanced ${activeSection === item.href.substring(1) ? 'active' : ''}`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                    onClick={() => setActiveSection(item.href.substring(1))}
                                >
                                    <span className="nav-item-text">{item.name}</span>
                                    <div className="nav-item-glow" />
                                    <div className="nav-item-indicator" />
                                </Link>
                            ))}
                            <div className="nav-items-slider" />
                        </div>
                    </div>

                    {/* CTA Button with Advanced Effects */}
                    <div className="navbar-actions">
                        <button className="btn-get-started">
                            <div className="btn-bg-layers">
                                <div className="btn-bg-layer layer-1" />
                                <div className="btn-bg-layer layer-2" />
                                <div className="btn-bg-layer layer-3" />
                            </div>
                            <div className="btn-content">
                                <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                <span className="btn-text">Get Started</span>
                            </div>
                            <div className="btn-shine" />
                            <div className="btn-particles">
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className="btn-particle" style={{ '--angle': `${i * 45}deg` } as React.CSSProperties} />
                                ))}
                            </div>
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <div className="hamburger-box">
                                <div className="hamburger-inner" />
                            </div>
                            <div className="menu-toggle-glow" />
                        </button>
                    </div>
                </div>

                {/* Enhanced Mobile Menu */}
                <div className={`mobile-menu-enhanced ${isMobileMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="mobile-menu-content">
                        <div className="mobile-menu-header">
                            <h3>Navigation</h3>
                            <div className="mobile-menu-decoration" />
                        </div>
                        <div className="mobile-menu-items">
                            {navItems.map((item, index) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`mobile-menu-item ${activeSection === item.href.substring(1) ? 'active' : ''}`}
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setActiveSection(item.href.substring(1));
                                    }}
                                >
                                    <span className="mobile-item-text">{item.name}</span>
                                    <svg className="mobile-item-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                    <div className="mobile-item-bg" />
                                </Link>
                            ))}
                        </div>
                        <div className="mobile-menu-footer">
                            <button className="mobile-cta-btn">
                                <span>Start Free Trial</span>
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}
