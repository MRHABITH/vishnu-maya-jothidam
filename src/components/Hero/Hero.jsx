import { useState, useEffect } from 'react';
import './Hero.css';

// Inline SVG zodiac glyphs — gold on dark, no external dependency, instant load
const makeSVG = (path) =>
  `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='100' height='100'><circle cx='50' cy='50' r='48' fill='%23ffffff' stroke='%23d32f2f' stroke-width='2'/><g fill='none' stroke='%23d32f2f' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'>${path}</g></svg>`;

const SIGNS = [
  { name: 'மேஷம்',       img: makeSVG("<path d='M50 70 Q50 35 35 25 M50 70 Q50 35 65 25 M42 45 Q50 38 58 45'/>"),                                desc: 'ஆடு',      dates: 'மார்ச் 21 – ஏப்ரல் 19' },
  { name: 'ரிஷபம்',      img: makeSVG("<circle cx='50' cy='58' r='20'/><path d='M30 58 Q30 30 50 30 Q70 30 70 58'/>"),                          desc: 'காளை',     dates: 'ஏப்ரல் 20 – மே 20' },
  { name: 'மிதுனம்',      img: makeSVG("<line x1='35' y1='25' x2='35' y2='75'/><line x1='65' y1='25' x2='65' y2='75'/><line x1='35' y1='25' x2='65' y2='25'/><line x1='35' y1='75' x2='65' y2='75'/><line x1='35' y1='50' x2='65' y2='50'/>"), desc: 'இரட்டையர்',  dates: 'மே 21 – ஜூன் 20' },
  { name: 'கடகம்',      img: makeSVG("<path d='M30 45 Q30 30 50 30 Q70 30 70 45'/><path d='M30 55 Q30 70 50 70 Q70 70 70 55'/><circle cx='25' cy='50' r='5'/><circle cx='75' cy='50' r='5'/>"), desc: 'நண்டு', dates: 'ஜூன் 21 – ஜூலை 22' },
  { name: 'சிம்மம்',         img: makeSVG("<circle cx='42' cy='55' r='18'/><path d='M60 55 Q72 55 72 43 Q72 28 55 28 Q42 28 42 37'/>"),              desc: 'சிங்கம்',     dates: 'ஜூலை 23 – ஆகஸ்ட் 22' },
  { name: 'கன்னி',       img: makeSVG("<path d='M30 30 L30 70'/><path d='M30 50 Q30 35 50 35 Q65 35 65 50 L65 70'/><path d='M65 68 Q72 68 72 62 Q72 54 65 54'/>"), desc: 'கன்னி', dates: 'ஆகஸ்ட் 23 – செப்டம்பர் 22' },
  { name: 'துலாம்',       img: makeSVG("<line x1='28' y1='60' x2='72' y2='60'/><path d='M38 60 Q38 42 50 42 Q62 42 62 60'/><line x1='28' y1='70' x2='72' y2='70'/>"), desc: 'தராசு', dates: 'செப்டம்பர் 23 – அக்டோபர் 22' },
  { name: 'விருச்சிகம்',     img: makeSVG("<path d='M30 30 L30 60 Q30 72 42 72 L55 72'/><line x1='30' y1='50' x2='50' y2='50'/><path d='M50 50 L50 30'/><path d='M55 68 L63 74 L59 64'/>"), desc: 'தேள்', dates: 'அக்டோபர் 23 – நவம்பர் 21' },
  { name: 'தனுசு', img: makeSVG("<line x1='30' y1='70' x2='70' y2='30'/><path d='M55 30 L70 30 L70 45'/><line x1='28' y1='72' x2='42' y2='58'/>"), desc: 'வில்லாளி', dates: 'நவம்பர் 22 – டிசம்பர் 21' },
  { name: 'மகரம்',   img: makeSVG("<path d='M28 35 Q28 55 42 55'/><path d='M42 35 Q42 55 50 60 Q60 70 72 60 Q80 50 72 42 Q64 32 55 42 Q48 52 55 60'/>"), desc: 'கடல் ஆடு', dates: 'டிசம்பர் 22 – ஜனவரி 19' },
  { name: 'கும்பம்',    img: makeSVG("<path d='M25 42 Q35 35 45 42 Q55 49 65 42 Q75 35 75 42'/><path d='M25 58 Q35 51 45 58 Q55 65 65 58 Q75 51 75 58'/>"), desc: 'நீர் சுமப்பவர்', dates: 'ஜனவரி 20 – பிப்ரவரி 18' },
  { name: 'மீனம்',      img: makeSVG("<path d='M38 25 Q25 50 38 75'/><path d='M62 25 Q75 50 62 75'/><line x1='32' y1='50' x2='68' y2='50'/>"),            desc: 'மீன்',     dates: 'பிப்ரவரி 19 – மார்ச் 20' },
];

