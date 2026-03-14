import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-container bg-dark">
      {/* Cinematic Header section */}
      <section className="about-hero animate-fade-in">
        <div className="about-hero-overlay"></div>
        <div className="container relative z-10 text-center">
          <h2 className="subtitle-gold animate-slide-up delay-100">Our Heritage</h2>
          <h1 className="title-maroon animate-slide-up delay-200 text-gradient-gold" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>The Utsav Story</h1>
          <div className="divider-maroon animate-scale-up delay-300"></div>
          <p className="hero-text text-light animate-slide-up delay-400 mx-auto" style={{ maxWidth: '800px', fontSize: '1.25rem' }}>
            Elevating events to royal experiences through immaculate planning and timeless design.
          </p>
        </div>
      </section>

      {/* Storytelling Content Section */}
      <section className="section pattern-bg">
        <div className="container">
          <div className="split-layout">
            
            {/* Image side with luxury frame */}
            <div className="split-image-container animate-slide-up delay-100">
              <div className="image-frame-gold">
                <img 
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Event Decoration" 
                  className="luxury-img"
                />
              </div>
              <div className="floating-badge">
                <span className="badge-number">10+</span>
                <span className="badge-text">Years of Excellence</span>
              </div>
            </div>
            
            {/* Text side */}
            <div className="split-text-container animate-slide-up delay-300">
              <h2 className="section-title text-maroon text-left">Experience in <span className="text-gold">Excellence</span></h2>
              <p className="luxury-body-text">
                With over a decade of experience, <strong className="text-maroon">Utsav</strong> is the premier choice for luxury events. We specialize in bringing traditional Indian aesthetics into the modern era, creating unforgettable celebrations for our esteemed clients.
              </p>
              <p className="luxury-body-text">
                From grand corporate galas and brand launches to intimate milestone birthdays, our team ensures that every detail—from the initial concept to the final execution—is handled with precision, care, and unparalleled creativity.
              </p>
              
              <div className="mission-box">
                <span className="quote-icon">❝</span>
                <h3 className="mission-title text-gold">Our Vision</h3>
                <p className="mission-text">
                  To craft flawless, breathtaking events that reflect our clients' unique stories and traditions, leaving a legacy of beautiful memories.
                </p>
              </div>

              <div className="stats-grid">
                <div className="stat-item">
                  <h4 className="stat-number text-maroon">500+</h4>
                  <p className="stat-label text-gold">Events Executed</p>
                </div>
                <div className="stat-item">
                  <h4 className="stat-number text-maroon">50+</h4>
                  <p className="stat-label text-gold">Premium Venues</p>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/contact" className="btn-luxury-gold">
                  Consult With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Why Choose Us */}
      <section className="section bg-maroon parallax-section">
        <div className="parallax-overlay"></div>
        <div className="container text-center relative z-10">
          <h2 className="section-title text-gold animate-slide-up">The Utsav Signature</h2>
          <div className="hero-divider mx-auto animate-scale-up delay-100"></div>
          
          <div className="features-grid mt-16 text-center">
            <div className="feature-card animate-slide-up delay-200">
              <div className="feature-icon-wrapper">
                <span className="material-icon text-gold" style={{ fontSize: '2.5rem' }}>👑</span>
              </div>
              <h3 className="feature-title text-gold">Cultural Expertise</h3>
              <p className="feature-text text-cream w-80 mx-auto">Deep understanding of Indian traditions and rituals seamlessly integrated into your events.</p>
            </div>
            
            <div className="feature-card animate-slide-up delay-300">
              <div className="feature-icon-wrapper">
                <span className="material-icon text-maroon bg-gold" style={{ fontSize: '2.5rem', borderRadius: '50%', padding: '15px' }}>💎</span>
              </div>
              <h3 className="feature-title text-gold">Premium Vendor Network</h3>
              <p className="feature-text text-cream w-80 mx-auto">Exclusive partnerships with top decorators, catering services, and heritage venues.</p>
            </div>
            
            <div className="feature-card animate-slide-up delay-400">
              <div className="feature-icon-wrapper">
                <span className="material-icon text-gold" style={{ fontSize: '2.5rem' }}>✨</span>
              </div>
              <h3 className="feature-title text-gold">End-to-End Management</h3>
              <p className="feature-text text-cream w-80 mx-auto">We handle everything from logistics to execution, providing a stress-free luxury experience.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
