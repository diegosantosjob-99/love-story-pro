import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const WhoWeAre = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Parallax on images
    gsap.to(".who-img", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      yPercent: -20,
      ease: "none"
    });

    // Staggered reveal of cards
    gsap.from(".who-card", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 100,
      stagger: 0.2,
      duration: 1.2,
      ease: "power3.out"
    });
  }, { scope: containerRef });

  const people = [
    {
      role: "HE",
      name: "DIEGO",
      desc: "A visionary dreamer who found his missing piece in 2020. Constantly inspired by her grace and strength.",
      img: "https://picsum.photos/id/1005/800/1200",
      align: "left"
    },
    {
      role: "SHE",
      name: "ANA",
      desc: "The heart of every story. Her smile defines the rhythm of our shared journey since the very first day.",
      img: "https://picsum.photos/id/1027/800/1200",
      align: "right"
    }
  ];

  return (
    <section ref={containerRef} id="who-we-are" style={{ background: '#0a0a0a', overflow: 'hidden' }}>
      <div className="who-container">
        {people.map((p, i) => (
          <div key={i} className="who-card" style={{ 
            display: 'flex', 
            flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5vw',
            width: '100%',
            minHeight: '100vh',
            padding: '10vh 5vw'
          }}>
            <div className="who-info" style={{ 
              flex: '1 1 400px', 
              maxWidth: '500px',
              textAlign: i % 2 === 0 ? 'left' : 'right',
              padding: '2rem'
            }}>
              <span style={{ 
                color: 'var(--accent-color)', 
                fontSize: '0.9rem', 
                letterSpacing: '0.5em', 
                fontWeight: 'bold',
                textTransform: 'uppercase'
              }}>
                {p.role}
              </span>
              <h3 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', color: '#fff', margin: '1rem 0', lineHeight: 1 }}>{p.name}</h3>
              <p style={{ color: 'var(--text-sub)', fontSize: '1.2rem', lineHeight: '1.6' }}>
                {p.desc}
              </p>
            </div>
            <div className="who-image-wrap" style={{ 
              flex: '1 1 500px', 
              height: '80vh', 
              overflow: 'hidden', 
              position: 'relative',
              boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
              borderRadius: '2px'
            }}>
              <img 
                src={p.img} 
                className="who-img" 
                alt={p.name} 
                style={{ 
                  width: '100%', 
                  height: '140%', 
                  objectFit: 'cover',
                  position: 'absolute',
                  top: '-20%'
                }} 
              />
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.05)' }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhoWeAre;
