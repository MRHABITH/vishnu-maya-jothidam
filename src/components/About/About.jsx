import './About.css';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="section-inner about-inner">
        <div className="about-visual reveal">
          <div className="mandala-container">
            <svg viewBox="0 0 100 100" className="mandala-svg">
              <circle cx="50" cy="50" r="48" stroke="rgba(211, 47, 47, 0.3)" strokeWidth="0.5" fill="none" />
              <circle cx="50" cy="50" r="40" stroke="rgba(211, 47, 47, 0.5)" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
              <circle cx="50" cy="50" r="30" stroke="rgba(211, 47, 47, 0.8)" strokeWidth="1" fill="none" />
              <path d="M50 20 L50 80 M20 50 L80 50 M28.7 28.7 L71.3 71.3 M28.7 71.3 L71.3 28.7" stroke="rgba(211, 47, 47, 0.4)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="4" fill="var(--gold)" />
            </svg>
            <div className="mandala-glow"></div>
          </div>
        </div>
        
        <div className="about-content text-left">
          <p className="section-tag reveal" style={{ transitionDelay: '0.1s' }}>எங்கள் கதை</p>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.2s' }}>எங்களை பற்றி</h2>
          <div className="section-divider left reveal" style={{ transitionDelay: '0.3s' }}></div>
          <p className="section-desc reveal" style={{ transitionDelay: '0.4s' }}>
            ஸ்ரீ ஜோதிடம், வேத ஜோதிடத்தில் பல தசாப்த கால அனுபவத்துடன், உண்மையான ஜோதிட பாரம்பரியத்தின் மூலம் ஆயிரக்கணக்கான மக்களின் வாழ்க்கைக்குத் தெளிவு, அமைதி மற்றும் சரியான வழிகாட்டுதலைத் தருகிறது.
          </p>
          <p className="section-desc reveal" style={{ transitionDelay: '0.5s', marginTop: '1rem' }}>
            உங்கள் வாழ்க்கையின் பிரபஞ்ச ரகசியங்களை ஆராய்ந்து, நீங்கள் சிறந்த முடிவுகளை எடுக்கவும், வாழ்க்கையின் தடைகளை ஆன்மீக பலத்துடன் கடக்கவும் வழிகாட்டுவதே எங்கள் நோக்கமாகும்.
          </p>
          
          <div className="about-stats reveal" style={{ transitionDelay: '0.6s' }}>
            <div className="stat">
              <span className="stat-num">30+</span>
              <span className="stat-label">வருட அனுபவம்</span>
            </div>
            <div className="stat">
              <span className="stat-num">10k+</span>
              <span className="stat-label">வாடிக்கையாளர்கள்</span>
            </div>
            <div className="stat">
              <span className="stat-num">100+</span>
              <span className="stat-label">நகரங்கள்</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
