import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const heroImages = [
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1920&q=80", // Festive clinking glasses / premium party
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80", // Grand outdoor evening event / festival under lights
  "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1920&q=80", // Elegant dark aesthetic setting
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80"  // Big energetic corporate or milestone party
];

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Crossfade every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        {heroImages.map((img, index) => (
          <div 
            key={img}
            className={`hero-bg-image ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2 className="hero-subtitle animate-slide-up delay-100">
            PREMIUM EVENT ARCHITECTS & CURATORS OF CELEBRATIONS
          </h2>
          <h1 className="hero-title animate-slide-up delay-200">
            UTSAV
          </h1>
          <div className="animate-slide-up delay-400" style={{ marginTop: '2rem' }}>
            <Link to="/gallery" className="btn-primary-link" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>
              VIEW OUR RECENT EVENTS
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section container animate-fade-in delay-200">
        <div className="intro-content">
          <span className="section-label">Luxury EVENT Experiences</span>
          <h2 className="section-heading">THE PREMIER EVENT PLANNER</h2>
          <p className="intro-text">
            As luxury event planners, we specialise in discovering the world's finest venues and curating bespoke experiences for discerning private clients and prestigious brands. From grand corporate galas to idyllic destination milestone celebrations, your journey knows no bounds. Known for unparalleled luxury and breathtaking designs, the Utsav team brings distinctive elegance to every occasion.
          </p>
          <p className="intro-text">
            As a leading London event company, our philosophy blends stylish design with flawless logistics and a deep respect for cultural traditions. Redefining sophistication and elegance, we create bespoke events to elevate your event and guest experience to new heights.
          </p>
          <Link to="/contact" className="btn-primary-link">
            ENQUIRE
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1533174000243-7815cf196a0b?auto=format&fit=crop&w=1200&q=80" 
              alt="Lead Planner" 
              className="about-image"
            />
          </div>
          <div className="about-content">
            <span className="section-label">YOUR LEAD EVENT PLANNER, CONFIDANTE, PRODUCER OF ULTRA-LUXURY parties</span>
            <h2 className="about-title">Artful event designs uniquely reflecting your story.</h2>
            <p className="intro-text" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              Our innovative design-led approach stems from extensive experience in the fashion and luxury industries. With deep knowledge of interior design, we skillfully blend various styles with modern sophistication, creating authentic designs that uniquely reflect your story. Supported by a prestigious team of industry professionals, we ensure each event is beautifully curated and seamlessly coordinated, delivering unparalleled luxury and elegance.
            </p>
            <Link to="/about" className="btn-primary-link">
              MORE ABOUT US
            </Link>
          </div>
        </div>
      </section>

      {/* Services Block */}
      <section className="services-section container">
        <span className="section-label">OUR BESPOKE PLANNING SERVICES DESIGNED UNIQUELY FOR YOU</span>
        <div className="services-grid">
          <div className="service-card animate-slide-up delay-100">
            <img 
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80" 
              alt="Milestones" 
              className="service-card-img" 
            />
            <div className="service-card-overlay">
              <Link to="/services" style={{width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
                <h3 className="service-card-title">MILESTONES</h3>
              </Link>
            </div>
          </div>
          
          <div className="service-card animate-slide-up delay-300">
            <img 
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80" 
              alt="Events" 
              className="service-card-img" 
            />
            <div className="service-card-overlay">
              <Link to="/services" style={{width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
                <h3 className="service-card-title">EVENTS</h3>
              </Link>
            </div>
          </div>

          <div className="service-card animate-slide-up delay-500">
            <img 
              src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=80" 
              alt="Destinations" 
              className="service-card-img" 
            />
            <div className="service-card-overlay">
              <Link to="/gallery" style={{width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
                <h3 className="service-card-title">DESTINATIONS</h3>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Promo */}
      <section className="intro-section container animate-fade-in delay-200" style={{ paddingTop: '6rem', paddingBottom: '10rem' }}>
        <div className="intro-content">
          <span className="section-label">DESTINATIONS</span>
          <h2 className="section-heading">CELEBRATIONS & EVENTS ACROSS THE GLOBE</h2>
          <p className="intro-text">
            As seekers of beauty and unique experiences, you are looking for something truly grand and exquisite, that goes beyond the ordinary, standing out as never-seen-before. You want experiences that captivate and deeply touch your soul, resonating with you in a meaningful way. You dream of perfectly curated events, where every detail is thoughtfully arranged by your trusted luxury event planner, creating lasting, unforgettable memories for you and your guests.
          </p>
          <Link to="/services" className="btn-primary-link">
            VIEW OUR PLANNING & DESIGN SERVICES
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container testimonials-content">
          <p className="testimonial-text">
            "We couldn't be happier with our decision to work with Melinda. From the very start, she understood our vision and brought it to life beautifully. She made the entire process enjoyable and the end result was beyond our expectations."
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/about" className="btn-primary-link">
              VIEW MORE TESTIMONIALS
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
