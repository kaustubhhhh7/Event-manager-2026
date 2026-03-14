import { useState } from 'react';
import './Gallery.css';

const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3', category: 'Wedding', alt: 'Wedding Couple', span: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3', category: 'Wedding', alt: 'Wedding Setup', span: 'square' },
  { id: 3, src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3', category: 'Corporate', alt: 'Corporate Event', span: 'wide' },
  { id: 4, src: 'https://images.unsplash.com/photo-1530103862676-de8892ebe68d?ixlib=rb-4.0.3', category: 'Birthday', alt: 'Birthday Party', span: 'square' },
  { id: 5, src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3', category: 'Wedding', alt: 'Wedding Decor', span: 'tall' },
  { id: 6, src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3', category: 'Corporate', alt: 'Corporate Seminar', span: 'square' },
  { id: 7, src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-4.0.3', category: 'Birthday', alt: 'Birthday Celebration', span: 'wide' },
  { id: 8, src: 'https://images.unsplash.com/photo-1469371670807-013ccf39f2a4?ixlib=rb-4.0.3', category: 'Mehndi', alt: 'Mehndi Ceremony', span: 'tall' },
  { id: 9, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3', category: 'Wedding', alt: 'Wedding Rings', span: 'square' },
];

const categories = ['All', 'Wedding', 'Corporate', 'Birthday', 'Mehndi'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<typeof images[0] | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="gallery-container bg-dark">
      {/* Cinematic Header section */}
      <section className="gallery-hero animate-fade-in">
        <div className="gallery-hero-overlay"></div>
        <div className="container relative z-10 text-center">
          <h2 className="subtitle-gold animate-slide-up delay-100">Our Portfolio</h2>
          <h1 className="title-maroon animate-slide-up delay-200 text-gradient-gold" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>The Royal Gallery</h1>
          <div className="divider-maroon animate-scale-up delay-300"></div>
          <p className="hero-text text-light animate-slide-up delay-400 mx-auto" style={{ maxWidth: '800px', fontSize: '1.25rem' }}>
            A curated glimpse into the magical, luxurious moments we've crafted for our discerning clients.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section bg-pattern pb-16">
        <div className="container" style={{ maxWidth: '1400px' }}>
          
          {/* Animated Filter Tabs */}
          <div className="gallery-filters animate-slide-up delay-100">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Luxury Masonry Grid */}
          <div className="luxury-masonry-grid mt-12 animate-slide-up delay-300">
            {filteredImages.map((img, index) => (
              <div 
                key={img.id}
                onClick={() => setLightboxImage(img)}
                className={`gallery-item ${img.span} item-delay-${index % 5}`}
              >
                <div className="gallery-item-inner">
                  <div 
                    className="gallery-img-bg" 
                    style={{ backgroundImage: `url("${img.src}&auto=format&fit=crop&w=800&q=80")` }}
                  ></div>
                  <div className="gallery-item-overlay">
                    <div className="gallery-item-content">
                      <span className="gallery-item-category">{img.category}</span>
                      <h4 className="gallery-item-title">{img.alt}</h4>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Lightbox */}
      {lightboxImage && (
        <div className="lightbox-overlay active" onClick={() => setLightboxImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={`${lightboxImage.src}&auto=format&fit=crop&w=1600&q=80`} 
              alt={lightboxImage.alt} 
              className="lightbox-img"
            />
            <div className="lightbox-caption">
              <span className="lightbox-category">{lightboxImage.category}</span>
              <h3 className="lightbox-title">{lightboxImage.alt}</h3>
            </div>
            <button className="lightbox-close" onClick={() => setLightboxImage(null)}>
              <span className="material-icon">×</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
