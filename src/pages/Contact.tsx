import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    location: '',
    services: [] as string[],
    requirements: ''
  });

  const [activeInput, setActiveInput] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const availableServices = [
    'Pandit Services', 'Event Decorations', 'Technical Setup', 
    'Photography/Videography', 'Live Artists', 'Full Event Management'
  ];

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleFocus = (field: string) => setActiveInput(field);
  const handleBlur = () => setActiveInput(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({
        name: '', phone: '', email: '', date: '', location: '', services: [], requirements: ''
      });
      
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="contact-container bg-dark">
      {/* Cinematic Header section */}
      <section className="contact-hero animate-fade-in">
        <div className="contact-hero-overlay"></div>
        <div className="container relative z-10 text-center">
          <h2 className="subtitle-gold animate-slide-up delay-100">Let's Connect</h2>
          <h1 className="title-maroon animate-slide-up delay-200 text-gradient-gold" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>Begin Your Journey</h1>
          <div className="divider-maroon animate-scale-up delay-300"></div>
          <p className="hero-text text-light animate-slide-up delay-400 mx-auto" style={{ maxWidth: '800px', fontSize: '1.25rem' }}>
            We invite you to share your vision with us. Let's start planning the celebration of a lifetime.
          </p>
        </div>
      </section>

      <section className="section pattern-bg pb-16">
        <div className="container">
          <div className="contact-layout animate-slide-up delay-200">
            
            {/* Contact Information Panel */}
            <div className="contact-info-panel">
              <h2 className="info-title">The Royal Touch</h2>
              <p className="info-subtitle">Reach out to our expert event planners for a bespoke consultation.</p>
              
              <div className="info-details-list">
                <div className="info-item hover-lift">
                  <div className="info-icon bg-gold">
                    <MapPin size={22} color="var(--color-maroon-dark)" />
                  </div>
                  <div>
                    <h4>Our Head Office</h4>
                    <p>123 Royal Palace Road,<br/>Mumbai, India 400001</p>
                  </div>
                </div>

                <div className="info-item hover-lift">
                  <div className="info-icon bg-gold">
                    <Phone size={22} color="var(--color-maroon-dark)" />
                  </div>
                  <div>
                    <h4>Direct Line</h4>
                    <p>+91 98765 43210<br/><span style={{fontSize: '0.85rem', opacity: 0.8}}>Available 24/7 for VIP clients</span></p>
                  </div>
                </div>

                <div className="info-item hover-lift">
                  <div className="info-icon bg-gold">
                    <Mail size={22} color="var(--color-maroon-dark)" />
                  </div>
                  <div>
                    <h4>Electronic Mail</h4>
                    <p>concierge@royalevents.in<br/>partners@royalevents.in</p>
                  </div>
                </div>

                <div className="info-item hover-lift">
                  <div className="info-icon bg-gold">
                    <Clock size={22} color="var(--color-maroon-dark)" />
                  </div>
                  <div>
                    <h4>Consultation Hours</h4>
                    <p>Mon - Sat: 10:00 AM - 7:00 PM<br/>Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>

              {/* Decorative Map Area */}
              <div className="map-luxury-container mt-8">
                <div className="map-overlay">
                  <span className="text-gold">View on Interactive Map</span>
                </div>
              </div>
            </div>

            {/* Booking Form Panel */}
            <div className="contact-form-panel">
              <h2 className="form-title text-maroon">Request a Consultation</h2>
              
              {showSuccess && (
                <div className="success-message animate-fade-in">
                  <SparklesIcon />
                  <p>Inquiry Submitted Successfully. Our concierge will contact you shortly.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="luxury-form mt-8">
                <div className="form-row">
                  <div className={`input-group ${activeInput === 'name' || formData.name ? 'active' : ''}`}>
                    <label>Full Name *</label>
                    <input 
                      required 
                      type="text" 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      onFocus={() => handleFocus('name')}
                      onBlur={handleBlur}
                    />
                    <div className="input-line"></div>
                  </div>
                  
                  <div className={`input-group ${activeInput === 'phone' || formData.phone ? 'active' : ''}`}>
                    <label>Phone Number *</label>
                    <input 
                      required 
                      type="tel" 
                      value={formData.phone} 
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      onFocus={() => handleFocus('phone')}
                      onBlur={handleBlur}
                    />
                    <div className="input-line"></div>
                  </div>
                </div>

                <div className="form-row">
                  <div className={`input-group ${activeInput === 'email' || formData.email ? 'active' : ''}`}>
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      onFocus={() => handleFocus('email')}
                      onBlur={handleBlur}
                    />
                    <div className="input-line"></div>
                  </div>
                  
                  <div className={`input-group ${activeInput === 'date' || formData.date ? 'active' : ''}`}>
                    <label>Proposed Event Date *</label>
                    <input 
                      required 
                      type="date" 
                      value={formData.date} 
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      onFocus={() => handleFocus('date')}
                      onBlur={handleBlur}
                      className={!formData.date ? 'date-empty' : ''}
                    />
                    <div className="input-line"></div>
                  </div>
                </div>

                <div className={`input-group ${activeInput === 'location' || formData.location ? 'active' : ''}`}>
                  <label>Event Location / Preferred Venue</label>
                  <input 
                    type="text" 
                    value={formData.location} 
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    onFocus={() => handleFocus('location')}
                    onBlur={handleBlur}
                  />
                  <div className="input-line"></div>
                </div>

                <div className="service-selection">
                  <label className="selection-label">Services of Interest</label>
                  <div className="service-pills">
                    {availableServices.map(service => (
                      <button
                        type="button"
                        key={service}
                        onClick={() => handleServiceToggle(service)}
                        className={`service-pill ${formData.services.includes(service) ? 'selected' : ''}`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`input-group textarea-group ${activeInput === 'requirements' || formData.requirements ? 'active' : ''}`}>
                  <label>Vision & Requirements</label>
                  <textarea 
                    rows={4} 
                    value={formData.requirements} 
                    onChange={e => setFormData({...formData, requirements: e.target.value})}
                    onFocus={() => handleFocus('requirements')}
                    onBlur={handleBlur}
                  ></textarea>
                  <div className="input-line"></div>
                </div>

                <button 
                  type="submit" 
                  className={`btn-submit-luxury ${isSubmitting ? 'loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? <span className="loader"></span> : 'Submit Inquiry'}
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

const SparklesIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold" style={{marginBottom: '0.5rem'}}>
    <path d="M12 3v3"></path>
    <path d="M18.36 5.64l-2.12 2.12"></path>
    <path d="M21 12h-3"></path>
    <path d="M18.36 18.36l-2.12-2.12"></path>
    <path d="M12 21v-3"></path>
    <path d="M5.64 18.36l2.12-2.12"></path>
    <path d="M3 12h3"></path>
    <path d="M5.64 5.64l2.12 2.12"></path>
  </svg>
);

export default Contact;
