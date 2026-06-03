import './Footer.css';

const Footer = () => (
  <footer className="site-footer" id="footer">
    <div className="footer-inner">

      <div className="footer-col footer-links-col">
        <h4 className="footer-col-title">விரைவு இணைப்புகள்</h4>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home"     className="footer-link">முகப்பு</a>
          <a href="#about"    className="footer-link">எங்களை பற்றி</a>
          <a href="#services" className="footer-link">சேவைகள்</a>
          <a href="#contact"  className="footer-link">தொடர்பு கொள்ள</a>
        </nav>
      </div>

      {/* ── Col 2: Address ── */}
      <div className="footer-col footer-address-col">
        <h4 className="footer-col-title">முகவரி</h4>
        <address className="footer-address">
          <p className="addr-name">ஜோதிடர் சஞ்சய்</p>
          <p className="addr-line">கோயம்புத்தூர், தமிழ்நாடு - 641001</p>
          <p className="addr-line">திருப்பூர், தமிழ்நாடு - 641603</p>
          <div className="addr-contacts">
            <a href="tel:+918428933666" className="footer-contact-link">+91-8428933666</a>
            <a href="mailto:sanjais006@gmail.com" className="footer-contact-link">
              sanjais006@gmail.com
            </a>
          </div>
        </address>
      </div>

      {/* ── Col 3: Brand ── */}
      <div className="footer-col footer-brand-col">
        <div className="footer-brand">
          <img src="/logo.png" alt="Sri Jothidam Logo" className="footer-logo-img" />
          <div className="footer-brand-text">
            <span className="footer-brand-name">ஸ்ரீ ஜோதிடம்</span>
            <span className="footer-brand-tagline">உண்மையான பாரம்பரிய ஜோதிடம்</span>
          </div>
        </div>
        <p className="footer-brand-desc">
          பழங்கால வேத மற்றும் பாரம்பரிய ஜோதிடத்திற்கான உங்கள் நம்பகமான மையமான ஸ்ரீ ஜோதிடத்திற்கு உங்களை வரவேற்கிறோம்.
        </p>
      </div>

    </div>

    {/* ── Bottom bar ── */}
    <div className="footer-bottom">
      <span className="footer-copy">
        © {new Date().getFullYear()} ஸ்ரீ ஜோதிடம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.
      </span>
    </div>
  </footer>
);

export default Footer;
