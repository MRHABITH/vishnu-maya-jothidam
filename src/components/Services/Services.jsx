import './Services.css';

const SERVICES = [
  {
    id: 1,
    title: 'ஜாதகம் பார்த்தல்\n(ஜாதகம் / திருக்கணிதம்)',
    desc: 'உங்கள் வாழ்க்கை பாதை மற்றும் எதிர்காலத்தை அறிய ஆழமான வேத ஜாதக பகுப்பாய்வு.',
    img: '/service_horoscope_1780487925753.png',
  },
  {
    id: 2,
    title: 'விஷ்ணுமாயா தேவ பிரசன்னம்',
    desc: 'தடைகளைத் தீர்க்கவும், வாழ்க்கையில் நல்லிணக்கத்தை மீட்டெடுக்கவும் தெய்வத்தின் அருள் பெறும் புனிதமான பிரசன்னம்.',
    img: '/service_prasnam_1780487940547.png',
  },
  {
    id: 3,
    title: 'திருமண பொருத்தம்',
    desc: 'தம்பதியினருக்கு இடையே ஆசீர்வதிக்கப்பட்ட மற்றும் இணக்கமான திருமண வாழ்க்கையை உறுதி செய்யும் வேத திருமண பொருத்தம்.',
    img: '/service_marriage_1780487952719.png',
  },
  {
    id: 4,
    title: 'கண் திருஷ்டி மற்றும் செய்வினை நீக்கம்',
    desc: 'எதிர்மறை ஆற்றல்கள், சாபங்கள் மற்றும் கெட்ட சக்திகளை அகற்றுவதற்கான சக்திவாய்ந்த ஆன்மீக பரிகாரங்கள்.',
    img: '/service_evileye_1780487966707.png',
  },
  {
    id: 5,
    title: 'நாடி ஜோதிடம்',
    desc: 'உங்கள் கடந்த காலம், நிகழ்காலம் மற்றும் எதிர்காலத்தை துல்லியமாக வெளிப்படுத்தும் பழமையான ஓலைச்சுவடி ஜோதிடம்.',
    img: '/service_nadi_1780487980158.png',
  },
  {
    id: 6,
    title: 'முகூர்த்தம்\n(சுப நேரம்)',
    desc: 'திருமணங்கள், தொழில் தொடங்குதல் மற்றும் முக்கிய நிகழ்வுகளுக்கான மிகவும் மங்களகரமான நேரம் மற்றும் தேதிகளை கணித்தல்.',
    img: '/service_muhurtham_1780487993587.png',
  },
  {
    id: 7,
    title: 'வாஸ்து சாஸ்திரம்',
    desc: 'உங்கள் வீடு அல்லது பணியிடத்தில் செழிப்பு, அமைதி மற்றும் நேர்மறை ஆற்றல்களை ஈர்க்கும் வாஸ்து முறைகள்.',
    img: '/service_vastu_1780488005799.png',
  },
  {
    id: 8,
    title: 'எண் கணிதம்',
    desc: 'செல்வத்தை ஈர்க்கவும், சிறந்த முடிவுகளை எடுக்கவும் உங்கள் பெயர் மற்றும் பிறந்த எண்களின் மறைக்கப்பட்ட சக்தியைத் திறக்கவும்.',
    img: '/service_numerology_1780488020326.png',
  },
];

const Services = () => {
  return (
    <section className="section" id="services">
      <div className="section-inner">
        <p className="section-tag reveal">எங்கள் சேவைகள்</p>
        <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>சேவைகள்</h2>
        <div className="section-divider reveal" style={{ transitionDelay: '0.2s' }}></div>
        <p className="section-desc reveal" style={{ transitionDelay: '0.3s' }}>
          பாரம்பரியத்தின் வேர்களைக் கொண்ட உண்மையான வேத ஜோதிட சேவைகள்,
          வாழ்க்கையின் ஒவ்வொரு கட்டத்திற்கும் தெளிவு, வழிகாட்டுதல் மற்றும்
          ஆன்மீக சிகிச்சை அளிக்கிறது.
        </p>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <div
              className="service-card reveal"
              key={service.id}
              style={{ transitionDelay: `${0.1 * (index + 4)}s` }}
            >
              {/* Image Header */}
              <div className="service-card-img-wrapper">
                <div
                  className="service-card-bg"
                  style={{ backgroundImage: `url(${service.img})` }}
                />
              </div>
              {/* Text Content Below Image */}
              <div className="service-card-content">
                <h3 className="service-title">
                  {service.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i < service.title.split('\n').length - 1 && <br />}</span>
                  ))}
                </h3>
                <div className="service-title-divider"></div>
                <p className="service-text">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
