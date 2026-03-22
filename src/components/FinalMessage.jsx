import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const FinalMessage = () => {
  const containerRef = useRef(null)

  useGSAP(() => {
    gsap.from('.credit-line', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        end: 'bottom bottom',
        scrub: 1,
      },
      opacity: 0,
      y: 100,
      stagger: 0.5,
      ease: 'power2.out',
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} id="final-message" style={{
      background: '#0a0a0a',
      minHeight: '180svh',
      padding: '10svh 5vw',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <div style={{ height: 'min(36svh, 340px)' }}></div>
      <h2 className="section-eyebrow" style={{
        marginBottom: '8svh',
        color: 'var(--accent-strong)',
      }}>
        The Letter
      </h2>
      <div className="credits-container section-card" style={{
        textAlign: 'center',
        maxWidth: '1000px',
        width: '100%',
        padding: 'clamp(2rem, 5vw, 3rem)',
        borderRadius: '36px',
      }}>
        <p className="credit-line" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)', marginBottom: '5rem', color: '#fff', fontWeight: 300 }}>To my beautiful Ana,</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>These past few years have been the best of my life.</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>Every day I wake up and realize how lucky I am...</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>To have shared this journey with such an amazing soul.</p>
        <p className="credit-line" style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', marginBottom: '3rem', color: 'var(--text-sub)' }}>You are my inspiration, my best friend, my everything.</p>

        <div className="credit-line" style={{ margin: '15vh 0' }}>
          <p style={{ fontSize: 'clamp(3rem, 8vw, 10rem)', color: 'var(--accent-color)', fontWeight: '900', letterSpacing: '-0.02em', textShadow: '0 0 30px rgba(255, 203, 107, 0.24)' }}>I LOVE YOU FOREVER.</p>
          <p style={{ fontSize: '1rem', marginTop: '2rem', color: '#fff', letterSpacing: '0.8em', opacity: 0.8 }}>- DIEGO</p>
        </div>
      </div>
      <div style={{ height: 'min(30svh, 260px)' }}></div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="section-button"
        style={{ marginTop: 'auto' }}
      >
        REWATCH OUR STORY
      </button>
    </section>
  )
}

export default FinalMessage
