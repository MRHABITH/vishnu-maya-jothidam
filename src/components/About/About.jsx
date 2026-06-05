import './About.css';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="section-inner about-inner">
        <div className="about-visual reveal">
          <div className="mandala-container">
            <svg viewBox="0 0 160 160" className="mandala-svg">
              <defs>
                <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f5b60b" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#f5b60b" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g className="mandala-spin-slow">
                {/* Outer dashed ring */}
                <circle cx="80" cy="80" r="75" stroke="rgba(211, 47, 47, 0.3)" strokeWidth="1" fill="none" strokeDasharray="4 6" />
                {/* Outer solid ring */}
                <circle cx="80" cy="80" r="68" stroke="rgba(211, 47, 47, 0.25)" strokeWidth="0.5" fill="none" />
                
                {/* 8-Point Star - 2 intersecting squares */}
                <g stroke="rgba(211, 47, 47, 0.4)" strokeWidth="0.8" fill="none">
                  <rect x="36" y="36" width="88" height="88" transform="rotate(0, 80, 80)" />
                  <rect x="36" y="36" width="88" height="88" transform="rotate(45, 80, 80)" />
                </g>

                {/* Inner ring connecting star intersections */}
                <circle cx="80" cy="80" r="44" stroke="rgba(211, 47, 47, 0.4)" strokeWidth="0.8" fill="none" />
                <circle cx="80" cy="80" r="38" stroke="rgba(211, 47, 47, 0.6)" strokeWidth="1" fill="none" strokeDasharray="2 4" />

                {/* Center 12 radiating lines (12 zodiacs) */}
                <g stroke="rgba(211, 47, 47, 0.5)" strokeWidth="0.8">
                  {[0,30,60,90,120,150,180,210,240,270,300,330].map(deg => (
                    <line key={deg} x1="80" y1="80" x2="80" y2="44" transform={`rotate(${deg}, 80, 80)`} />
                  ))}
                </g>
                
                {/* Center dot elements */}
                <circle cx="80" cy="80" r="20" fill="url(#centerGlow)" />
                <circle cx="80" cy="80" r="10" stroke="rgba(211, 47, 47, 0.7)" strokeWidth="1" fill="none" />
                <circle cx="80" cy="80" r="4" fill="#e67e22" />
                
                {/* Outer orbital dots */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                  <circle key={`dot-${deg}`} cx="80" cy="5" r="2.5" fill="#c0392b" transform={`rotate(${deg}, 80, 80)`} />
                ))}
              </g>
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
