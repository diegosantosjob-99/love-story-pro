import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const HorizontalTimeline = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);

  useGSAP(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      { translateX: 0 },
      {
        translateX: "-200vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      }
    );
    return () => {
      pin.kill();
    };
  }, { scope: triggerRef });

  const timelineItems = [
    { 
      date: "FEB 2020", 
      title: "Where it began", 
      img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80",
      text: "A single spark initiated this incredible journey."
    },
    { 
      date: "MAR 2020", 
      title: "First Date", 
      img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80",
      text: "Butterflies and a lot of laughter."
    },
    { 
      date: "JAN 2021", 
      title: "Traveling Together", 
      img: "https://images.unsplash.com/photo-1469285994282-454ceb49e63c?auto=format&fit=crop&w=800&q=80",
      text: "Building memories across different landscapes."
    }
  ];

  return (
    <div ref={triggerRef} className="horizontal-outer" style={{ overflow: 'hidden' }}>
      <div 
        ref={sectionRef} 
        className="horizontal-inner" 
        style={{ 
          height: '100vh', 
          width: '300vw', 
          display: 'flex', 
          flexDirection: 'row', 
          position: 'relative' 
        }}
      >
        {timelineItems.map((item, i) => (
          <div 
            key={i} 
            className="timeline-step" 
            style={{ 
              width: '100vw', 
              height: '100%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '0 10vw',
              gap: '5vw'
            }}
          >
            <div className="step-content" style={{ flex: '1 1 400px', paddingRight: '5vw' }}>
              <span style={{ 
                color: 'var(--accent-color)', 
                fontFamily: 'var(--mono)', 
                fontSize: '0.9rem', 
                fontWeight: 'bold',
                display: 'block',
                marginBottom: '2rem',
                opacity: 0.8
              }}>
                {item.date}
              </span>
              <h3 style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', color: '#fff', margin: 0, lineHeight: 1.1 }}>{item.title}</h3>
              <div style={{ width: '40px', height: '2px', background: 'var(--accent-color)', margin: '1.5rem 0' }}></div>
              <p style={{ 
                fontSize: '1.1rem', 
                color: 'var(--text-sub)', 
                maxWidth: '400px',
                lineHeight: '1.6'
              }}>
                {item.text}
              </p>
            </div>
            <div className="step-visual" style={{ 
              flex: 1.2, 
              height: '60vh', 
              background: `url(${item.img}) center/cover no-repeat`,
              borderRadius: '2px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              position: 'relative'
            }}>
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.1)' }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalTimeline;
