import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SceneArt from './SceneArt'

const TheBeginning = () => {
  const sectionRef = useRef(null)

  useGSAP(() => {
    gsap.fromTo('.beginning-bg',
      { scale: 1.2, yPercent: -10 },
      {
        scale: 1,
        yPercent: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    gsap.from('.beginning-text > *', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      },
      opacity: 0,
      y: 30,
      stagger: 0.18,
      duration: 1.2,
      ease: 'power3.out',
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="beginning" style={{
      position: 'relative',
      minHeight: '100svh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: '#0a0a0a',
      padding: '8svh 1.5rem',
    }}>
      <div className="beginning-bg" style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.58,
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        <SceneArt variant="evergreen" badge="Origin story" />
      </div>

      <div className="beginning-content section-card" style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        maxWidth: '860px',
        padding: 'clamp(2rem, 5vw, 3rem)',
        borderRadius: '34px',
      }}>
        <h2 className="section-eyebrow" style={{ marginBottom: '1.4rem' }}>
          Origin Story
        </h2>
        <div className="beginning-text stacked-copy">
          <p style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', fontWeight: '700', lineHeight: '1.12' }}>
            It wasn't just a meeting. It was a collision of two worlds that were destined to be one.
          </p>
          <div className="section-rule" style={{ margin: '0 auto' }} />
          <p style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)', color: 'var(--text-sub)', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto' }}>
            February 14, 2020. The day the air felt different, and every word we spoke felt like it had been written centuries ago.
          </p>
        </div>
      </div>
    </section>
  )
}

export default TheBeginning
