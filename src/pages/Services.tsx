import { Camera, Music, Wrench, Sparkles, BookOpen, Mic2 } from 'lucide-react';
import './Services.css';

const Services = () => {
  const primaryServices = [
    {
      title: 'Pandit Services',
      description: 'Expert, verified Pandits for all rituals, pujas, and traditional ceremonies. Ensuring authenticity and divine grace.',
      icon: <BookOpen size={32} color="var(--color-gold)" />,
    },
    {
      title: 'Event Decorations',
      description: 'Customized luxury decor blending traditional motifs with modern elegance for breathtaking visual experiences.',
      icon: <Sparkles size={32} color="var(--color-gold)" />,
    },
    {
      title: 'Technical Setup',
      description: 'State-of-the-art sound, lighting, LED screens, and grand stage constructions setting the perfect mood.',
      icon: <Wrench size={32} color="var(--color-gold)" />,
    },
    {
      title: 'Photography & Videography',
      description: 'Capturing lifelong memories with premium cinematic shoots, candid storytelling, and drone coverage.',
      icon: <Camera size={32} color="var(--color-gold)" />,
    },
    {
      title: 'Live Artists & Singers',
      description: 'Soulful live music, traditional bands, and classical performances elevating your celebration.',
      icon: <Mic2 size={32} color="var(--color-gold)" />,
    },
    {
      title: 'DJ & Entertainment',
      description: 'High-energy DJ setups, engaging performers, and stunning choreography for a memorable night.',
      icon: <Music size={32} color="var(--color-gold)" />,
    },
  ];

  const eventTypes = [
    { label: 'Weddings & Receptions', short: 'Weddings', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3' },
    { label: 'Mehndi & Haldi', short: 'Pre-Wedding', img: 'https://images.unsplash.com/photo-1469371670807-013ccf39f2a4?ixlib=rb-4.0.3' },
    { label: 'Corporate Galas', short: 'Corporate', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3' },
    { label: 'Milestone Birthdays', short: 'Birthdays', img: 'https://images.unsplash.com/photo-1530103862676-de8892ebe68d?ixlib=rb-4.0.3' },
  ];

  return (
    <div className="services-container bg-dark">
      {/* Cinematic Header Section */}
      <section className="services-hero animate-fade-in">
        <div className="services-hero-overlay"></div>
        <div className="container relative z-10 text-center">
          <h2 className="subtitle-gold animate-slide-up delay-100">Our Expertise</h2>
          <h1 className="title-maroon animate-slide-up delay-200 text-gradient-gold" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>Premium Services</h1>
          <div className="divider-maroon animate-scale-up delay-300"></div>
          <p className="hero-text text-light animate-slide-up delay-400 mx-auto" style={{ maxWidth: '800px', fontSize: '1.25rem' }}>
            Comprehensive, bespoke solutions tailored for a flawless and royal experience.
          </p>
        </div>
      </section>

      {/* Primary Services Grid */}
      <section className="section pattern-bg pb-0">
        <div className="container text-center">
          <h2 className="section-title text-maroon animate-slide-up">What We Offer</h2>
          <p className="section-subtitle animate-slide-up delay-100 text-light">Every detail perfected to exceed your expectations</p>
          
          <div className="services-glass-grid mt-16">
            {primaryServices.map((service, index) => (
              <div 
                key={index} 
                className={`glass-card animate-slide-up delay-${(index % 3 + 1) * 100}`}
              >
                <div className="glass-icon-wrapper">
                  {service.icon}
                </div>
                <h3 className="glass-title text-maroon">{service.title}</h3>
                <p className="glass-text text-light">{service.description}</p>
                <div className="glass-card-hover-border"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types Section with Parallax Cards */}
      <section className="section bg-maroon parallax-section mt-16">
        <div className="parallax-overlay"></div>
        <div className="container text-center relative z-10">
          <h2 className="section-title text-gold animate-slide-up">Events We Master</h2>
          <div className="hero-divider mx-auto animate-scale-up delay-100"></div>
          
          <div className="event-types-grid mt-16">
            {eventTypes.map((event, index) => (
              <div 
                key={index}
                className={`event-type-card animate-slide-up delay-${(index % 4 + 1) * 100}`}
                style={{ backgroundImage: `url("${event.img}&auto=format&fit=crop&w=800&q=80")` }}
              >
                <div className="event-card-overlay"></div>
                <div className="event-card-content">
                  <span className="event-short text-gold">{event.short}</span>
                  <h3 className="event-label text-cream">{event.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
