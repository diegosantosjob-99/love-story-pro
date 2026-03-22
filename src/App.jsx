import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import HorizontalTimeline from './components/HorizontalTimeline';
import WhoWeAre from './components/WhoWeAre';
import TheBeginning from './components/TheBeginning';
import Gallery from './components/Gallery';
import FinalMessage from './components/FinalMessage';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const NamesSection = () => {
  const sectionRef = useRef(null);
  const foregroundRef = useRef(null);

  useGSAP(() => {
    // Parallax effect for the foreground image/text
    gsap.to(foregroundRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      y: -150,
      ease: "none"
    });

    // Background slow scale
    gsap.to(".names-bg", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      scale: 1.2,
      ease: "none"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="names-reveal" style={{ 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Background Image - Low contrast / Darkened */}
      <div className="names-bg" style={{ 
        position: 'absolute', 
        inset: 0, 
        background: "url('https://picsum.photos/id/1004/1920/1080') center/cover no-repeat",
        opacity: 0.2,
        zIndex: 0
      }}></div>

      {/* Foreground Container - High Contrast Parallax */}
      <div ref={foregroundRef} className="names-foreground" style={{ 
        zIndex: 1, 
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          padding: '3rem 5rem',
          background: 'var(--accent-color)', // Using the variable for consistency
          color: '#000',
          display: 'inline-block',
          boxShadow: '0 50px 100px rgba(0,0,0,0.8)',
          transform: 'rotate(-1deg)'
        }}>
          <h2 style={{ 
            fontSize: 'max(8vw, 4rem)', 
            margin: 0, 
            letterSpacing: '-0.03em',
            fontFamily: 'var(--font-main)',
            fontWeight: 900,
            textTransform: 'uppercase'
          }}>
            DIEGO & ANA
          </h2>
        </div>
      </div>
    </section>
  );
};

function App() {
  const containerRef = useRef(null);
  
  useGSAP(() => {
    // Hero Animation - Title reveal
    gsap.from(".char", {
      yPercent: 100,
      stagger: 0.05,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.8
    });

    // Parallax effect on Hero Background
    gsap.to(".hero-bg", {
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      },
      yPercent: 30,
      scale: 1.15
    });

    // Reveal "Journey" section text
    gsap.from(".journey-title", {
      scrollTrigger: {
        trigger: "#journey",
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out"
    });

  }, { scope: containerRef });

  const splitText = (text) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char-wrap" style={{ 
        overflow: 'hidden', 
        display: 'inline-block', 
        verticalAlign: 'bottom',
        padding: '0.2em 0',
        margin: '-0.2em 0'
      }}>
        <span className="char" style={{ display: 'inline-block' }}>
          {char === " " ? "\u00A0" : char}
        </span>
      </span>
    ));
  };

  return (
    <div className="pro-container" ref={containerRef}>
      {/* HERO SECTION */}
      <section id="hero" className="hero" style={{ height: '100vh', width: '100%', overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div className="hero-bg" style={{ 
          position: 'absolute', 
          top: '-10%',
          left: 0,
          width: '100%',
          height: '120%', 
          background: "url('https://picsum.photos/id/1022/1920/1080') center/cover no-repeat",
          zIndex: -1,
          willChange: 'transform'
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}></div>
        </div>
        
        <div className="hero-content" style={{ textAlign: 'center', zIndex: 1, position: 'relative' }}>
          <p style={{ 
            color: 'var(--accent-color)', 
            letterSpacing: '0.6em', 
            fontSize: '0.8rem', 
            marginBottom: '1.5rem',
            textTransform: 'uppercase',
            fontWeight: '700'
          }}>
            Since February 2020
          </p>
          <h1 className="hero-title" style={{ fontSize: '15vw', color: '#fff', margin: 0, lineHeight: 1.2 }}>
            {splitText("LOVE STORY")}
          </h1>
          <div style={{ 
            marginTop: '3rem', 
            height: '2px', 
            width: '120px', 
            background: 'var(--accent-color)',
            marginInline: 'auto'
          }}></div>
        </div>

        <div className="scroll-hint" style={{ 
          position: 'absolute', 
          bottom: '3rem', 
          left: '50%', 
          transform: 'translateX(-50%)',
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          opacity: 0.6,
          fontWeight: '700',
          textTransform: 'uppercase'
        }}>
          Scroll to explore
        </div>
      </section>

      {/* NEW: NAMES PARALLAX SECTION */}
      <NamesSection />

      {/* DISCOVERY: WHO WE ARE */}
      <WhoWeAre />

      {/* JOURNEY SECTION */}
      <section id="journey" style={{ 
        background: '#0a0a0a', 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '0 5vw',
        position: 'relative'
      }}>
        <h2 className="journey-title" style={{ 
          fontSize: '10vw', 
          color: 'var(--accent-color)', 
          textAlign: 'center',
          maxWidth: '900px'
        }}>
          THE JOURNEY BEGAN
        </h2>
        <p style={{ 
          maxWidth: '600px', 
          textAlign: 'center', 
          marginTop: '2rem', 
          fontSize: '1.2rem', 
          color: 'var(--text-sub)',
          lineHeight: '1.6'
        }}>
          Every second since 2020 has been a building block of something eternal. This is a cinematic walkthrough of our most precious moments.
        </p>
      </section>

      {/* NARRATIVE: THE BEGINNING */}
      <TheBeginning />

      {/* THE JOURNEY: HORIZONTAL TIMELINE */}
      <HorizontalTimeline />

      {/* MEMORIES: GALLERY */}
      <Gallery />

      {/* CLOSURE: FINAL MESSAGE */}
      <FinalMessage />
    </div>
  );
}

export default App;
