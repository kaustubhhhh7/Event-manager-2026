import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'var(--color-maroon-dark)', 
      color: 'var(--text-inverted)', 
      padding: '8rem 0 4rem 0', 
      textAlign: 'center' 
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ 
          fontFamily: 'var(--font-primary)', 
          fontSize: '3rem', 
          color: 'var(--color-gold)', 
          marginBottom: '2rem',
          fontWeight: 400,
          letterSpacing: '0.1em'
        }}>
          UTSAV
        </h2>
        
        <div style={{
          display: 'flex',
          gap: '3rem',
          marginBottom: '4rem',
          fontFamily: 'var(--font-secondary)',
          fontSize: '0.8rem',
          textTransform: 'uppercase',
          letterSpacing: '0.15em'
        }}>
          <Link to="/about" style={{ transition: 'color 0.3s' }}>About</Link>
          <Link to="/services" style={{ transition: 'color 0.3s' }}>Services</Link>
          <Link to="/gallery" style={{ transition: 'color 0.3s' }}>Portfolio</Link>
          <Link to="/contact" style={{ transition: 'color 0.3s' }}>Contact</Link>
        </div>

        <p style={{
          fontFamily: 'var(--font-secondary)',
          fontSize: '0.75rem',
          color: 'rgba(255,255,255,0.5)',
          letterSpacing: '0.1em'
        }}>
          &copy; {new Date().getFullYear()} UTSAV. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
