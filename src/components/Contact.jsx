import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Visit or call Trust Trader</h2>
      <div className="contact-info">
        <div className="contact-item">
          <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <div>
            <h3>Phone</h3>
            <a href="tel:+97336271000" className="contact-link">+973 3627 1000</a>
          </div>
        </div>
        
        <div className="contact-item">
          <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <polyline points="3,4 12,13 21,4" />
          </svg>
          <div>
            <h3>Email</h3>
            <a href="mailto:info@trusttraders.com" className="contact-link">info@trusttraders.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
