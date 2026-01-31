import AnimatedCounter from './components/AnimatedCounter';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text-primary">

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1576091160590-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt=""
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">Transform Healthcare</span>
            <br />
            with Intelligent Billing
          </h1>
          <p className="hero-subtitle">
            Revolutionize your practice with AI-powered medical billing solutions that increase accuracy,
            reduce administrative burden, and accelerate payments by up to 30%.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Start Free Trial</button>
            <button className="btn btn-outline">Watch Demo</button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedCounter end={99.8} duration={2} suffix="%" />
              </div>
              <div className="stat-label">Claim Accuracy Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedCounter end={30} duration={2} suffix="%" />
              </div>
              <div className="stat-label">Revenue Increase</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedCounter end={24} duration={2} suffix="h" />
              </div>
              <div className="stat-label">Average Processing Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedCounter end={500} duration={2} suffix="+" />
              </div>
              <div className="stat-label">Healthcare Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="services-container">
          <div className="services-header">
            <h2 className="services-title">Comprehensive Billing Solutions</h2>
            <p className="services-subtitle">
              End-to-end revenue cycle management designed for modern healthcare practices
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="service-title">Medical Coding</h3>
              <p className="service-description">
                Certified coders ensure accurate CPT, ICD-10, and HCPCS coding for maximum reimbursement.
              </p>
              <ul className="service-features">
                <li className="service-feature">CPT & ICD-10 Coding</li>
                <li className="service-feature">HCPCS Level II</li>
                <li className="service-feature">Compliance Audits</li>
                <li className="service-feature">Modifier Application</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="service-title">Charge Entry</h3>
              <p className="service-description">
                Precise charge capture and entry with real-time validation to prevent errors.
              </p>
              <ul className="service-features">
                <li className="service-feature">Automated Charge Capture</li>
                <li className="service-feature">Real-time Validation</li>
                <li className="service-feature">Fee Schedule Management</li>
                <li className="service-feature">Batch Processing</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="service-title">Claims Processing</h3>
              <p className="service-description">
                End-to-end claims management with electronic submission and real-time tracking.
              </p>
              <ul className="service-features">
                <li className="service-feature">Electronic Claims Submission</li>
                <li className="service-feature">Real-time Tracking</li>
                <li className="service-feature">Denial Management</li>
                <li className="service-feature">Appeals Processing</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="service-title">Payment Posting</h3>
              <p className="service-description">
                Automated payment posting with accurate reconciliation and ERA processing.
              </p>
              <ul className="service-features">
                <li className="service-feature">ERA Processing</li>
                <li className="service-feature">Automatic Posting</li>
                <li className="service-feature">Payment Reconciliation</li>
                <li className="service-feature">Balance Updates</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="service-title">Patient Billing</h3>
              <p className="service-description">
                Comprehensive patient billing with multiple payment options and support.
              </p>
              <ul className="service-features">
                <li className="service-feature">Statement Generation</li>
                <li className="service-feature">Online Payment Portal</li>
                <li className="service-feature">Payment Plans</li>
                <li className="service-feature">Collections Management</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="service-title">Analytics & Reporting</h3>
              <p className="service-description">
                Advanced analytics and customizable reports for data-driven decisions.
              </p>
              <ul className="service-features">
                <li className="service-feature">Revenue Analytics</li>
                <li className="service-feature">Custom Reports</li>
                <li className="service-feature">KPI Dashboards</li>
                <li className="service-feature">Trend Analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 className="testimonials-title">Trusted by Healthcare Leaders</h2>
            <p className="testimonials-subtitle">
              See what our clients say about their experience with MediBill Pro
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-content">
                MediBill Pro transformed our practice. We've seen a 35% increase in revenue and reduced our administrative workload by 60%. The AI-powered coding is incredibly accurate and the support team is exceptional.
              </p>
              <div className="testimonial-author">
                <img
                  src="https://images.unsplash.com/photo-1559839734-49b21256e4b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                  alt="Dr. Sarah Johnson"
                  className="testimonial-avatar"
                />
                <div className="testimonial-info">
                  <h4>Dr. Sarah Johnson</h4>
                  <p>Cardiologist, Heart Care Center</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="star">★</span>
                ))}
              </div>
            </div>

            <div className="testimonial-card">
              <p className="testimonial-content">
                The real-time analytics and reporting features have given us insights we never had before. We can now make data-driven decisions that improve our bottom line and patient satisfaction.
              </p>
              <div className="testimonial-author">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                  alt="Michael Chen"
                  className="testimonial-avatar"
                />
                <div className="testimonial-info">
                  <h4>Michael Chen</h4>
                  <p>Practice Manager, Family Health Clinic</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="star">★</span>
                ))}
              </div>
            </div>

            <div className="testimonial-card">
              <p className="testimonial-content">
                Implementation was seamless and the support team is exceptional. We've reduced claim denials by 85% and improved our cash flow significantly. This is the best investment we've made for our practice.
              </p>
              <div className="testimonial-author">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                  alt="Emily Rodriguez"
                  className="testimonial-avatar"
                />
                <div className="testimonial-info">
                  <h4>Emily Rodriguez</h4>
                  <p>CEO, Regional Hospital Network</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="star">★</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Transform Your Practice?</h2>
          <p className="cta-subtitle">
            Join 500+ healthcare providers who have already revolutionized their billing processes with MediBill Pro. Start your free trial today and see the difference.
          </p>
          <div className="cta-buttons">
            <button className="btn btn-outline">Start Free Trial</button>
            <button className="btn btn-secondary">Schedule Demo</button>
          </div>
        </div>
      </section>

    </div>
  );
}
