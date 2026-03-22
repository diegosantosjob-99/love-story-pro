import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const TheBeginning = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Zoom and pan on background
    gsap.fromTo(".beginning-bg", 
      { scale: 1.2, yPercent: -10 },
      { 
        scale: 1, 
        yPercent: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );

    // Staggered text reveal
    gsap.from(".beginning-text p", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%"
      },
      opacity: 0,
      y: 30,
      stagger: 0.3,
      duration: 1.2,
      ease: "power3.out"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="beginning" style={{ 
      position: 'relative', 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      overflow: 'hidden',
      background: '#0a0a0a' 
    }}>
      <div className="beginning-bg" style={{ 
        position: 'absolute', 
        inset: 0, 
        background: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat",
        opacity: 0.4,
        zIndex: 0
      }}></div>
      
      <div className="beginning-content" style={{ 
        position: 'relative', 
        zIndex: 1, 
        textAlign: 'center', 
        maxWidth: '800px',
        padding: '0 2rem'
      }}>
        <h2 style={{ 
          color: 'var(--accent-color)', 
          fontSize: '1rem', 
          letterSpacing: '1em', 
          textTransform: 'uppercase',
          marginBottom: '2rem'
        }}>
          Origin Story
        </h2>
        <div className="beginning-text">
          <p style={{ fontSize: '3vw', color: '#fff', fontWeight: '700', lineHeight: '1.2', margin: '1rem 0' }}>
            It wasn't just a meeting. It was a collision of two worlds that were destined to be one.
          </p>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-sub)', fontStyle: 'italic', maxWidth: '600px', margin: '2rem auto' }}>
            February 14, 2020. The day the air felt different, and every word we spoke felt like it had been written centuries ago.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TheBeginning;
