import './Contact.css';

const WA_NUMBER = '918428933666';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name    = e.target.cname.value.trim();
    const phone   = e.target.cphone.value.trim();
    const message = e.target.cmessage.value.trim();
    const text = `வணக்கம் ஸ்ரீ ஜோதிடம் 🙏\n\nபெயர்: ${name}\nதொலைபேசி: ${phone}\nசெய்தி: ${message}`;
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank'
    );
  };

  return (
    <section className="section" id="contact">
      <div className="contact-wrapper reveal">

        {/* ══ LEFT PANEL — Visual ══ */}
        <div className="contact-visual">
          {/* Background photo */}
          <div className="cv-bg" />
          {/* Dark overlay */}
          <div className="cv-overlay" />
          {/* Content */}
          <div className="cv-content">
            {/* Decorative gold star */}
            <svg className="cv-star" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <g fill="none" stroke="#d32f2f" strokeWidth="1.2" strokeOpacity="0.85">
                {[0,45,90,135,180,225,270,315].map(a => {
                  const r = (a * Math.PI) / 180;
                  const len = a % 90 === 0 ? 40 : 26;
                  return <line key={a} x1="50" y1="50" x2={50+len*Math.cos(r)} y2={50+len*Math.sin(r)} strokeWidth={a%90===0?1.6:0.8}/>;
                })}
                <circle cx="50" cy="50" r="48" strokeOpacity="0.4" />
                <circle cx="50" cy="50" r="35" strokeOpacity="0.25" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="8" strokeOpacity="0.6" />
                <circle cx="50" cy="50" r="3" fill="#d32f2f" stroke="none" />
              </g>
            </svg>

            <span className="cv-eyebrow">✦ நட்சத்திரங்களை அணுகுங்கள் ✦</span>
            <h2 className="cv-heading">
              உங்கள் எதிர்காலம்<br />உங்கள்<br />
              <span className="cv-gold">ஜாதகத்தில்</span>
            </h2>
            <p className="cv-tagline">
              ஒவ்வொரு ஜாதகத்திலும் ஒரு கதை உண்டு, உண்மையான வேத ஜோதிடத்தின் மூலம் உங்களின் கதையைத் தெரிந்துகொள்ள நாங்கள் உதவுகிறோம்.
            </p>

            {/* Quick contact badges */}
            <div className="cv-badges">
              <a href="tel:+918428933666" className="cv-badge">
                <span className="cv-badge-icon"></span>+91 84289 33666
              </a>
              <a href="mailto:vastuastro666@gmail.com" className="cv-badge">
                <span className="cv-badge-icon"></span>vastuastro666@gmail.com
              </a>
              <div className="cv-badge cv-badge--loc">
                <span className="cv-badge-icon"></span>கோயம்புத்தூர், தமிழ்நாடு - 641001
              </div>
              <div className="cv-badge cv-badge--loc">
                <span className="cv-badge-icon"></span>திருப்பூர், தமிழ்நாடு - 641603
              </div>
            </div>
          </div>
        </div>

        {/* ══ RIGHT PANEL — Form ══ */}
        <div className="contact-form-panel">
          <div className="cfp-header">
            <p className="section-tag" style={{marginBottom:'0.6rem'}}>தொடர்பு கொள்ள</p>
            <h2 className="cfp-title">எங்களை தொடர்பு கொள்ள</h2>
            <p className="cfp-sub">
              உங்கள் விவரங்களை பகிரவும், உங்களின் ஜோதிட ஆலோசனைக்கான நேரத்தை நாங்கள் ஒதுக்குவோம்.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <input type="text" id="cname" name="cname" placeholder=" " required />
              <label htmlFor="cname">முழு பெயர்</label>
            </div>
            <div className="form-group">
              <input type="tel" id="cphone" name="cphone" placeholder=" " required />
              <label htmlFor="cphone">தொலைபேசி எண்</label>
            </div>
            <div className="form-group">
              <textarea id="cmessage" name="cmessage" rows="4" placeholder=" " required></textarea>
              <label htmlFor="cmessage">உங்கள் செய்தி / கேள்வி</label>
            </div>

            {/* Primary submit */}
            <button type="submit" className="submit-btn">
              செய்தி அனுப்புக
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
