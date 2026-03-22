import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import FinalMessage from './components/FinalMessage'
import Gallery from './components/Gallery'
import HorizontalTimeline from './components/HorizontalTimeline'
import SceneArt from './components/SceneArt'
import TheBeginning from './components/TheBeginning'
import WhoWeAre from './components/WhoWeAre'
import './App.css'

const NamesSection = () => {
  const sectionRef = useRef(null)
  const foregroundRef = useRef(null)

  useGSAP(() => {
    gsap.to(foregroundRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: -150,
      ease: 'none',
    })

    gsap.to('.names-bg', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      scale: 1.2,
      ease: 'none',
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="names-reveal"
      style={{
        minHeight: '100svh',
        position: 'relative',
        overflow: 'hidden',
        background: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8svh 1.5rem',
      }}
    >
      <div
        className="names-bg"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.55,
          zIndex: 0,
          transform: 'scale(1.05)',
          pointerEvents: 'none',
        }}
      >
        <SceneArt variant="bloom" badge="Names in bloom" />
      </div>

      <div
        ref={foregroundRef}
        className="names-foreground"
        style={{
          zIndex: 1,
          textAlign: 'center',
          position: 'relative',
          padding: '0 1rem',
        }}
      >
        <div
          className="section-card"
          style={{
            padding: 'clamp(2rem, 4vw, 3rem) clamp(2rem, 7vw, 5rem)',
            background: 'linear-gradient(135deg, #ffd27c 0%, #fff0c4 100%)',
            color: '#0c1020',
            display: 'inline-grid',
            gap: '1rem',
            boxShadow: 'var(--shadow-lg)',
            borderRadius: '32px',
            transform: 'rotate(-1deg)',
          }}
        >
          <span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '0.45em',
              textTransform: 'uppercase',
              fontWeight: 700,
              color: 'rgba(12,16,32,0.72)',
            }}
          >
            The names that changed everything
          </span>
          <h2
            style={{
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              margin: 0,
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-main)',
              fontWeight: 900,
              textTransform: 'uppercase',
            }}
          >
            DIEGO & ANA
          </h2>
        </div>
      </div>
    </section>
  )
}

function App() {
  const containerRef = useRef(null)

  useGSAP(() => {
    gsap.from('.char', {
      yPercent: 100,
      stagger: 0.05,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.8,
    })

    gsap.to('.hero-bg', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      yPercent: 30,
      scale: 1.12,
    })

    gsap.from('.journey-title', {
      scrollTrigger: {
        trigger: '#journey',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
    })
  }, { scope: containerRef })

  const splitText = (text) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char-wrap" style={{
        overflow: 'hidden',
        display: 'inline-block',
        verticalAlign: 'bottom',
        padding: '0.18em 0',
        margin: '-0.18em 0',
      }}>
        <span className="char" style={{ display: 'inline-block' }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      </span>
    ))
  }

  return (
    <div className="pro-container" ref={containerRef}>
      <section
        id="hero"
        className="hero"
        style={{
          minHeight: '100svh',
          width: '100%',
          overflow: 'hidden',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          className="hero-bg"
          style={{
            position: 'absolute',
          top: '-10%',
          left: 0,
          width: '100%',
          height: '120%',
          zIndex: -1,
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      >
          <SceneArt variant="midnight" badge="A cinematic chapter" />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,16,0.3)' }} />
        </div>

        <div
          className="hero-content"
          style={{
            textAlign: 'center',
            zIndex: 1,
            position: 'relative',
            padding: '0 1.5rem',
            maxWidth: '1100px',
          }}
        >
          <p
            className="section-eyebrow"
            style={{
              fontSize: '0.8rem',
            marginBottom: '1.5rem',
            textAlign: 'center',
            color: 'var(--accent-strong)',
          }}
          >
            Since February 2020
          </p>
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(4rem, 15vw, 10rem)',
              color: '#fff',
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            {splitText('LOVE STORY')}
          </h1>

          <div
            style={{
              marginTop: '2.2rem',
              display: 'grid',
              justifyItems: 'center',
              gap: '1.25rem',
            }}
          >
            <div
              className="section-rule"
              style={{
                width: '120px',
                background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)',
              }}
            />
            <p
              style={{
                maxWidth: '620px',
                color: 'var(--text-sub)',
                lineHeight: 1.6,
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              }}
            >
              A sweeping celebration of the moments, rituals and memories that turned a meeting
              into a world of its own.
            </p>
          </div>
        </div>

        <div
          className="scroll-hint"
          style={{
            position: 'absolute',
            bottom: '2.4rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '0.72rem',
            letterSpacing: '0.32em',
            opacity: 0.74,
            fontWeight: '700',
            textTransform: 'uppercase',
            background: 'var(--accent-color)',
            color: '#081020',
            padding: '0.7rem 1rem',
            borderRadius: '999px',
          }}
        >
          Scroll to explore
        </div>
      </section>

      <NamesSection />
      <WhoWeAre />

      <section
        id="journey"
        style={{
          background: '#0a0a0a',
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8svh 5vw',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '12% 12% auto auto',
            width: 'min(38vw, 360px)',
            height: 'min(38vw, 360px)',
            opacity: 0.45,
            pointerEvents: 'none',
          }}
        >
          <SceneArt variant="orbit" badge="A turning point" />
        </div>

        <div
          className="section-card"
          style={{
            maxWidth: '980px',
            textAlign: 'center',
            padding: 'clamp(2rem, 4vw, 3rem)',
            borderRadius: '36px',
            position: 'relative',
          }}
        >
          <span className="section-eyebrow" style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
            The turning point
          </span>
          <h2
            className="journey-title"
            style={{
              fontSize: 'clamp(3rem, 10vw, 6.5rem)',
              color: 'var(--accent-color)',
              textAlign: 'center',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            THE JOURNEY BEGAN
          </h2>
          <p
            style={{
              maxWidth: '620px',
              textAlign: 'center',
              margin: '1.5rem auto 0',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--text-sub)',
              lineHeight: '1.7',
            }}
          >
            Every second since 2020 has been a building block of something enduring. This chapter
            turns your story into a deliberate, immersive walkthrough instead of a simple photo page.
          </p>
        </div>
      </section>

      <TheBeginning />
      <HorizontalTimeline />
      <Gallery />
      <FinalMessage />
    </div>
  )
}

export default App
