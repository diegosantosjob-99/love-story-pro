import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FinalMessage = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Cinematic credits reveal
    gsap.from(".credit-line", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom bottom",
        scrub: 1
      },
      opacity: 0,
      y: 100,
      stagger: 0.5,
      ease: "power2.out"
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="final-message" style={{ 
      background: '#0a0a0a', 
      minHeight: '200vh', 
      padding: '10vh 5vw',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div style={{ height: '50vh' }}></div> {/* Spacer for credits effect */}
      <h2 style={{ 
        color: 'var(--accent-color)', 
        fontSize: '0.8rem', 
        letterSpacing: '1em', 
        marginBottom: '10vh',
        textTransform: 'uppercase'
      }}>
        The Letter
      </h2>
      <div className="credits-container" style={{ textAlign: 'center', maxWidth: '1000px', width: '100%' }}>
        <p className="credit-line" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)', marginBottom: '5rem', color: '#fff', fontWeight: 300 }}>To my beautiful Ana,</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>These past few years have been the best of my life.</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>Every day I wake up and realize how lucky I am...</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>To have shared this journey with such an amazing soul.</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>You are my inspiration, my best friend, my everything.</p>
        
        <div className="credit-line" style={{ margin: '15vh 0' }}>
            <p style={{ fontSize: 'clamp(3rem, 8vw, 10rem)', color: 'var(--accent-color)', fontWeight: '900', letterSpacing: '-0.02em', textShadow: '0 0 30px rgba(204, 255, 0, 0.3)' }}>I LOVE YOU FOREVER.</p>
            <p style={{ fontSize: '1rem', marginTop: '2rem', color: '#fff', letterSpacing: '0.8em', opacity: 0.8 }}>— DIEGO</p>
        </div>
      </div>
      <div style={{ height: '50vh' }}></div>
      
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{ 
          background: 'transparent', 
          border: '1px solid var(--accent-color)', 
          color: 'var(--accent-color)', 
          padding: '1rem 2rem', 
          fontSize: '0.7rem', 
          letterSpacing: '0.3em',
          cursor: 'pointer',
          marginTop: 'auto'
        }}
      >
        REWATCH OUR STORY
      </button>
    </section>
  );
};

export default FinalMessage;
