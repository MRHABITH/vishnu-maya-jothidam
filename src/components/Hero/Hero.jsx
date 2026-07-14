import { useState, useEffect } from 'react';
import './Hero.css';

// Inline SVG zodiac glyphs — gold on dark, no external dependency, instant load
const makeSVG = (path, extra = '') => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120'>` +
    `<defs>` +
      `<radialGradient id='bgGrad2' cx='50%' cy='50%' r='50%'>` +
        `<stop offset='0%' stop-color='#d32f2f'/>` +
        `<stop offset='65%' stop-color='#8c1010'/>` +
        `<stop offset='100%' stop-color='#3a0404'/>` +
      `</radialGradient>` +
    `</defs>` +
    `<circle cx='60' cy='60' r='57' fill='url(#bgGrad2)' stroke='#f5c842' stroke-width='2.2'/>` +
    `<circle cx='60' cy='60' r='52' fill='none' stroke='#faecc8' stroke-width='0.7' stroke-dasharray='3 2' opacity='0.65'/>` +
    `<circle cx='60' cy='60' r='59' fill='none' stroke='#e67e22' stroke-width='0.6' opacity='0.4'/>` +
    `<g fill='#faecc8' opacity='0.55'>` +
      `<circle cx='32' cy='38' r='1.2'/>` +
      `<circle cx='88' cy='38' r='1.2'/>` +
      `<circle cx='38' cy='82' r='0.8'/>` +
      `<circle cx='82' cy='82' r='1.5'/>` +
      `<path d='M24 60 L26 62 L24 64 L22 62 Z'/>` +
      `<path d='M96 60 L98 62 L96 64 L94 62 Z'/>` +
    `</g>` +
    `<path d='M32 38 L24 60 M88 38 L96 60 M38 82 L24 60 M82 82 L96 60' stroke='#faecc8' stroke-width='0.4' opacity='0.25' fill='none'/>` +
    `<path d='M60 22 C39 22 22 39 22 60 C22 81 39 98 60 98 C48 98 38 88 38 60 C38 32 48 22 60 22' fill='#faecc8' opacity='0.08'/>` +
    extra +
    `<g fill='none' stroke='#f5c842' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round'><path d='${path}'/></g>` +
    `<g fill='none' stroke='#ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' opacity='0.95'><path d='${path}'/></g>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const SIGNS = [
  { name: 'மேஷம்',       img: makeSVG("M60 85 V52 C60 40 40 40 40 52 C40 62 52 62 55 56 M60 52 C60 40 80 40 80 52 C80 62 68 62 65 56"), desc: 'ஆடு',      dates: 'மார்ச் 21 – ஏப்ரல் 19' },
  { name: 'ரிஷபம்',      img: makeSVG("M60 52 A 16 16 0 1 1 59.9 52 M36 40 C44 56 76 56 84 40"), desc: 'காளை',     dates: 'ஏப்ரல் 20 – மே 20' },
  { name: 'மிதுனம்',      img: makeSVG("M45 36 V84 M75 36 V84 M36 34 Q60 22 84 34 M36 86 Q60 98 84 86 M45 60 H75"), desc: 'இரட்டையர்',  dates: 'மே 21 – ஜூன் 20' },
  { name: 'கடகம்',      img: makeSVG("M42 48 A 8 8 0 1 1 42 32 C60 32 82 32 82 52 M78 72 A 8 8 0 1 1 78 88 C60 88 38 88 38 68"), desc: 'நண்டு', dates: 'ஜூன் 21 – ஜூலை 22' },
  { name: 'சிம்மம்',         img: makeSVG("M40 72 A 8 8 0 1 1 40 56 C48 56 52 32 64 32 C76 32 78 48 74 62 C70 72 74 84 84 80"), desc: 'சிங்கம்',     dates: 'ஜூலை 23 – ஆகஸ்ட் 22' },
  { name: 'கன்னி',       img: makeSVG("M35 36 V76 M35 50 C35 38 48 38 48 76 M48 50 C48 38 61 38 61 72 C61 84 75 88 75 74 C75 62 63 60 61 72"), desc: 'கன்னி', dates: 'ஆகஸ்ட் 23 – செப்டம்பர் 22' },
  { name: 'துலாம்',       img: makeSVG("M32 78 H88 M32 60 H46 A 14 14 0 1 1 74 60 H88", "<circle cx='60' cy='46' r='2.5' fill='#f5c842'/><circle cx='60' cy='46' r='0.8' fill='#ffffff'/>"), desc: 'தராசு', dates: 'செப்டம்பர் 23 – அக்டோபர் 22' },
  { name: 'விருச்சிகம்',     img: makeSVG("M35 36 V76 M35 50 C35 38 48 38 48 76 M48 50 C48 38 61 38 61 70 C61 82 72 82 78 76 L86 68 M86 68 H74 M86 68 V80"), desc: 'தேள்', dates: 'அக்டோபர் 23 – நவம்பர் 21' },
  { name: 'தனுசு',        img: makeSVG("M35 85 L85 35 M85 35 H63 M85 35 V57 M42 66 L58 82"), desc: 'வில்லாளி', dates: 'நவம்பர் 22 – டிசம்பர் 21' },
  { name: 'மகரம்',       img: makeSVG("M34 38 L44 72 L54 44 C58 36 68 36 72 48 C76 60 62 82 72 82 C80 82 86 70 82 60 C78 50 68 56 68 68"), desc: 'கடல் ஆடு', dates: 'டிசம்பர் 22 – ஜனவரி 19' },
  { name: 'கும்பம்',      img: makeSVG("M30 48 Q40 36 50 48 T70 48 T90 48 M30 70 Q40 58 50 70 T70 70 T90 70"), desc: 'நீர் சுமப்பவர்', dates: 'ஜனவரி 20 – பிப்ரவரி 18' },
  { name: 'மீனம்',       img: makeSVG("M42 32 Q28 60 42 88 M78 32 Q92 60 78 88 M34 60 H86"), desc: 'மீன்',     dates: 'பிப்ரவரி 19 – மார்ச் 20' },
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
          <circle cx="0" cy="0" r="28" />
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
                <image href={sign.img} x="-28" y="-28" width="56" height="56"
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