function ZodiacWheel({ activeIndex }) {
  const cx = 200, cy = 200;
  // Points on inner star (radius 75)
  const starPts = SIGNS.map((_, i) => {
    const a = (i * 30 - 90) * (Math.PI / 180);
    return { x: cx + 75 * Math.cos(a), y: cy + 75 * Math.sin(a) };
  });
  const starLines = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++)
      starLines.push([starPts[i], starPts[j]]);

  return (
    <svg viewBox="0 0 400 400" className="zodiac-svg" aria-label="Zodiac wheel">
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fdfbf7" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="medalClip">
          <circle cx="0" cy="0" r="24" />
        </clipPath>
        <clipPath id="centerClip">
          <circle cx={cx} cy={cy - 15} r="38" />
        </clipPath>
      </defs>

      {/* BG */}
      <circle cx={cx} cy={cy} r={178} fill="url(#bgGrad)" />

      {/* ── Counter-rotating inner star ── */}
      <g className="star-ccw">
        {starLines.map(([p1, p2], i) => (
          <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
            stroke="rgba(211, 47, 47, 0.1)" strokeWidth="0.7" />
        ))}
        <circle cx={cx} cy={cy} r={98} fill="none" stroke="rgba(211, 47, 47, 0.25)" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={75}  fill="none" stroke="rgba(211, 47, 47, 0.15)" strokeWidth="0.5" strokeDasharray="3 3" />
      </g>

      {/* ── Clockwise outer ring ── */}
      <g className="ring-cw">
        <circle cx={cx} cy={cy} r={178} fill="none" stroke="rgba(245, 182, 11, 0.8)" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={155} fill="none" stroke="rgba(245, 182, 11, 0.3)" strokeWidth="0.7" />
        <circle cx={cx} cy={cy} r={105} fill="none" stroke="rgba(245, 182, 11, 0.4)" strokeWidth="0.7" />

        {SIGNS.map((sign, i) => {
          const angleDeg = i * 30;
          const angleRad = (angleDeg - 90) * (Math.PI / 180);
          const mx = cx + 125 * Math.cos(angleRad);
          const my = cy + 125 * Math.sin(angleRad);
          const lx = cx + 167 * Math.cos(angleRad);
          const ly = cy + 167 * Math.sin(angleRad);
          const isActive = i === activeIndex;

          return (
            <g key={sign.name}>
              {/* Divider line */}
              <line
                x1={cx + 105 * Math.cos(angleRad)} y1={cy + 105 * Math.sin(angleRad)}
                x2={cx + 178 * Math.cos(angleRad)} y2={cy + 178 * Math.sin(angleRad)}
                stroke="rgba(245, 182, 11, 0.3)" strokeWidth="0.6"
              />
              {/* Sign name label */}
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                fontSize="7" fill="#d32f2f" letterSpacing="0.8"
                transform={`rotate(${angleDeg}, ${lx}, ${ly})`}
              >
                {sign.name.toUpperCase()}
              </text>
              
              {/* Medallion Group (Translated to exact coordinate) */}
              <g transform={`translate(${mx}, ${my})`}>
                <circle cx="0" cy="0" r="30"
                  fill={isActive ? '#ffffff' : '#fcfaf5'}
                  stroke={isActive ? '#d32f2f' : 'rgba(245, 182, 11, 0.6)'}
                  strokeWidth={isActive ? 2 : 1.2}
                  filter={isActive ? 'url(#glow)' : undefined}
                  className={isActive ? 'medallion-active' : ''}
                />
                {/* Image counter-rotates around its local 0,0 center perfectly */}
                <image href={sign.img} x="-24" y="-24" width="48" height="48"
                  className="medallion-symbol"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#medalClip)"
                  style={{ opacity: isActive ? 1 : 0.6 }}
                />
              </g>
            </g>
          );
        })}
      </g>

      {/* ── Center: active sign spotlight ── */}
      <circle cx={cx} cy={cy} r={65} fill="rgba(245, 182, 11, 0.05)" stroke="rgba(245, 182, 11, 0.2)" strokeWidth="1" />
      <image href={SIGNS[activeIndex].img} x={cx - 38} y={cy - 53} width="76" height="76"
        className="center-symbol" key={activeIndex}
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#centerClip)"
      />
      <text x={cx} y={cy + 33} textAnchor="middle" fontSize="8" fill="#d32f2f" letterSpacing="1">
        {SIGNS[activeIndex].name.toUpperCase()}
      </text>
      <text x={cx} y={cy + 45} textAnchor="middle" fontSize="6.5" fill="#6b5a45">
        {SIGNS[activeIndex].desc}
      </text>
    </svg>
  );
}

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActiveIndex(prev => (prev + 1) % 12);
        setFading(false);
      }, 400);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video-bg"
      >
        <source src="/generate_video_on_பிரபஞ்சத்தி.mp4" type="video/mp4" />
      </video>

      {/* LEFT — Zodiac Wheel */}
      <div className="hero-left">
        <div className="wheel-container">
          <ZodiacWheel activeIndex={activeIndex} />
          <div className={`active-badge ${fading ? 'fade-out' : 'fade-in'}`}>
            <img src={SIGNS[activeIndex].img} alt="" style={{width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover'}} />
            <div className="badge-info">
              <strong>{SIGNS[activeIndex].name}</strong>
              <span>{SIGNS[activeIndex].dates}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — Text Content */}
      <div className="hero-right">
        <p className="hero-eyebrow">வேத ஜோதிடம் மற்றும் ஆன்மீக வழிகாட்டுதல்</p>
        <h1 className="hero-title">ஸ்ரீ ஜோதிடம்</h1>
        <p className="hero-sub">

          பிரபஞ்சத்தின் ரகசியங்களைத் திறக்கவும்.
          உண்மையான ஜோதிட பலன்கள், ஜாதக பகுப்பாய்வு,
          மற்றும் தலைமுறை தலைமுறையாக கடத்தப்பட்ட
          காலத்தால் அழியாத ஆன்மீக ஞானம்.
        </p>
        <a href="#services" className="hero-cta" id="cta-explore">எங்கள் சேவைகளை காண</a>
      </div>
    </section>
  );
};

export default Hero;
